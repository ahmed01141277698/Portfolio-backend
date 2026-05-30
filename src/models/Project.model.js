const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [150, 'Title cannot exceed 150 characters'],
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters'],
  },
  longDescription: {
    type: String,
    maxlength: [3000, 'Long description cannot exceed 3000 characters'],
  },
  image: {
    type: String,
    default: '',
  },
  technologies: [{
    type: String,
    trim: true,
  }],
  category: {
    type: String,
    enum: ['web', 'mobile', 'backend', 'fullstack', 'other'],
    default: 'web',
  },
  liveUrl: {
    type: String,
    default: '',
  },
  githubUrl: {
    type: String,
    default: '',
  },
  featured: {
    type: Boolean,
    default: false,
  },
  order: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ['active', 'draft', 'archived'],
    default: 'active',
  },
}, { timestamps: true });

projectSchema.index({ featured: -1, order: 1, createdAt: -1 });

module.exports = mongoose.model('Project', projectSchema);
