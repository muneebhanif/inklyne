import { stripe } from '../config/stripe.js';
import { config } from '../config/env.js';
import User from '../models/User.js';
import Subscription from '../models/Subscription.js';
import Payment from '../models/Payment.js';

/**
 * @desc    Handle Stripe webhooks
 * @route   POST /webhooks/stripe
 * @access  Public
 */
export const handleStripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, config.stripe.webhookSecret);
  } catch (err) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      await handleCheckoutSessionCompleted(event.data.object);
      break;
    case 'invoice.paid':
      await handleInvoicePaid(event.data.object);
      break;
    case 'invoice.payment_failed':
      await handleInvoicePaymentFailed(event.data.object);
      break;
    case 'customer.subscription.updated':
      await handleSubscriptionUpdated(event.data.object);
      break;
    case 'customer.subscription.deleted':
      await handleSubscriptionDeleted(event.data.object);
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  // Return a 200 response to acknowledge receipt of the event
  res.json({ received: true });
};

// --- Webhook Event Handlers ---

const handleCheckoutSessionCompleted = async (session) => {
  const userId = session.subscription_data?.metadata?.userId || session.metadata?.userId;
  const stripeSubscriptionId = session.subscription;

  if (!userId || !stripeSubscriptionId) {
    console.error('Checkout session completed event is missing userId or subscriptionId');
    return;
  }

  const subscription = await stripe.subscriptions.retrieve(stripeSubscriptionId);
  const user = await User.findById(userId);

  if (!user) {
    console.error(`User not found for userId: ${userId}`);
    return;
  }

  const plan = Object.keys(config.stripe.plans).find(
    key => config.stripe.plans[key] === subscription.items.data[0].price.id
  );

  const subscriptionData = {
    user: user._id,
    plan: plan || 'unknown',
    stripeSubscriptionId: subscription.id,
    stripePriceId: subscription.items.data[0].price.id,
    status: subscription.status,
    currentPeriodStart: new Date(subscription.current_period_start * 1000),
    currentPeriodEnd: new Date(subscription.current_period_end * 1000),
    cancelAtPeriodEnd: subscription.cancel_at_period_end,
  };

  const newSubscription = await Subscription.findOneAndUpdate(
    { user: user._id },
    subscriptionData,
    { upsert: true, new: true }
  );

  user.subscription = newSubscription._id;
  await user.save();
};

const handleInvoicePaid = async (invoice) => {
    const subscription = await Subscription.findOne({ stripeSubscriptionId: invoice.subscription });
    if (!subscription) {
      console.error(`Subscription not found for stripeSubscriptionId: ${invoice.subscription}`);
      return;
    }

    subscription.status = 'active';
    await subscription.save();

    await Payment.create({
        user: subscription.user,
        subscription: subscription._id,
        stripePaymentIntentId: invoice.payment_intent,
        stripeInvoiceId: invoice.id,
        amount: invoice.amount_paid,
        currency: invoice.currency,
        status: 'succeeded',
        raw: invoice,
    });
};

const handleInvoicePaymentFailed = async (invoice) => {
    const subscription = await Subscription.findOne({ stripeSubscriptionId: invoice.subscription });
    if (!subscription) {
      console.error(`Subscription not found for stripeSubscriptionId: ${invoice.subscription}`);
      return;
    }

    subscription.status = 'past_due';
    await subscription.save();
};

const handleSubscriptionUpdated = async (stripeSubscription) => {
    const subscription = await Subscription.findOne({ stripeSubscriptionId: stripeSubscription.id });
    if (!subscription) {
      console.error(`Subscription not found for update: ${stripeSubscription.id}`);
      return;
    }

    subscription.status = stripeSubscription.status;
    subscription.currentPeriodStart = new Date(stripeSubscription.current_period_start * 1000);
    subscription.currentPeriodEnd = new Date(stripeSubscription.current_period_end * 1000);
    subscription.cancelAtPeriodEnd = stripeSubscription.cancel_at_period_end;
    if (stripeSubscription.canceled_at) {
        subscription.canceledAt = new Date(stripeSubscription.canceled_at * 1000);
    }

    await subscription.save();
};

const handleSubscriptionDeleted = async (stripeSubscription) => {
    const subscription = await Subscription.findOne({ stripeSubscriptionId: stripeSubscription.id });
    if (subscription) {
      subscription.status = 'canceled';
      subscription.canceledAt = new Date();
      await subscription.save();
    }
};
