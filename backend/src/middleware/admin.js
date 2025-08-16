/**
 * Middleware to authorize users based on their role.
 * Requires the 'protect' middleware to have been run first.
 */
export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Not authorized as an admin' });
  }
};
