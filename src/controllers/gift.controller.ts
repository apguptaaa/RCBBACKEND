import type { RequestHandler } from 'express';
import { pathParam } from '../validators/common.validator.js';
import { giftIdSchema, giftSchema, giftSpinSchema } from '../validators/gift.validator.js';
import * as gifts from '../services/gift.service.js';

export const listPublicGifts: RequestHandler = async (_req, res) => {
  res.json(await gifts.listPublicGifts());
};

export const spinGift: RequestHandler = async (req, res) => {
  const { phone } = giftSpinSchema.parse(req.body);
  res.json(await gifts.spinForGift(phone));
};

export const listAdminGifts: RequestHandler = async (_req, res) => {
  res.json(await gifts.listAdminGifts());
};

export const createGift: RequestHandler = async (req, res) => {
  res.status(201).json(await gifts.createGift(giftSchema.parse(req.body)));
};

export const updateGift: RequestHandler = async (req, res) => {
  const id = giftIdSchema.parse(pathParam(req.params.id));
  res.json(await gifts.updateGift(id, giftSchema.parse(req.body)));
};

export const deleteGift: RequestHandler = async (req, res) => {
  const id = giftIdSchema.parse(pathParam(req.params.id));
  await gifts.deleteGift(id);
  res.status(204).end();
};
