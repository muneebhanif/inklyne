import express from 'express';
import Joi from 'joi';
import * as billingController from '../controllers/billing.controller.js';
import { protect } from '../middleware/auth.js';
import validate from '../middleware/validate.js';

const router = express.Router();

// All routes in this file are protected
router.use(protect);

// Validation schema for creating a checkout session
const createCheckoutSessionSchema = {
  body: Joi.object({
    plan: Joi.string().valid('starter', 'pro', 'executive').required(),
  }),
};

// Routes
router.post(
  '/create-checkout-session',
  validate(createCheckoutSessionSchema),
  billingController.createCheckoutSession
);

router.post('/portal', billingController.createPortalSession);

export default router;
