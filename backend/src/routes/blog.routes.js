import express from 'express';
import Joi from 'joi';
import * as blogController from '../controllers/blog.controller.js';
import validate from '../middleware/validate.js';

const router = express.Router();

// Validation schemas
const getAllPostsSchema = {
  query: Joi.object({
    page: Joi.number().integer().min(1),
    limit: Joi.number().integer().min(1),
    tag: Joi.string(),
  }),
};

const getPostBySlugSchema = {
  params: Joi.object({
    slug: Joi.string().required(),
  }),
};

// Public blog routes
router.get('/', validate(getAllPostsSchema), blogController.getAllBlogPosts);
router.get('/:slug', validate(getPostBySlugSchema), blogController.getBlogPostBySlug);

export default router;
