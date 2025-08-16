import BlogPost from '../models/BlogPost.js';
import { getPagination } from '../utils/pagination.js';

/**
 * @desc    Get all published blog posts
 * @route   GET /api/blog
 * @access  Public
 */
export const getAllBlogPosts = async (req, res, next) => {
  try {
    const { limit, skip, page } = getPagination(req.query, 10);

    const filter = { published: true };
    if (req.query.tag) {
      filter.tags = req.query.tag;
    }

    const posts = await BlogPost.find(filter)
      .populate('author', 'name')
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPosts = await BlogPost.countDocuments(filter);
    const totalPages = Math.ceil(totalPosts / limit);

    res.status(200).json({
      success: true,
      data: posts,
      pagination: {
        page,
        limit,
        totalPages,
        totalPosts,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single blog post by slug
 * @route   GET /api/blog/:slug
 * @access  Public
 */
export const getBlogPostBySlug = async (req, res, next) => {
  try {
    const post = await BlogPost.findOne({
      slug: req.params.slug,
      published: true,
    }).populate('author', 'name');

    if (!post) {
      return res.status(404).json({ success: false, message: 'Blog post not found or not published' });
    }

    res.status(200).json({ success: true, data: post });
  } catch (error) {
    next(error);
  }
};
