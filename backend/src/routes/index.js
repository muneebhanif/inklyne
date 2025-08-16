import express from 'express';
import authRoutes from './auth.routes.js';
import userRoutes from './user.routes.js';
import billingRoutes from './billing.routes.js';
import blogRoutes from './blog.routes.js';
// import adminRoutes from './admin.routes.js';
// import webhookRoutes from './webhook.routes.js';
import { config } from '../config/env.js';

const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Mount auth routes
router.use('/auth', authRoutes);

// Other routes will be mounted here
router.use('/user', userRoutes);
router.use('/billing', billingRoutes);
router.use('/blog', blogRoutes);
// router.use(`/admin/${config.admin.secretPath}`, adminRoutes);
// router.use('/webhooks', webhookRoutes);


export default router;
