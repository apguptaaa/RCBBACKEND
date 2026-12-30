import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { listPublicGifts, spinGift } from '../controllers/gift.controller.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();
const spinLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false
});

router.get('/', asyncHandler(listPublicGifts));
router.post('/spin', spinLimiter, asyncHandler(spinGift));

export default router;
