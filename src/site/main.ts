import '@fontsource-variable/anybody/standard.css';
import '@fontsource-variable/sofia-sans/wght.css';
import './style.css';
import { type Conditions, type Metric, typicalSki } from '../physics/compare';
import { pressSki } from '../physics/contact';
import { balancedLoadN } from '../physics/outcomes';
import type { SkiShape } from '../physics/profile';
import { SNOWS } from '../physics/snow';
import { type Assumption, PILOTS } from '../pilots';
import { createStrips, element, INFO, intervals, share, table } from './charts';
import { POSITIONS, type Result, STRIPS } from './profile-data';
import type { SkiScene, View } from './scene';
import { headline, lead, number, SHORT, support, WORDS } from './words';

const find = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const SNOW_NAMES = {
  spring: 'neige de printemps',
  groomed: 'piste',
  race: 'piste glacée',
} as const;

const angle = find<HTMLInputElement>('angle');
const weight = find<HTMLInputElement>('weight');
const cursor = find<HTMLInputElement>('cursor');
const deck = find('strips');
const skis = PILOTS.map(typicalSki);
const strips = createStrips(find('charts'));

const snowKey = () =>
  document.querySelector<HTMLInputElement>('input[name=snow]:checked')?.value as keyof typeof SNOWS;
const conditions = (): Conditions => ({
  skierKg: Number(weight.value),
  edgeRad: (Number(angle.value) * Math.PI) / 180,
  snow: SNOWS[snowKey()],
});

// The 3D view is an extra: the page works without it.
let scene: SkiScene | undefined;
function pose({ skierKg, edgeRad, snow }: Conditions) {
  const stance = { loadN: balancedLoadN(skierKg, edgeRad), edgeRad };
  scene?.pose(skis.map((ski) => ({ ski, contact: pressSki(ski, stance, snow), edgeRad })));
}

const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
let busy = false;
let waiting = false;
function request() {
  if (busy) {
    waiting = true;
    return;
  }
  busy = true;
  worker.postMessage(conditions());
}
worker.onmessage = ({ data }: MessageEvent<Result>) => {
  busy = false;
  show(data);
  if (waiting) {
    waiting = false;
    request();
  }
};

function show(result: Result) {
  strips.update(result);
  find('lead').textContent = lead(
    Number(angle.value),
    SNOW_NAMES[snowKey()],
    result.findings.radiusM,
  );

  const order = ['clear', 'likely', 'similar', 'undecided'];
  const metrics = (Object.keys(WORDS) as Metric[]).sort(
    (a, b) => order.indexOf(result.findings[a].verdict) - order.indexOf(result.findings[b].verdict),
  );
  find('findings').replaceChildren(
    ...metrics.map((metric) => {
      const finding = result.findings[metric];
      const words = WORDS[metric];
      const row = element('article', finding.verdict);
      const text = element('div', 'text');
      text.append(
        element('h3', '', headline(metric, finding)),
        element('p', '', words?.why),
        element('p', 'support', support(finding)),
      );
      const figure = element('figure');
      figure.append(element('figcaption', '', words?.measure));
      if (words) figure.append(intervals(finding.ranges, words));
      row.append(text, figure);
      return row;
    }),
  );

  const step = 5;
  find('table').replaceChildren(
    table(
      [
        'Position',
        ...STRIPS.flatMap((strip) => SHORT.map((name) => `${INFO[strip].title}, ${name}`)),
      ],
      POSITIONS.filter((_, i) => i % step === 0).map((position, row) => [
        `${number(position * 100)} cm`,
        ...STRIPS.flatMap((strip) =>
          result.bands[strip].map((band) => {
            const value = band[row * step];
            const { scale, digits, unit } = INFO[strip];
            return value
              ? `${number(value[0] * scale, digits)} à ${number(value[2] * scale, digits)} ${unit}`
              : 'hors du ski';
          }),
        ),
      ]),
    ),
  );
}

function refresh() {
  find('angle-value').textContent = `${angle.value}°`;
  find('weight-value').textContent = `${weight.value} kg`;
  pose(conditions());
  request();
}
find('controls').addEventListener('input', refresh);
find('controls').addEventListener('submit', (event) => event.preventDefault());

