import { prisma } from '../db/client.js';
import type { GiftInput } from '../validators/gift.validator.js';
import { AppError } from '../utils/appError.js';

const productSelect = { select: { id: true, name: true, image: true } } as const;

const spinnableWhere = {
  active: true,
  deletedAt: null,
  product: { active: true, inStock: true, deletedAt: null }
} as const;

function toPublicGift(gift: { id: string; label: string; product: { id: number; name: string; image: string } | null }) {
  return { id: gift.id, label: gift.label, product: gift.product };
}

export async function listPublicGifts() {
  const gifts = await prisma.gift.findMany({
    where: spinnableWhere,
    orderBy: { createdAt: 'asc' },
    select: { id: true, label: true, product: productSelect }
  });
  return gifts.map(toPublicGift);
}

export async function spinForGift(phone: string) {
  const existing = await prisma.giftClaim.findUnique({
    where: { phone },
    select: { gift: { select: { id: true, label: true, product: productSelect } } }
  });
  if (existing) return { ...toPublicGift(existing.gift), alreadyClaimed: true };

  const gifts = await prisma.gift.findMany({
    where: spinnableWhere,
    select: { id: true, label: true, weight: true, product: productSelect }
  });
  if (!gifts.length) throw new AppError('No gifts are available right now.', 409);

  // Every spin wins: pick one gift by weight. The server decides, so the result cannot be faked.
  let roll = Math.random() * gifts.reduce((sum, gift) => sum + gift.weight, 0);
  const won = gifts.find((gift) => (roll -= gift.weight) < 0) ?? gifts[gifts.length - 1];

  try {
    await prisma.giftClaim.create({ data: { phone, giftId: won.id } });
  } catch (error) {
    // Two spins from the same phone at once: the first claim wins, return that one.
    const claimed = await prisma.giftClaim.findUnique({
      where: { phone },
      select: { gift: { select: { id: true, label: true, product: productSelect } } }
    });
    if (!claimed) throw error;
    return { ...toPublicGift(claimed.gift), alreadyClaimed: true };
  }

  return { ...toPublicGift(won), alreadyClaimed: false };
}

export async function listAdminGifts() {
  return prisma.gift.findMany({
    where: { deletedAt: null },
    orderBy: { createdAt: 'asc' },
    include: { product: productSelect }
  });
}

async function assertProductExists(productId: number) {
  const product = await prisma.product.findFirst({ where: { id: productId, deletedAt: null }, select: { id: true } });
  if (!product) throw new AppError('Selected product does not exist.', 400);
}

export async function createGift(input: GiftInput) {
  await assertProductExists(input.productId);
  return prisma.gift.create({ data: input, include: { product: productSelect } });
}

export async function updateGift(id: string, input: GiftInput) {
  await assertProductExists(input.productId);
  const result = await prisma.gift.updateMany({ where: { id, deletedAt: null }, data: input });
  if (!result.count) throw new AppError('Gift not found.', 404);
  return prisma.gift.findUniqueOrThrow({ where: { id }, include: { product: productSelect } });
}

export async function deleteGift(id: string) {
  const result = await prisma.gift.updateMany({
    where: { id, deletedAt: null },
    data: { deletedAt: new Date(), active: false }
  });
  if (!result.count) throw new AppError('Gift not found.', 404);
}
