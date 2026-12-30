import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../db/client.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();
const schema = z.record(z.string().regex(/^[a-zA-Z0-9._-]{1,100}$/), z.string().max(2000));

router.get('/', asyncHandler(async (_req, res) => {
  const rows = await prisma.siteContent.findMany();
  res.json(Object.fromEntries(rows.map(row => [row.key, row.value])));
}));

router.put('/', authenticate, requireAdmin, asyncHandler(async (req, res) => {
  const entries = Object.entries(schema.parse(req.body));
  await prisma.$transaction(entries.map(([key, value]) => value.trim()
    ? prisma.siteContent.upsert({ where: { key }, create: { key, value }, update: { value } })
    : prisma.siteContent.deleteMany({ where: { key } })));
  res.status(204).end();
}));

export default router;
