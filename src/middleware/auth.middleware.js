const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin.model');
const { AppError } = require('./errorHandler');

const protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization?.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new AppError('Not authorized. No token provided.', 401));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id).select('-password');

    if (!admin) {
      return next(new AppError('Admin not found. Token invalid.', 401));
    }

    req.admin = admin;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { protect };
