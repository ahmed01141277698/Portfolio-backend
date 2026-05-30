const express = require('express');
const { body } = require('express-validator');
const { getServices, getService, createService, updateService, deleteService } = require('../controllers/service.controller');
const { protect } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');

const router = express.Router();

const serviceValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  validate,
];

router.get('/', getServices);
router.get('/:id', getService);
router.post('/', protect, serviceValidation, createService);
router.put('/:id', protect, serviceValidation, updateService);
router.delete('/:id', protect, deleteService);

module.exports = router;
