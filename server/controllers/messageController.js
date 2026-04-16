import { Conversation, Message } from '../models/index.js';

// Get all conversations
export const getConversations = async (req, res) => {
  try {
    const userId = req.user._id;

    const conversations = await Conversation.find({
      participants: userId
    })
      .populate('participants', 'name profilePhoto role isVerified')
      .populate('cropId', 'cropType photos expectedPrice')
      .sort({ updatedAt: -1 });

    // Add unread count for current user
    const conversationsWithUnread = conversations.map(conv => {
      const convObj = conv.toObject();
      convObj.unreadCount = conv.unreadCount?.get(userId.toString()) || 0;
      return convObj;
    });

    res.json({
      success: true,
      data: conversationsWithUnread
    });
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch conversations',
      error: error.message
    });
  }
};

// Get messages in a conversation
export const getMessages = async (req, res) => {
  try {
    const userId = req.user._id;
    const { conversationId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    // Verify user is participant
    const conversation = await Conversation.findById(conversationId);

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Conversation not found'
      });
    }

    const isParticipant = conversation.participants.some(
      p => p.toString() === userId.toString()
    );

    if (!isParticipant) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this conversation'
      });
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [messages, total] = await Promise.all([
      Message.find({ conversationId })
        .populate('senderId', 'name profilePhoto role')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Message.countDocuments({ conversationId })
    ]);

    // Mark messages as read
    await Message.updateMany(
      {
        conversationId,
        senderId: { $ne: userId },
        read: false
      },
      {
        read: true,
        readAt: new Date()
      }
    );

    // Reset unread count for this user
    conversation.unreadCount.set(userId.toString(), 0);
    await conversation.save();

    res.json({
      success: true,
      data: messages.reverse(), // Return in chronological order
      pagination: {
        current: Number(page),
        pages: Math.ceil(total / Number(limit)),
        total,
        limit: Number(limit)
      }
    });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch messages',
      error: error.message
    });
  }
};

// Send a message
export const sendMessage = async (req, res) => {
  try {
    const userId = req.user._id;
    const { conversationId, content, messageType, offerDetails } = req.body;

    // Verify user is participant
    const conversation = await Conversation.findById(conversationId);

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: 'Conversation not found'
      });
    }

    const isParticipant = conversation.participants.some(
      p => p.toString() === userId.toString()
    );

    if (!isParticipant) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to send messages in this conversation'
      });
    }

    // Create message
    const message = await Message.create({
      conversationId,
      senderId: userId,
      content,
      messageType: messageType || 'text',
      offerDetails
    });

    // Update conversation
    conversation.lastMessage = {
      content,
      senderId: userId,
      timestamp: new Date()
    };

    // Increment unread count for other participants
    conversation.participants.forEach(participantId => {
      if (participantId.toString() !== userId.toString()) {
        const currentCount = conversation.unreadCount.get(participantId.toString()) || 0;
        conversation.unreadCount.set(participantId.toString(), currentCount + 1);
      }
    });

    await conversation.save();

    const populatedMessage = await Message.findById(message._id)
      .populate('senderId', 'name profilePhoto role');

    res.status(201).json({
      success: true,
      data: populatedMessage
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message',
      error: error.message
    });
  }
};

// Start a new conversation
export const startConversation = async (req, res) => {
  try {
    const userId = req.user._id;
    const { participantId, cropId, initialMessage } = req.body;

    // Check if conversation already exists
    let conversation = await Conversation.findOne({
      participants: { $all: [userId, participantId] },
      cropId
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [userId, participantId],
        cropId
      });
    }

    // Send initial message if provided
    if (initialMessage) {
      const message = await Message.create({
        conversationId: conversation._id,
        senderId: userId,
        content: initialMessage
      });

      conversation.lastMessage = {
        content: initialMessage,
        senderId: userId,
        timestamp: new Date()
      };

      conversation.unreadCount.set(participantId, 1);
      await conversation.save();
    }

    const populatedConversation = await Conversation.findById(conversation._id)
      .populate('participants', 'name profilePhoto role isVerified')
      .populate('cropId', 'cropType photos expectedPrice');

    res.status(201).json({
      success: true,
      data: populatedConversation
    });
  } catch (error) {
    console.error('Start conversation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to start conversation',
      error: error.message
    });
  }
};
