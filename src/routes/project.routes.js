const express = require('express');
const { body } = require('express-validator');
const {
  getProjects, getProject, createProject, updateProject, deleteProject, getAdminProjects
} = require('../controllers/project.controller');
const { protect } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');

const router = express.Router();

const projectValidation = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 150 }),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 1000 }),
  body('category').optional().isIn(['web', 'mobile', 'backend', 'fullstack', 'other']),
  validate,
];

// Public
router.get('/', getProjects);
router.get('/:id', getProject);

// Private
router.get('/admin/all', protect, getAdminProjects);
router.post('/', protect, projectValidation, createProject);
router.put('/:id', protect, projectValidation, updateProject);
router.delete('/:id', protect, deleteProject);

module.exports = router;
