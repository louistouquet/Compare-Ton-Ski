import {
  type Band,
  END_M,
  POSITIONS,
  type Result,
  START_M,
  STRIPS,
  type Strip,
} from './profile-data';
import { number, SHORT } from './words';

const SVG = 'http://www.w3.org/2000/svg';

export function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = '',
  text = '',
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function shape<K extends keyof SVGElementTagNameMap>(tag: K, attributes: Record<string, string>) {
  const node = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  return node;
}

interface StripInfo {
  readonly title: string;
  readonly note: string;
  readonly unit: string;
  readonly scale: number;
  readonly digits: number;
  readonly top: number;
  readonly base: number;
  /** Pressure pushes into the snow, so it is drawn downwards. */
  readonly down?: boolean;
  readonly ticks: readonly number[];
}

export const INFO: Record<Strip, StripInfo> = {
  pressure: {
    title: 'Pression de la carre sur la neige',
    note: 'Elle descend vers la neige. Là où la courbe revient à zéro, la carre ne touche plus.',
    unit: 'N/cm',
    scale: 0.01,
    digits: 1,
    base: 0,
    top: 15,
    down: true,
    ticks: [5, 10, 15],
  },
  width: {
    title: 'Largeur',
    note: 'Cotes publiées. La bande vient du point de montage, que les marques ne donnent pas.',
    unit: 'mm',
    scale: 2000,
    digits: 0,
    base: 80,
    top: 145,
    ticks: [100, 120, 140],
  },
  stiffness: {
    title: 'Rigidité supposée',
    note: 'Aucune marque ne la publie : la même fourchette est donnée aux deux skis.',
    unit: 'N·m²',
    scale: 1,
    digits: 0,
    base: 0,
    top: 400,
    ticks: [100, 200, 300],
  },
};

const HEIGHT: Record<Strip, number> = { pressure: 190, width: 130, stiffness: 130 };
export const share = (position: number) => (position - START_M) / (END_M - START_M);

function runs(band: Band) {
  const found: { x: number; value: readonly [number, number, number] }[][] = [];
  let open = false;
  band.forEach((value, i) => {
    if (!value) {
      open = false;
      return;
    }
    if (!open) found.push([]);
    open = true;
    found.at(-1)?.push({ x: POSITIONS[i] as number, value });
  });
  return found;
}

