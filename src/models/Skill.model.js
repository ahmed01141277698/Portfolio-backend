const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Skill name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['frontend', 'backend', 'database', 'devops', 'tools', 'other'],
    default: 'other',
  },
  proficiency: {
    type: Number,
    min: [1, 'Proficiency must be at least 1'],
    max: [100, 'Proficiency cannot exceed 100'],
    default: 80,
  },
  icon: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: '#64ffda',
  },
  order: {
    type: Number,
    default: 0,
  },
  featured: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

skillSchema.index({ category: 1, order: 1 });

module.exports = mongoose.model('Skill', skillSchema);
