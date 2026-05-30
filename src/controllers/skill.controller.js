const Skill = require('../models/Skill.model');
const { AppError } = require('../middleware/errorHandler');

const getSkills = async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const skills = await Skill.find(filter).sort({ category: 1, order: 1, proficiency: -1 });

    // Group by category
    const grouped = skills.reduce((acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = [];
      acc[skill.category].push(skill);
      return acc;
    }, {});

    res.json({ success: true, count: skills.length, data: skills, grouped });
  } catch (err) {
    next(err);
  }
};

const getSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) return next(new AppError('Skill not found', 404));
    res.json({ success: true, data: skill });
  } catch (err) {
    next(err);
  }
};

const createSkill = async (req, res, next) => {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json({ success: true, message: 'Skill created', data: skill });
  } catch (err) {
    next(err);
  }
};

const updateSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!skill) return next(new AppError('Skill not found', 404));
    res.json({ success: true, message: 'Skill updated', data: skill });
  } catch (err) {
    next(err);
  }
};

const deleteSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) return next(new AppError('Skill not found', 404));
    res.json({ success: true, message: 'Skill deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getSkills, getSkill, createSkill, updateSkill, deleteSkill };