export function createStrips(host: HTMLElement) {
  const readouts = new Map<Strip, HTMLElement[]>();
  const plots = new Map<Strip, SVGSVGElement>();
  let latest: Result | undefined;
  let cursor = 0;

  for (const strip of STRIPS) {
    const info = INFO[strip];
    const figure = element('figure', `strip ${strip}`);
    const caption = element('figcaption');
    caption.append(element('h3', '', info.title), element('p', '', info.note));
    const values = element('p', 'readout');
    const cells = SHORT.map((name, ski) => {
      const row = element('span', `ski-${ski}`);
      const value = element('strong');
      row.append(value, ` ${name}`);
      values.append(row);
      return value;
    });
    caption.append(values);
    const svg = shape('svg', { 'aria-hidden': 'true', height: String(HEIGHT[strip]) });
    figure.append(caption, svg);
    host.append(figure);
    readouts.set(strip, cells);
    plots.set(strip, svg);
  }

  const readCursor = () => {
    if (!latest) return;
    const index = Math.round(share(cursor) * (POSITIONS.length - 1));
    for (const strip of STRIPS) {
      const { scale, digits, unit } = INFO[strip];
      latest.bands[strip].forEach((band, ski) => {
        const cell = readouts.get(strip)?.[ski];
        const value = band[index];
        if (!cell) return;
        cell.textContent = value ? `${number(value[1] * scale, digits)} ${unit}` : 'hors du ski';
      });
    }
  };

  const draw = () => {
    if (!latest) return;
    for (const strip of STRIPS) {
      const svg = plots.get(strip);
      if (!svg) continue;
      const info = INFO[strip];
      const width = svg.clientWidth;
      const height = HEIGHT[strip];
      const peak = Math.max(
        info.top,
        ...latest.bands[strip].flat().map((value) => (value ? value[2] * info.scale : 0)),
      );
      const x = (position: number) => (share(position) * width).toFixed(1);
      const y = (value: number) => {
        const t = (value * info.scale - info.base) / (peak - info.base);
        const inset = 3 + Math.max(0, t) * (height - 6);
        return (info.down ? inset : height - inset).toFixed(1);
      };
      const parts: SVGElement[] = [];
      for (const tick of info.ticks) {
        const level = y(tick / info.scale);
        parts.push(
          shape('line', { class: 'grid', x1: '0', x2: String(width), y1: level, y2: level }),
        );
        const label = shape('text', { class: 'tick', x: '0', y: String(Number(level) - 4) });
        label.textContent = tick === info.ticks.at(-1) ? `${tick} ${info.unit}` : String(tick);
        parts.push(label);
      }
      const edge = y(info.base / info.scale);
      parts.push(shape('line', { class: 'base', x1: '0', x2: String(width), y1: edge, y2: edge }));
      latest.bands[strip].forEach((band, ski) => {
        for (const run of runs(band)) {
          const point = (i: 0 | 1 | 2) => run.map((p) => `${x(p.x)},${y(p.value[i])}`);
          parts.push(
            shape('path', {
              class: `band ski-${ski}`,
              d: `M${point(2).join('L')}L${point(0).reverse().join('L')}Z`,
            }),
            shape('path', { class: `line ski-${ski}`, d: `M${point(1).join('L')}` }),
          );
        }
      });
      svg.replaceChildren(...parts);
    }
  };

  new ResizeObserver(draw).observe(host);
  return {
    update(result: Result) {
      latest = result;
      draw();
      readCursor();
    },
    moveTo(position: number) {
      cursor = position;
      readCursor();
    },
  };
}

/** Two intervals on one scale, one row per ski, with the middle value marked. */
export function intervals(
  ranges: readonly { low: number; median: number; high: number }[],
  { scale, digits, unit }: { scale: number; digits: number; unit: string },
) {
  const low = Math.min(...ranges.map((range) => range.low));
  const high = Math.max(...ranges.map((range) => range.high));
  const margin = Math.max((high - low) * 0.12, high * 0.02);
  const place = (value: number) => ((value - low + margin) / (high - low + 2 * margin)) * 100;
  const list = element('ul', 'intervals');
  ranges.forEach((range, ski) => {
    const item = element('li', `ski-${ski}`);
    const track = element('span', 'track');
    const bar = element('span', 'bar');
    bar.style.left = `${place(range.low)}%`;
    bar.style.width = `${Math.max(0.8, place(range.high) - place(range.low))}%`;
    const dot = element('span', 'dot');
    dot.style.left = `${place(range.median)}%`;
    track.append(bar, dot);
    const text = [range.low, range.high].map((value) => number(value * scale, digits));
    const spread = text[0] === text[1] ? text[0] : `${text[0]} à ${text[1]}`;
    item.append(
      element('span', 'name', SHORT[ski]),
      track,
      element('span', 'spread', `${spread} ${unit}`),
    );
    list.append(item);
  });
  return list;
}

export function table(head: readonly string[], rows: readonly (readonly (string | Node)[])[]) {
  const node = element('table');
  const top = element('tr');
  for (const text of head) {
    const cell = element('th', '', text);
    cell.scope = 'col';
    top.append(cell);
  }
  const header = element('thead');
  header.append(top);
  const body = element('tbody');
  for (const row of rows) {
    const line = element('tr');
    row.forEach((content, i) => {
      const cell = element(i === 0 ? 'th' : 'td');
      if (cell instanceof HTMLTableCellElement && i === 0) cell.scope = 'row';
      cell.append(content);
      line.append(cell);
    });
    body.append(line);
  }
  node.append(header, body);
  return node;
}
