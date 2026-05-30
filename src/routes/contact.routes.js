const express = require('express');
const { body } = require('express-validator');
const { submitContact, getMessages, getMessage, updateStatus, deleteMessage } = require('../controllers/contact.controller');
const { protect } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');

const router = express.Router();

// Public - submit form
router.post('/', [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('subject').trim().notEmpty().withMessage('Subject is required').isLength({ max: 200 }),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ min: 10, max: 3000 }).withMessage('Message must be between 10 and 3000 characters'),
  validate,
], submitContact);

// Private - admin
router.get('/', protect, getMessages);
router.get('/:id', protect, getMessage);
router.patch('/:id/status', protect, [
  body('status').isIn(['unread', 'read', 'replied', 'archived']).withMessage('Invalid status'),
  validate,
], updateStatus);
router.delete('/:id', protect, deleteMessage);

module.exports = router;
