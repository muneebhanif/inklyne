import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    subscription: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subscription',
      required: true,
    },
    stripePaymentIntentId: {
      type: String,
      unique: true,
      sparse: true, // Not all payments might have an intent ID
    },
    stripeInvoiceId: {
      type: String,
      unique: true,
      sparse: true,
    },
    amount: {
      type: Number, // Amount in cents
      required: true,
    },
    currency: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      required: true,
    },
    raw: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for common query patterns
paymentSchema.index({ user: 1 });
paymentSchema.index({ subscription: 1 });
paymentSchema.index({ stripePaymentIntentId: 1 });
paymentSchema.index({ stripeInvoiceId: 1 });

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
