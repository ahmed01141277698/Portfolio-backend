const Analytics = require('../models/Analytics.model');
const Contact = require('../models/Contact.model');
const Project = require('../models/Project.model');
const Skill = require('../models/Skill.model');
const Experience = require('../models/Experience.model');

// @desc    Track a page visit
// @route   POST /api/analytics/track
// @access  Public
const trackVisit = async (req, res, next) => {
  try {
    const { page = '/' } = req.body;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    await Analytics.findOneAndUpdate(
      { page, date: { $gte: today } },
      { $inc: { visits: 1 } },
      { upsert: true, new: true }
    );

    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};

// @desc    Get dashboard stats (admin)
// @route   GET /api/analytics/dashboard
// @access  Private
const getDashboard = async (req, res, next) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [
      totalProjects,
      totalSkills,
      totalExperiences,
      totalMessages,
      unreadMessages,
      recentMessages,
      totalVisits,
      recentVisits,
    ] = await Promise.all([
      Project.countDocuments({ status: 'active' }),
      Skill.countDocuments(),
      Experience.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'unread' }),
      Contact.find().sort({ createdAt: -1 }).limit(5).select('name email subject status createdAt'),
      Analytics.aggregate([{ $group: { _id: null, total: { $sum: '$visits' } } }]),
      Analytics.aggregate([
        { $match: { date: { $gte: thirtyDaysAgo } } },
        { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$date' } }, visits: { $sum: '$visits' } } },
        { $sort: { _id: 1 } },
      ]),
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          projects: totalProjects,
          skills: totalSkills,
          experiences: totalExperiences,
          messages: totalMessages,
          unreadMessages,
          totalVisits: totalVisits[0]?.total || 0,
        },
        recentMessages,
        visitChart: recentVisits,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { trackVisit, getDashboard };
