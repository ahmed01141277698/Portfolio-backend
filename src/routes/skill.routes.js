const express = require('express');
const { body } = require('express-validator');
const { getSkills, getSkill, createSkill, updateSkill, deleteSkill } = require('../controllers/skill.controller');
const { protect } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');

const router = express.Router();

const skillValidation = [
  body('name').trim().notEmpty().withMessage('Skill name is required'),
  body('category').isIn(['frontend', 'backend', 'database', 'devops', 'tools', 'other']).withMessage('Invalid category'),
  body('proficiency').optional().isInt({ min: 1, max: 100 }).withMessage('Proficiency must be 1-100'),
  validate,
];

router.get('/', getSkills);
router.get('/:id', getSkill);
router.post('/', protect, skillValidation, createSkill);
router.put('/:id', protect, skillValidation, updateSkill);
router.delete('/:id', protect, deleteSkill);

module.exports = router;
