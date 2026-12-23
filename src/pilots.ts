import unleashed from '../data/skis/nordica-unleashed-98.json';
import mantra from '../data/skis/volkl-m7-mantra.json';
import type { SkiShape } from './physics/profile';
import { skiSchema } from './schema';

/** What the brand does not publish: a range, never a single number, and where it comes from. */
export interface Assumption {
  readonly low: number;
  readonly high: number;
  readonly reason: string;
}

type Unknown = Exclude<
  keyof SkiShape,
  'lengthM' | 'tipWidthM' | 'waistWidthM' | 'tailWidthM' | 'radiusM'
>;

/** Only needed when the brand gives one radius per zone; otherwise they follow from the radius. */
type ZoneUnknown = 'tipTaperM' | 'waistShiftM';

export interface Pilot {
  readonly id: string;
  readonly name: string;
  readonly lengthCm: number;
  readonly source: string;
  readonly published: Pick<
    SkiShape,
    'lengthM' | 'tipWidthM' | 'waistWidthM' | 'tailWidthM' | 'radiusM'
  >;
  readonly assumed: Readonly<Record<Exclude<Unknown, ZoneUnknown>, Assumption>> &
    Readonly<Partial<Record<ZoneUnknown, Assumption>>>;
}

/** Identical for both skis: nothing published lets us tell them apart on these points. */
const SHARED = {
  meanBendingNm2: {
    low: 130,
    high: 230,
    reason:
      'Aucune rigidité publiée. Même fourchette pour les deux skis, d’après trois skis de largeur proche mesurés ailleurs et ramenés à cette longueur (138 à 179 N·m²), puis élargie.',
  },
  endSoftness: {
    low: 0.7,
    high: 1.3,
    reason:
      'Répartition de la rigidité inconnue. Elle varie autour du profil d’un ski all-mountain mesuré à Sherbrooke.',
  },
  camberM: {
    low: 0.002,
    high: 0.006,
    reason: 'Les deux marques annoncent un cambre sous le pied, sans hauteur.',
  },
  tipHeightM: { low: 0.045, high: 0.075, reason: 'Hauteur de spatule non publiée.' },
  tailHeightM: { low: 0.02, high: 0.06, reason: 'Hauteur de talon non publiée.' },
  tailTaperM: { low: 0.06, high: 0.13, reason: 'Position du point le plus large non publiée.' },
  massExponent: {
    low: 0,
    high: 1 / 3,
    reason:
      'Répartition du poids le long du ski inconnue : selon la largeur seule, ou aussi selon l’épaisseur.',
  },
} as const;

function published(data: unknown, lengthCm: number) {
  const ski = skiSchema.parse(data);
  const specs = ski.sizes.find((size) => size.lengthCm === lengthCm)?.specs;
  const radius = specs?.sidecutRadiusM ?? specs?.sidecutRadiiM;
  if (!specs?.tipWidthMm || !specs.waistWidthMm || !specs.tailWidthMm || !radius) {
    throw new Error(`${ski.id} ${lengthCm}: missing published value`);
  }
  return {
    id: ski.id,
    name: `${ski.brand} ${ski.model}`,
    lengthCm,
    source: (specs.waistWidthMm as { source: string }).source,
    published: {
      lengthM: lengthCm / 100,
      tipWidthM: specs.tipWidthMm.value / 1000,
      waistWidthM: specs.waistWidthMm.value / 1000,
      tailWidthM: specs.tailWidthMm.value / 1000,
      radiusM: radius.value,
    },
  };
}

export const PILOTS = [
  {
    ...published(unleashed, 162),
    assumed: {
      ...SHARED,
      massKg: {
        low: 1.54,
        high: 1.7,
        reason:
          'Nordica publie 3240 g la paire sans parler de la fixation. Lu ici comme deux skis nus, à 5 % près.',
      },
      mountM: {
        low: -0.095,
        high: -0.045,
        reason:
          'Point de montage non publié par Nordica. Fourchette large autour de 7 cm derrière le centre, valeur vue dans un extrait et jamais confirmée.',
      },
      tipRockerM: {
        low: 0.26,
        high: 0.45,
        reason:
          'Longueur non publiée. Nordica annonce un profil relevé, un revendeur parle d’un rocker de poudreuse.',
      },
      tailRockerM: {
        low: 0.16,
        high: 0.32,
        reason: 'Longueur non publiée. Nordica annonce un talon relevé.',
      },
    },
  },
  {
    ...published(mantra, 163),
    assumed: {
      ...SHARED,
      massKg: {
        low: 1.71,
        high: 1.89,
        reason:
          'Völkl publie 1800 g sans fixation, sans dire si c’est par ski. Lu ici par ski, à 5 % près : 900 g par ski serait irréaliste pour cette largeur.',
      },
      tipTaperM: {
        low: 0.08,
        high: 0.15,
        reason: 'Position du point le plus large de la spatule non publiée.',
      },
      waistShiftM: {
        low: -0.06,
        high: 0.01,
        reason:
          'Völkl place son rayon « centre » sous la fixation, sans dire où le ski est le plus étroit. Pris entre 6 cm derrière le pied et 1 cm devant.',
      },
      mountM: {
        low: -0.135,
        high: -0.105,
        reason:
          'Point de montage non publié par Völkl. Un site d’essais indique environ 12 cm derrière le centre.',
      },
      tipRockerM: {
        low: 0.16,
        high: 0.33,
        reason: 'Longueur non publiée. Völkl annonce un relevé limité à la spatule et au talon.',
      },
      tailRockerM: {
        low: 0.08,
        high: 0.2,
        reason: 'Longueur non publiée. Völkl annonce un relevé limité à la spatule et au talon.',
      },
    },
  },
] as const satisfies readonly Pilot[];
