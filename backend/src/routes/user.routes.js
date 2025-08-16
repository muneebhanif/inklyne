import express from 'express';
import * as userController from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All routes in this file are protected
router.use(protect);

router.get('/me', userController.getMe);
router.get('/subscription', userController.getSubscription);

export default router;
