import { z } from 'zod';
import { uuid } from './common.validator.js';

export const giftSchema = z.object({
  label: z.string().trim().min(1).max(80),
  productId: z.number().int().positive(),
  weight: z.number().int().min(1).max(1000).default(10),
  active: z.boolean().default(true)
});

export const giftIdSchema = uuid;

export const giftSpinSchema = z.object({
  phone: z.string().trim().regex(/^\d{10}$/, 'Phone must be a 10-digit mobile number.')
});

export type GiftInput = z.infer<typeof giftSchema>;
export type GiftSpinInput = z.infer<typeof giftSpinSchema>;
