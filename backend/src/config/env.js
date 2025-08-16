import dotenv from 'dotenv';
import path from 'path';
import Joi from 'joi';

// Load .env file based on NODE_ENV
dotenv.config({
  path: path.resolve(process.cwd(), process.env.NODE_ENV === 'production' ? '.env' : '.env.development'),
});

// Define validation schema for environment variables
const envVarsSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  PORT: Joi.number().default(5000),
  MONGO_URI: Joi.string().required().description('MongoDB connection URI'),
  JWT_SECRET: Joi.string().required().description('JWT secret key'),
  JWT_REFRESH_SECRET: Joi.string().required().description('JWT refresh secret key'),
  ACCESS_TOKEN_EXPIRES_IN: Joi.string().default('15m').description('Access token expiry'),
  REFRESH_TOKEN_EXPIRES_IN: Joi.string().default('7d').description('Refresh token expiry'),
  STRIPE_SECRET_KEY: Joi.string().required().description('Stripe secret key'),
  STRIPE_WEBHOOK_SECRET: Joi.string().required().description('Stripe webhook secret'),
  CLIENT_URL: Joi.string().uri().required().description('Frontend client URL'),
  ADMIN_SECRET_PATH: Joi.string().required().description('Secret path for admin routes'),
  STARTER_PRICE_ID: Joi.string().required().description('Stripe price ID for Starter plan'),
  PRO_PRICE_ID: Joi.string().required().description('Stripe price ID for Pro plan'),
  EXECUTIVE_PRICE_ID: Joi.string().required().description('Stripe price ID for Executive plan'),
}).unknown();

const { value: envVars, error } = envVarsSchema.prefs({ errors: { label: 'key' } }).validate(process.env);

if (error) {
  throw new Error(`Environment variable validation error: ${error.message}`);
}

// Export validated and processed environment variables
export const config = {
  env: envVars.NODE_ENV,
  port: envVars.PORT,
  mongoose: {
    url: envVars.MONGO_URI,
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    },
  },
  jwt: {
    secret: envVars.JWT_SECRET,
    refreshSecret: envVars.JWT_REFRESH_SECRET,
    accessExpiresIn: envVars.ACCESS_TOKEN_EXPIRES_IN,
    refreshExpiresIn: envVars.REFRESH_TOKEN_EXPIRES_IN,
  },
  stripe: {
    secretKey: envVars.STRIPE_SECRET_KEY,
    webhookSecret: envVars.STRIPE_WEBHOOK_SECRET,
    plans: {
      starter: envVars.STARTER_PRICE_ID,
      pro: envVars.PRO_PRICE_ID,
      executive: envVars.EXECUTIVE_PRICE_ID,
    },
  },
  clientUrl: envVars.CLIENT_URL,
  admin: {
    secretPath: envVars.ADMIN_SECRET_PATH,
  },
};
