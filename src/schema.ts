import { z } from 'zod';

const note = z.string().min(1).optional();

/**
 * Every number we publish says where it comes from. A value nobody published stays absent:
 * it is never filled with a guess that looks like a specification.
 */
const fact = <T extends z.ZodType>(value: T) =>
  z.discriminatedUnion('origin', [
    z.strictObject({
      origin: z.literal('manufacturer'),
      value,
      source: z.url({ protocol: /^https$/ }),
      retrievedOn: z.iso.date(),
      note,
    }),
    z.strictObject({
      origin: z.literal('measured'),
      value,
      source: z.url({ protocol: /^https$/ }),
      retrievedOn: z.iso.date(),
      method: z.string().min(1),
      note,
    }),
    z.strictObject({
      origin: z.literal('estimated'),
      value,
      method: z.string().min(1),
      /** Half-width of the plausible range, in the unit of the value. */
      uncertainty: z.number().positive(),
      note,
    }),
  ]);

const positive = z.number().positive();
const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const season = z.string().regex(/^20\d\d-\d\d$/);

/** Brands weigh different things, so the basis is part of the value. */
const skiWeight = z.strictObject({
  grams: positive,
  per: z.enum(['ski', 'pair', 'unspecified']),
  binding: z.enum(['included', 'excluded', 'unspecified']),
  /** Manufacturing tolerance printed by the brand, as a half-width. */
  toleranceGrams: positive.optional(),
});

const skiSpecs = z.strictObject({
  tipWidthMm: fact(positive).optional(),
  waistWidthMm: fact(positive).optional(),
  tailWidthMm: fact(positive).optional(),
  sidecutRadiusM: fact(positive).optional(),
  /** Set when the printed radius is not one plain radius, so it is never compared with one. */
  sidecutRadiusKind: z.enum(['average', 'above', 'centre']).optional(),
  /** For skis whose brand publishes one radius per zone. Some models have no separate front radius. */
  sidecutRadiiM: fact(
    z.strictObject({ tip: positive, front: positive.optional(), centre: positive, tail: positive }),
  ).optional(),
  weight: fact(skiWeight).optional(),
  /** Negative is towards the tail. */
  mountPoint: fact(
    z.strictObject({ cm: z.number(), from: z.enum(['true-center', 'unspecified']) }),
  ).optional(),
});

export const skiSchema = z.strictObject({
  id,
  brand: z.string().min(1),
  model: z.string().min(1),
  season: season.optional(),
  /** Published for the model without saying which length it applies to. */
  specs: skiSpecs,
  sizes: z.array(z.strictObject({ lengthCm: positive, specs: skiSpecs })).min(1),
});

export const bindingSchema = z.strictObject({
  id,
  brand: z.string().min(1),
  model: z.string().min(1),
  season: season.optional(),
  specs: z.strictObject({
    releaseRange: fact(
      z
        .strictObject({ min: positive, max: positive })
        .refine((range) => range.min < range.max, 'min must be below max'),
    ).optional(),
    standHeightMm: fact(positive).optional(),
    weight: fact(
      z.strictObject({ grams: positive, per: z.enum(['binding', 'pair', 'unspecified']) }),
    ).optional(),
    heelAdjustmentMm: fact(positive).optional(),
  }),
});

export type Ski = z.infer<typeof skiSchema>;
export type Binding = z.infer<typeof bindingSchema>;
