import User from '../models/User.js';
import Subscription from '../models/Subscription.js';
import Payment from '../models/Payment.js';
import BlogPost from '../models/BlogPost.js';
import { getPagination } from '../utils/pagination.js';

// --- User Management ---

export const getUsers = async (req, res, next) => {
  try {
    const { limit, skip, page } = getPagination(req.query);
    const { plan, status } = req.query;

    const filter = {};
    // Note: Filtering by plan/status requires populating/looking up subscriptions.
    // This is a simplified version. A more complex implementation might involve aggregation.

    const users = await User.find(filter)
      .populate('subscription', 'plan status')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalUsers = await User.countDocuments(filter);
    const totalPages = Math.ceil(totalUsers / limit);

    res.status(200).json({
      success: true,
      data: users,
      pagination: { page, limit, totalPages, totalUsers },
    });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate('subscription');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

// --- Subscription & Payment Management ---

export const getSubscriptions = async (req, res, next) => {
  try {
    const { limit, skip, page } = getPagination(req.query);
    const subscriptions = await Subscription.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalSubscriptions = await Subscription.countDocuments();
    const totalPages = Math.ceil(totalSubscriptions / limit);

    res.status(200).json({
      success: true,
      data: subscriptions,
      pagination: { page, limit, totalPages, totalSubscriptions },
    });
  } catch (error) {
    next(error);
  }
};

export const getPayments = async (req, res, next) => {
    try {
        const { limit, skip, page } = getPagination(req.query);
        const payments = await Payment.find()
          .populate('user', 'name email')
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit);

        const totalPayments = await Payment.countDocuments();
        const totalPages = Math.ceil(totalPayments / limit);

        res.status(200).json({
          success: true,
          data: payments,
          pagination: { page, limit, totalPages, totalPayments },
        });
      } catch (error) {
        next(error);
      }
};

// --- Blog Management ---

export const createBlogPost = async (req, res, next) => {
  try {
    const post = await BlogPost.create({
      ...req.body,
      author: req.user.id,
    });
    res.status(201).json({ success: true, data: post });
  } catch (error) {
    next(error);
  }
};

export const updateBlogPost = async (req, res, next) => {
  try {
    const post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!post) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }
    res.status(200).json({ success: true, data: post });
  } catch (error) {
    next(error);
  }
};

export const deleteBlogPost = async (req, res, next) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
