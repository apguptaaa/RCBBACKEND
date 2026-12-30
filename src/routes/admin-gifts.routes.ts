import { Router } from 'express';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import { createGift, deleteGift, listAdminGifts, updateGift } from '../controllers/gift.controller.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();
router.use(authenticate, requireAdmin);
router.get('/', asyncHandler(listAdminGifts));
router.post('/', asyncHandler(createGift));
router.put('/:id', asyncHandler(updateGift));
router.delete('/:id', asyncHandler(deleteGift));

export default router;
