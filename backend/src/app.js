import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { config } from './config/env.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { errorHandler } from './middleware/error.js';
import apiRoutes from './routes/index.js';
import webhookRoutes from './routes/webhook.routes.js';
import adminRoutes from './routes/admin.routes.js';

const app = express();

// Set security HTTP headers
app.use(helmet());

// Enable CORS
app.use(cors({ origin: config.clientUrl, credentials: true }));

// Logger
if (config.env === 'development') {
  app.use(morgan('dev'));
}

// Stripe webhook endpoint needs raw body
app.use('/webhooks', express.raw({ type: 'application/json' }), webhookRoutes);

// JSON body parser for other routes
app.use(express.json());

// urlencoded body parser
app.use(express.urlencoded({ extended: true }));

// Cookie parser
app.use(cookieParser());

// Mount admin routes on the secret path
if (config.admin.secretPath) {
    app.use(`/api/${config.admin.secretPath}/admin`, adminRoutes);
}

// Apply rate limiting to all public API requests
app.use('/api', apiLimiter);

// Main API routes
app.use('/api', apiRoutes);

// Simple health check endpoint at root
app.get('/', (req, res) => {
  res.send('Inklyne backend is running...');
});

// Handle 404 Not Found for API routes
app.use('/api/*', (req, res, next) => {
    res.status(404).json({ success: false, message: 'API endpoint not found' });
});

// Centralized error handler
app.use(errorHandler);

export default app;
