import jwt from 'jsonwebtoken';
import { Message, Conversation } from '../models/index.js';

export const setupSocket = (io) => {
  // Authentication middleware
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;

      if (!token) {
        return next(new Error('Authentication required'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.userId;
      next();
    } catch (error) {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.userId}`);

    // Join user's own room
    socket.join(socket.userId);

    // Join conversation room
    socket.on('join_conversation', (conversationId) => {
      socket.join(`conversation:${conversationId}`);
      console.log(`User ${socket.userId} joined conversation ${conversationId}`);
    });

    // Leave conversation room
    socket.on('leave_conversation', (conversationId) => {
      socket.leave(`conversation:${conversationId}`);
      console.log(`User ${socket.userId} left conversation ${conversationId}`);
    });

    // Send message
    socket.on('send_message', async (data) => {
      try {
        const { conversationId, content, messageType, offerDetails } = data;

        // Create message
        const message = await Message.create({
          conversationId,
          senderId: socket.userId,
          content,
          messageType: messageType || 'text',
          offerDetails
        });

        // Update conversation
        const conversation = await Conversation.findById(conversationId);

        if (conversation) {
          conversation.lastMessage = {
            content,
            senderId: socket.userId,
            timestamp: new Date()
          };

          // Increment unread count for other participants
          conversation.participants.forEach(participantId => {
            if (participantId.toString() !== socket.userId) {
              const currentCount = conversation.unreadCount.get(participantId.toString()) || 0;
              conversation.unreadCount.set(participantId.toString(), currentCount + 1);
            }
          });

          await conversation.save();

          // Populate message
          const populatedMessage = await Message.findById(message._id)
            .populate('senderId', 'name profilePhoto role');

          // Emit to conversation room
          io.to(`conversation:${conversationId}`).emit('new_message', populatedMessage);

          // Emit notification to other participants
          conversation.participants.forEach(participantId => {
            if (participantId.toString() !== socket.userId) {
              io.to(participantId.toString()).emit('message_notification', {
                conversationId,
                message: populatedMessage
              });
            }
          });
        }
      } catch (error) {
        console.error('Socket send message error:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Typing indicator
    socket.on('typing_start', (conversationId) => {
      socket.to(`conversation:${conversationId}`).emit('user_typing', {
        userId: socket.userId,
        conversationId
      });
    });

    socket.on('typing_stop', (conversationId) => {
      socket.to(`conversation:${conversationId}`).emit('user_stopped_typing', {
        userId: socket.userId,
        conversationId
      });
    });

    // Mark messages as read
    socket.on('mark_read', async (conversationId) => {
      try {
        await Message.updateMany(
          {
            conversationId,
            senderId: { $ne: socket.userId },
            read: false
          },
          {
            read: true,
            readAt: new Date()
          }
        );

        // Reset unread count
        const conversation = await Conversation.findById(conversationId);
        if (conversation) {
          conversation.unreadCount.set(socket.userId, 0);
          await conversation.save();
        }

        socket.to(`conversation:${conversationId}`).emit('messages_read', {
          userId: socket.userId,
          conversationId
        });
      } catch (error) {
        console.error('Socket mark read error:', error);
      }
    });

    // Disconnect
    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.userId}`);
    });
  });
};
