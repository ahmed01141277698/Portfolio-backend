const express = require('express');
const { body } = require('express-validator');
const { getExperiences, getExperience, createExperience, updateExperience, deleteExperience } = require('../controllers/experience.controller');
const { protect } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');

const router = express.Router();

const expValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('company').trim().notEmpty().withMessage('Company is required'),
  body('startDate').notEmpty().withMessage('Start date is required').isISO8601().withMessage('Invalid date format'),
  validate,
];

router.get('/', getExperiences);
router.get('/:id', getExperience);
router.post('/', protect, expValidation, createExperience);
router.put('/:id', protect, expValidation, updateExperience);
router.delete('/:id', protect, deleteExperience);

module.exports = router;