// One position along the ski, shared by the 3D view and every curve.
function moveCursor(position: number) {
  strips.moveTo(position);
  find('cursor-line').style.setProperty('--at', String(share(position)));
  const cm = Math.round(position * 100);
  const place =
    cm === 0
      ? 'milieu de la chaussure'
      : `${Math.abs(cm)} cm ${cm > 0 ? 'devant' : 'derrière'} le pied`;
  cursor.setAttribute('aria-valuetext', place);
  find('cursor-line').dataset.place = place;
}
cursor.addEventListener('input', () => moveCursor(Number(cursor.value) / 100));
deck.addEventListener('pointermove', (event) => {
  if (event.pointerType === 'touch' || !(event.target as Element).closest('svg')) return;
  const line = find('ticks').getBoundingClientRect();
  const at = Math.min(1, Math.max(0, (event.clientX - line.left) / line.width));
  const cm = Math.round(-80 + at * 180);
  cursor.value = String(cm);
  moveCursor(cm / 100);
});
for (const cm of [-60, -30, 0, 30, 60, 90]) {
  const tick = element('span', '', cm === 0 ? 'pied' : `${cm > 0 ? '+' : '−'}${Math.abs(cm)}`);
  tick.style.left = `${share(cm / 100) * 100}%`;
  find('ticks').append(tick);
}
moveCursor(0);

const UNKNOWNS: Partial<Record<keyof SkiShape, readonly [string, string, number, number]>> = {
  massKg: ['Poids d’un ski', 'g', 1000, 0],
  mountM: ['Pied par rapport au centre', 'cm', 100, 1],
  tipRockerM: ['Rocker de spatule', 'cm', 100, 0],
  tailRockerM: ['Rocker de talon', 'cm', 100, 0],
  camberM: ['Cambre', 'mm', 1000, 0],
  meanBendingNm2: ['Rigidité moyenne', 'N·m²', 1, 0],
  endSoftness: ['Souplesse des extrémités', '(1 = ski mesuré)', 1, 1],
  tipHeightM: ['Hauteur de spatule', 'mm', 1000, 0],
  tailHeightM: ['Hauteur de talon', 'mm', 1000, 0],
  tailTaperM: ['Fin du talon', 'cm', 100, 0],
};
find('assumed').append(
  table(
    ['Inconnue', ...SHORT, 'Pourquoi cette fourchette'],
    Object.entries(UNKNOWNS).map(([key, [label, unit, scale, digits]]) => {
      const ranges = PILOTS.map(
        ({ assumed }) => (assumed as Partial<Record<string, Assumption>>)[key] as Assumption,
      );
      const reasons = [...new Set(ranges.map((range) => range.reason))];
      const cell = document.createDocumentFragment();
      for (const reason of reasons) cell.append(element('p', '', reason));
      return [
        label,
        ...ranges.map(
          ({ low, high }) =>
            `${number(low * scale, digits)} à ${number(high * scale, digits)} ${unit}`,
        ),
        cell,
      ];
    }),
  ),
);

const radius = ({ published }: (typeof PILOTS)[number]) =>
  typeof published.radiusM === 'number'
    ? `${number(published.radiusM, 1)} m`
    : `${Object.values(published.radiusM as Record<string, number>)
        .map((value) => number(value, 1))
        .join(' / ')} m, de la spatule au talon`;
find('published').append(
  table(
    ['Publié par la marque', ...SHORT],
    [
      ['Longueur', ...PILOTS.map(({ lengthCm }) => `${lengthCm} cm`)],
      [
        'Spatule, patin, talon',
        ...PILOTS.map(
          ({ published: { tipWidthM, waistWidthM, tailWidthM } }) =>
            `${[tipWidthM, waistWidthM, tailWidthM].map((value) => number(value * 1000)).join(' / ')} mm`,
        ),
      ],
      ['Rayon', ...PILOTS.map(radius)],
      ['Poids annoncé', '3240 g la paire', '1800 g sans fixation, base non précisée'],
      [
        'Fiche officielle',
        ...PILOTS.map(({ source }) => {
          const link = element('a', '', new URL(source).hostname.replace('www.', ''));
          link.href = source;
          return link;
        }),
      ],
    ],
  ),
);

refresh();
Promise.all([import('./scene'), document.fonts.load("900 40px 'Anybody Variable'")])
  .then(([{ SkiScene: Scene }]) => {
    scene = new Scene(
      find('scene'),
      PILOTS.map(({ name }, i) => ({
        name: name.split(' ').slice(1).join(' '),
        ski: skis[i] as (typeof skis)[number],
      })),
    );
    find('views').addEventListener('change', ({ target }) =>
      scene?.look((target as HTMLInputElement).value as View),
    );
    settle();
  })
  .catch((error) => {
    console.error(error);
    find('scene').classList.add('unavailable');
  });

/** Opening move: both skis tip onto their edge and bend as the load comes in. */
function settle() {
  const goal = conditions();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    pose(goal);
    return;
  }
  const start = performance.now();
  let touched = false;
  find('controls').addEventListener('input', () => (touched = true), { once: true });
  const step = (now: number) => {
    if (touched) return;
    const t = Math.min(1, (now - start) / 1400);
    const eased = 1 - (1 - t) ** 4;
    const from = (3 * Math.PI) / 180;
    pose({ ...goal, edgeRad: from + (goal.edgeRad - from) * eased });
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
