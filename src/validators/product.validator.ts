import { z } from 'zod';
import { text } from './common.validator.js';

const weightOption = z.object({
  name: text(40),
  price: z.coerce.number().finite().positive().max(1_000_000)
});

export const productSchema = z.object({
  name: text(120),
  category: text(120),
  subcategory: z.string().trim().max(120).optional().default(''),
  price: z.coerce.number().finite().min(0).max(1_000_000),
  old_price: z.coerce.number().finite().min(0).max(1_000_000).default(0),
  rating: z.coerce.number().finite().min(0).max(5).default(5),
  reviews: z.coerce.number().int().min(0).max(1_000_000).default(0),
  badge: z.string().trim().max(80).default(''),
  veg: z.boolean().default(true),
  image: z.string().trim().min(1).max(7_000_000),
  description: z.string().trim().max(4000).default(''),
  flavours: z.array(text(80)).min(1).max(20).default([
    'Belgian chocolate',
    'Vanilla berry',
    'Red velvet',
    'Butterscotch',
    'Fresh fruit'
  ]),
  unit_type: z.enum(['weight', 'count']).default('weight'),
  // Variants typed by the admin. Left out means "keep what is saved".
  weight_options: z.array(weightOption).max(12)
    .refine(options => new Set(options.map(option => option.name.toLowerCase())).size === options.length, 'Each variant can be added only once.')
    .optional(),
  in_stock: z.boolean().optional(),
  active: z.boolean().default(true)
});

export type ProductInput = z.infer<typeof productSchema>;
