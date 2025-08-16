import express from 'express';
import * as adminController from '../controllers/admin.controller.js';
import { protect } from '../middleware/auth.js';
import { admin } from '../middleware/admin.js';
import validate from '../middleware/validate.js';
import Joi from 'joi';

const router = express.Router();

// All routes in this file are protected by auth and admin middleware
router.use(protect, admin);

// Validation Schemas
const blogPostSchema = {
  body: Joi.object({
    title: Joi.string().required(),
    excerpt: Joi.string().required(),
    content: Joi.string().required(),
    tags: Joi.array().items(Joi.string()),
    published: Joi.boolean(),
  }),
};

const updateBlogPostSchema = {
  body: Joi.object({
    title: Joi.string(),
    excerpt: Joi.string(),
    content: Joi.string(),
    tags: Joi.array().items(Joi.string()),
    published: Joi.boolean(),
    slug: Joi.string(),
  }),
  params: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
};

// User management routes
router.get('/users', adminController.getUsers);
router.get('/users/:id', adminController.getUserById);

// Subscription and Payment routes
router.get('/subscriptions', adminController.getSubscriptions);
router.get('/payments', adminController.getPayments);

// Blog management routes
router.post('/blog', validate(blogPostSchema), adminController.createBlogPost);
router.put('/blog/:id', validate(updateBlogPostSchema), adminController.updateBlogPost);
router.delete('/blog/:id', adminController.deleteBlogPost);

export default router;
