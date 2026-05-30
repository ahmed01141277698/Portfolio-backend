const Experience = require('../models/Experience.model');
const { AppError } = require('../middleware/errorHandler');

const getExperiences = async (req, res, next) => {
  try {
    const experiences = await Experience.find().sort({ order: 1, startDate: -1 });
    res.json({ success: true, count: experiences.length, data: experiences });
  } catch (err) {
    next(err);
  }
};

const getExperience = async (req, res, next) => {
  try {
    const exp = await Experience.findById(req.params.id);
    if (!exp) return next(new AppError('Experience not found', 404));
    res.json({ success: true, data: exp });
  } catch (err) {
    next(err);
  }
};

const createExperience = async (req, res, next) => {
  try {
    const exp = await Experience.create(req.body);
    res.status(201).json({ success: true, message: 'Experience created', data: exp });
  } catch (err) {
    next(err);
  }
};

const updateExperience = async (req, res, next) => {
  try {
    const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!exp) return next(new AppError('Experience not found', 404));
    res.json({ success: true, message: 'Experience updated', data: exp });
  } catch (err) {
    next(err);
  }
};

const deleteExperience = async (req, res, next) => {
  try {
    const exp = await Experience.findByIdAndDelete(req.params.id);
    if (!exp) return next(new AppError('Experience not found', 404));
    res.json({ success: true, message: 'Experience deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getExperiences, getExperience, createExperience, updateExperience, deleteExperience };
