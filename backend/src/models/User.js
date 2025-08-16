import mongoose from 'mongoose';
import { comparePassword, hashPassword } from '../utils/passwords.js';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    stripeCustomerId: {
      type: String,
      // unique: true, // A customer might be created but not have a stripe ID initially
      // sparse: true,
    },
    subscription: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subscription',
    },
  },
  {
    timestamps: true,
  }
);

// Create index on email for faster queries
userSchema.index({ email: 1 });

// Method to exclude password from JSON output
userSchema.methods.toJSON = function () {
  const userObject = this.toObject();
  delete userObject.passwordHash;
  return userObject;
};

// Method to compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
  return comparePassword(candidatePassword, this.passwordHash);
};

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (this.isModified('passwordHash')) {
    this.passwordHash = await hashPassword(this.passwordHash);
  }
  next();
});


const User = mongoose.model('User', userSchema);

export default User;
