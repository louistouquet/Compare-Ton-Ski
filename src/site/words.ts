import type { Finding, Metric } from '../physics/compare';

const formats = new Map<number, Intl.NumberFormat>();
export function number(value: number, digits = 0) {
  let format = formats.get(digits);
  if (!format) {
    format = new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    formats.set(digits, format);
  }
  return format.format(value);
}

/** Short names, with their article. */
export const SHORT = ['Unleashed', 'Mantra'] as const;
const THE = ['l’Unleashed', 'le Mantra'] as const;
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

interface Wording {
  readonly unit: string;
  readonly digits: number;
  readonly scale: number;
  readonly measure: string;
  /** Said of the ski with the lower value. */
  readonly lower: string;
  readonly similar: string;
  readonly undecided: string;
  readonly why: string;
}

/** Order of the page. Grip is computed but left out: it needs torsion to mean anything. */
export const WORDS: Partial<Record<Metric, Wording>> = {
  swingInertiaKgm2: {
    unit: 'kg·m²',
    digits: 2,
    scale: 1,
    measure: 'Résistance à la rotation autour du pied',
    lower: 'demande moins d’effort pour pivoter',
    similar: 'Le même effort pour pivoter',
    undecided: 'Impossible de dire lequel pivote le plus facilement',
    why: 'Plus un ski est lourd loin du pied, plus il résiste quand on le tourne. Ce chiffre ne compte que le ski, comme en l’air ou à plat, sans la neige qui freine.',
  },
  radiusM: {
    unit: 'm',
    digits: 1,
    scale: 1,
    measure: 'Rayon tracé par la carre',
    lower: 'trace plus court',
    similar: 'Ils tracent la même courbe',
    undecided: 'Leurs courbes sont trop proches pour les départager',
    why: 'Sous le pied, la carre du Mantra suit un rayon de 13,7 m, contre 16 m pour l’Unleashed. Plus on incline, plus la neige et la flexion effacent cet écart. En vrai le ski dérape aussi : le virage est plus large que la trace.',
  },
  engagedShare: {
    unit: '%',
    digits: 0,
    scale: 100,
    measure: 'Part du ski dont la carre touche la neige',
    lower: 'pose moins de carre dans la neige',
    similar: 'La même longueur de carre dans la neige',
    undecided: 'Impossible de dire lequel pose le plus de carre',
    why: 'Des extrémités relevées plus tôt raccourcissent la carre utile : le ski se laisse déraper, mais il est moins guidé.',
  },
  stabilityNm2: {
    unit: 'N·m²',
    digits: 0,
    scale: 1,
    measure: 'Étalement de la pression loin du pied',
    lower: 'garde la pression plus près du pied',
    similar: 'La pression s’étale autant sur les deux',
    undecided: 'Personne ne peut dire lequel est le plus stable',
    why: 'Un ski raide appuie loin devant et loin derrière, ce qui le calme à vitesse. Il faudrait connaître leur rigidité, et aucune des deux marques ne la publie.',
  },
  areaM2: {
    unit: 'dm²',
    digits: 1,
    scale: 100,
    measure: 'Surface sous le ski',
    lower: 'offre moins de surface',
    similar: 'Presque la même surface',
    undecided: 'Impossible de départager leur surface',
    why: 'Deux millimètres de patin et un centimètre de longueur ne changent presque rien à la surface qui porte.',
  },
};

export function headline(metric: Metric, { verdict, share }: Finding) {
  const words = WORDS[metric];
  if (!words) return '';
  if (verdict === 'similar') return words.similar;
  if (verdict === 'undecided') return words.undecided;
  const lower = capital(share > 0.5 ? THE[1] : THE[0]);
  return `${lower} ${words.lower}${verdict === 'likely' ? ', probablement' : ''}`;
}

export function support({ verdict, basis }: Finding) {
  if (verdict === 'undecided') return 'Les fourchettes se recouvrent trop pour conclure.';
  if (basis === 'assumed') {
    return 'Cette conclusion repose sur nos hypothèses : elle disparaît ou change si on suppose la même chose des deux skis.';
  }
  return 'Cette conclusion tient même en supposant la même chose des deux skis, partout où les marques se taisent.';
}

export function lead(angle: number, snow: string, { ranges, verdict, share }: Finding) {
  const [a, b] = ranges.map((range) => `${number(range.median, 1)} m`);
  const start = `À ${angle}° sur ${snow}, la carre de l’Unleashed trace un rayon d’environ ${a}, celle du Mantra ${b}.`;
  if (verdict === 'clear' || verdict === 'likely') {
    return `${start} ${capital(share > 0.5 ? THE[1] : THE[0])} trace plus court.`;
  }
  return `${start} L’écart est trop faible pour les départager.`;
}
