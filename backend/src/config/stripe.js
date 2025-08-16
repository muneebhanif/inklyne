import Stripe from 'stripe';
import { config } from './env.js';

export const stripe = new Stripe(config.stripe.secretKey, {
  apiVersion: '2024-04-10', // Use a recent, fixed API version
  typescript: false,
});
