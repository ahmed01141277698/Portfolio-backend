const Contact = require('../models/Contact.model');
const { AppError } = require('../middleware/errorHandler');

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      subject,
      message,
      ipAddress: req.ip || req.connection.remoteAddress || '',
      userAgent: req.headers['user-agent'] || '',
    });

    // Optional: Send email notification (if configured)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const nodemailer = require('nodemailer');
        const transporter = nodemailer.createTransport({
          host: process.env.EMAIL_HOST || 'smtp.gmail.com',
          port: parseInt(process.env.EMAIL_PORT) || 587,
          secure: false,
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        await transporter.sendMail({
          from: `"Portfolio Contact" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
          to: process.env.EMAIL_TO || process.env.EMAIL_USER,
          subject: `[Portfolio] New message: ${subject}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong></p>
            <p>${message}</p>
            <hr/>
            <p style="color:#999;font-size:12px">Sent from your portfolio contact form</p>
          `,
        });
      } catch (emailErr) {
        console.warn('Email notification failed (non-critical):', emailErr.message);
      }
    }

    res.status(201).json({
      success: true,
      message: 'Message sent successfully! I will get back to you soon.',
      data: { id: contact._id, createdAt: contact.createdAt },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all messages (admin)
// @route   GET /api/contact
// @access  Private
const getMessages = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = status ? { status } : {};
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [messages, total] = await Promise.all([
      Contact.find(filter).sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit)),
      Contact.countDocuments(filter),
    ]);

    const unreadCount = await Contact.countDocuments({ status: 'unread' });

    res.json({
      success: true,
      count: messages.length,
      total,
      unreadCount,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: messages,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single message (admin)
// @route   GET /api/contact/:id
// @access  Private
const getMessage = async (req, res, next) => {
  try {
    const message = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: 'read' },
      { new: true }
    );
    if (!message) return next(new AppError('Message not found', 404));
    res.json({ success: true, data: message });
  } catch (err) {
    next(err);
  }
};

// @desc    Update message status
// @route   PATCH /api/contact/:id/status
// @access  Private
const updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const message = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!message) return next(new AppError('Message not found', 404));
    res.json({ success: true, message: 'Status updated', data: message });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete message
// @route   DELETE /api/contact/:id
// @access  Private
const deleteMessage = async (req, res, next) => {
  try {
    const message = await Contact.findByIdAndDelete(req.params.id);
    if (!message) return next(new AppError('Message not found', 404));
    res.json({ success: true, message: 'Message deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitContact, getMessages, getMessage, updateStatus, deleteMessage };
