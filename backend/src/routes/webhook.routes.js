import express from 'express';
import { webhookLimiter } from '../middleware/rateLimit.js';
import { handleStripeWebhook } from '../controllers/webhook.controller.js';

const router = express.Router();

router.post('/stripe', webhookLimiter, handleStripeWebhook);

export default router;
