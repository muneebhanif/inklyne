import { stripe } from '../config/stripe.js';
import { config } from '../config/env.js';
import User from '../models/User.js';

/**
 * @desc    Create a Stripe Checkout session for a subscription
 * @route   POST /api/billing/create-checkout-session
 * @access  Private
 */
export const createCheckoutSession = async (req, res, next) => {
  const { plan } = req.body;
  const user = req.user;

  try {
    if (!user.stripeCustomerId) {
      return res.status(400).json({ success: false, message: 'User is not a Stripe customer.' });
    }

    const priceId = config.stripe.plans[plan];
    if (!priceId) {
      return res.status(400).json({ success: false, message: 'Invalid plan specified.' });
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      customer: user.stripeCustomerId,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${config.clientUrl}/account?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${config.clientUrl}/account?canceled=true`,
      // To get subscription details in the checkout.session.completed event
      subscription_data: {
        metadata: {
            userId: user.id
        }
      }
    });

    res.status(200).json({ success: true, url: session.url });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a Stripe Customer Portal session
 * @route   POST /api/billing/portal
 * @access  Private
 */
export const createPortalSession = async (req, res, next) => {
  const user = req.user;

  try {
    if (!user.stripeCustomerId) {
      return res.status(400).json({ success: false, message: 'User is not a Stripe customer.' });
    }

    const portalSession = await stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId,
      return_url: `${config.clientUrl}/account`,
    });

    res.status(200).json({ success: true, url: portalSession.url });
  } catch (error) {
    next(error);
  }
};
