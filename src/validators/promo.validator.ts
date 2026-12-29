import { z } from 'zod';

export const promoPhoneSchema = z.object({
  phone: z.string().trim().regex(/^\d{10}$/, 'Phone must be a 10-digit mobile number.')
});

export type PromoPhoneInput = z.infer<typeof promoPhoneSchema>;
