import { prisma } from '../db/client.js';
import type { PromoPhoneInput } from '../validators/promo.validator.js';

export async function savePromoPhone(input: PromoPhoneInput) {
  const promoPhone = await prisma.promoClaim.upsert({
    where: { phone: input.phone },
    create: input,
    update: {},
    select: { phone: true }
  });

  return promoPhone;
}
