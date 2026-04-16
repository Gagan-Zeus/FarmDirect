import express from 'express';
import { body } from 'express-validator';
import {
  getConversations,
  getMessages,
  sendMessage,
  startConversation
} from '../controllers/messageController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const messageValidation = [
  body('conversationId').notEmpty().withMessage('Conversation ID is required'),
  body('content').notEmpty().withMessage('Message content is required')
];

const startConversationValidation = [
  body('participantId').notEmpty().withMessage('Participant ID is required'),
  body('cropId').notEmpty().withMessage('Crop ID is required')
];

// All routes require authentication
router.use(verifyToken);

router.get('/conversations', getConversations);
router.get('/:conversationId', getMessages);
router.post('/', messageValidation, sendMessage);
router.post('/start', startConversationValidation, startConversation);

export default router;
