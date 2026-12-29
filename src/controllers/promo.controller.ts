import type { RequestHandler } from 'express';
import * as promo from '../services/promo.service.js';
import { promoPhoneSchema } from '../validators/promo.validator.js';

export const savePromoPhone: RequestHandler = async (req, res) => {
  const result = await promo.savePromoPhone(promoPhoneSchema.parse(req.body));
  res.status(201).json({ message: 'Phone number saved.', phone: result.phone });
};
