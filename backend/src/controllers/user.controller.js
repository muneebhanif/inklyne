import Subscription from '../models/Subscription.js';
import User from '../models/User.js';

/**
 * @desc    Get current user's profile
 * @route   GET /api/user/me
 * @access  Private
 */
export const getMe = async (req, res, next) => {
  try {
    // The user object is already attached to the request by the 'protect' middleware.
    // We might want to fetch a fresh copy from the DB in case of updates.
    const user = await User.findById(req.user.id);
    if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get current user's subscription details
 * @route   GET /api/user/subscription
 * @access  Private
 */
export const getSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findOne({ user: req.user.id });

    if (!subscription) {
      return res.status(404).json({ success: false, message: 'No subscription found for this user.' });
    }

    res.status(200).json({ success: true, data: subscription });
  } catch (error) {
    next(error);
  }
};
