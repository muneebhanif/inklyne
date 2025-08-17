// api/create-checkout-executive.js
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [
        { price: process.env.PRICE_ID_EXECUTIVE, quantity: 1 }
      ],
      subscription_data: {
        trial_period_days: Number(process.env.TRIAL_DAYS_EXECUTIVE || 7)
      },
      success_url: `${process.env.PUBLIC_URL || "https://example.com"}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.PUBLIC_URL || "https://example.com"}/cancel`
    });

    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error("Stripe error (executive):", err);
    return res.status(500).json({ error: err.message });
  }
}
