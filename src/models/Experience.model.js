const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true,
    maxlength: [150, 'Title cannot exceed 150 characters'],
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    maxlength: [150, 'Company cannot exceed 150 characters'],
  },
  location: {
    type: String,
    trim: true,
    default: '',
  },
  type: {
    type: String,
    enum: ['full-time', 'part-time', 'freelance', 'internship', 'contract'],
    default: 'full-time',
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required'],
  },
  endDate: {
    type: Date,
  },
  current: {
    type: Boolean,
    default: false,
  },
  description: {
    type: String,
    maxlength: [2000, 'Description cannot exceed 2000 characters'],
  },
  responsibilities: [{ type: String }],
  technologies: [{ type: String }],
  order: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

experienceSchema.index({ order: 1, startDate: -1 });

module.exports = mongoose.model('Experience', experienceSchema);
