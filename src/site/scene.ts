import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OrthographicCamera,
  PCFShadowMap,
  PlaneGeometry,
  RepeatWrapping,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Contact, SkiProfile } from '../physics/contact';
import { END_M, START_M } from './profile-data';

export const COLOURS = ['#e8480c', '#6b2fb3'] as const;
const SNOW = '#f4f7fa';
/** Distance of each ski from the viewer; the edge in the snow faces the viewer. */
const LANES_M = [-0.27, 0.16] as const;
const SNOW_BACK_M = -0.62;
const SNOW_FRONT_M = 0.42;
const SAMPLES = 260;
/** Pressure drawn on the snow, metres of drawing per N/m. */
const PRESSURE_SCALE = 7e-5;

export type View = 'quarter' | 'side' | 'top';
const ELEVATION: Record<View, number> = { quarter: 32, side: 4, top: 68 };

export interface Pose {
  readonly ski: SkiProfile;
  readonly contact: Contact;
  readonly edgeRad: number;
}

type Point = (u: number, n: number, i: number) => readonly [number, number, number];

/** A band of the ski's skin running from tail to tip. */
class Skin {
  readonly geometry = new BufferGeometry();
  private readonly positions = new BufferAttribute(new Float32Array(SAMPLES * 6), 3);

  constructor() {
    const uv = new Float32Array(SAMPLES * 4);
    const index: number[] = [];
    for (let i = 0; i < SAMPLES; i++) {
      const u = i / (SAMPLES - 1);
      uv.set([u, 0, u, 1], i * 4);
      if (i > 0) {
        const a = 2 * i;
        index.push(a - 2, a - 1, a, a - 1, a + 1, a);
      }
    }
    this.geometry.setAttribute('position', this.positions);
    this.geometry.setAttribute('uv', new BufferAttribute(uv, 2));
    this.geometry.setIndex(index);
  }

  set(first: (i: number) => readonly number[], second: (i: number) => readonly number[]) {
    for (let i = 0; i < SAMPLES; i++) {
      this.positions.set([...first(i), ...second(i)], i * 6);
    }
    this.positions.needsUpdate = true;
    this.geometry.computeVertexNormals();
    this.geometry.computeBoundingSphere();
  }
}

/** Our own drawing: the model's name and a ruler from the boot centre. No brand artwork. */
function topsheet(name: string, colour: string, ski: SkiProfile) {
  const canvas = document.createElement('canvas');
  canvas.width = 4096;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) return new CanvasTexture(canvas);
  const at = (positionM: number) => ((positionM + ski.bootCentreM) / ski.lengthM) * canvas.width;
  context.fillStyle = colour;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = 'rgba(255,255,255,0.92)';
  context.font = "900 118px 'Anybody Variable'";
  context.fontStretch = 'ultra-expanded';
  context.textBaseline = 'middle';
  context.textAlign = 'center';
  context.fillText(name.toUpperCase(), at(0.51), 138, 1250);
  context.fillText(String(Math.round(ski.lengthM * 100)), at(-0.47), 138);
  for (let cm = -80; cm <= 100; cm += 5) {
    const x = at(cm / 100);
    context.fillRect(x - 2, 0, 4, cm % 10 === 0 ? 34 : 18);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Fine grain so the low sun reads the surface as snow and not as paper. */
function snowGrain() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const context = canvas.getContext('2d');
  if (context) {
    const image = context.createImageData(256, 256);
    for (let i = 0; i < image.data.length; i += 4) {
      const value = 110 + Math.random() * 90;
      image.data.set([value, value, value, 255], i);
    }
    context.putImageData(image, 0, 0);
  }
  const texture = new CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(26, 5);
  return texture;
}

class SkiModel {
  readonly group = new Group();
  private readonly top = new Skin();
  private readonly walls = [new Skin(), new Skin()] as const;
  private readonly edges = [new Skin(), new Skin()] as const;
  private readonly base = new Skin();
  private readonly print = new Skin();
  private readonly mount = new Group();
  private readonly laneM: number;

  constructor(name: string, colour: string, laneM: number, ski: SkiProfile) {
    this.laneM = laneM;
    const map = topsheet(name, colour, ski);
    const paint = new MeshStandardMaterial({
      map,
      emissive: '#ffffff',
      emissiveMap: map,
      emissiveIntensity: 0.22,
      roughness: 0.38,
      side: DoubleSide,
    });
    const wall = new MeshStandardMaterial({ color: '#141c33', roughness: 0.6, side: DoubleSide });
    const steel = new MeshStandardMaterial({
      color: '#c9d2dc',
      metalness: 0.75,
      roughness: 0.3,
      side: DoubleSide,
    });
    const add = (skin: Skin, material: MeshStandardMaterial | MeshBasicMaterial, shadow = true) => {
      const mesh = new Mesh(skin.geometry, material);
      mesh.castShadow = shadow;
      mesh.receiveShadow = shadow;
      this.group.add(mesh);
      return mesh;
    };
    add(this.top, paint);
    add(this.base, wall);
    for (const skin of this.walls) add(skin, wall);
    for (const skin of this.edges) add(skin, steel);
    const print = add(
      this.print,
      new MeshBasicMaterial({
        color: new Color(colour),
        transparent: true,
        opacity: 0.8,
        side: DoubleSide,
        toneMapped: false,
        depthWrite: false,
      }),
      false,
    );
    print.renderOrder = 1;
    this.mount.add(...binding());
    this.group.add(this.mount);
  }

  pose({ ski, contact, edgeRad }: Pose) {
    const [sin, cos] = [Math.sin(edgeRad), Math.cos(edgeRad)];
    const widest = Math.max(...ski.halfWidthM);
    const stiffest = Math.max(...ski.bendingNm2);
    const sample = (values: ArrayLike<number>, i: number) => {
      const node = (i / (SAMPLES - 1)) * (values.length - 1);
      const index = Math.min(values.length - 2, Math.floor(node));
      const t = node - index;
      const value = (k: number) => values[Math.max(0, Math.min(values.length - 1, k))] as number;
      const [a, b, c, d] = [value(index - 1), value(index), value(index + 1), value(index + 2)];
      // Catmull-Rom, only to draw smooth outlines between the nodes of the model.
      return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
    };
    const along = (i: number) => (i / (SAMPLES - 1)) * ski.lengthM - ski.bootCentreM;
    const bend = (i: number) => sample(contact.deflectionM, i) - sample(ski.baseHeightM, i);
    // The model stops at a blunt end; the drawing rounds the last centimetres.
    const roundedShare = 0.05 / ski.lengthM;
    const half = Array.from({ length: SAMPLES }, (_, i) => {
      const end = Math.min(i, SAMPLES - 1 - i) / (SAMPLES - 1);
      if (end >= roundedShare) return sample(ski.halfWidthM, i);
      const inner = (i < SAMPLES / 2 ? roundedShare : 1 - roundedShare) * (SAMPLES - 1);
      return sample(ski.halfWidthM, inner) * Math.sqrt(1 - (1 - end / roundedShare) ** 2);
    });
    // Thickness is not published: drawn from the supposed stiffness, 12 mm at most.
    const thickness = Array.from({ length: SAMPLES }, (_, i) =>
      Math.max(0.0025, 0.012 * Math.cbrt(sample(ski.bendingNm2, i) / stiffest)),
    );
    const place: Point = (u, n, i) => {
      const down = bend(i) - n;
      return [along(i), widest * sin - u * sin - down * cos, this.laneM + u * cos - down * sin];
    };
    const h = (i: number) => half[i] as number;
    const t = (i: number) => thickness[i] as number;
    const inset = (i: number) => h(i) - Math.min(0.003, h(i) * 0.3);

    this.top.set(
      (i) => place(inset(i), t(i), i),
      (i) => place(-inset(i), t(i), i),
    );
    this.base.set(
      (i) => place(h(i), 0, i),
      (i) => place(-h(i), 0, i),
    );
    [1, -1].forEach((side, k) => {
      this.edges[k]?.set(
        (i) => place(side * h(i), 0, i),
        (i) => place(side * h(i), 0.002, i),
      );
      this.walls[k]?.set(
        (i) => place(side * h(i), 0.002, i),
        (i) => place(side * inset(i), t(i), i),
      );
    });
    this.print.set(
      (i) => [along(i), 0.0015, place(h(i), 0, i)[2]],
      (i) => [
        along(i),
        0.0015,
        place(h(i), 0, i)[2] + sample(contact.reactionNm, i) * PRESSURE_SCALE,
      ],
    );

    const middle = Math.round((ski.bootCentreM / ski.lengthM) * (SAMPLES - 1));
    this.mount.position.set(...place(0, t(middle), middle));
    this.mount.rotation.x = edgeRad;
  }
}

/** Neutral toe and heel pieces, only to show where the boot pushes. */
function binding() {
  const dark = new MeshStandardMaterial({ color: '#1b2338', roughness: 0.45 });
  const light = new MeshStandardMaterial({ color: '#6d7a94', metalness: 0.35, roughness: 0.4 });
  const part = (
    [length, height, width]: readonly [number, number, number],
    [x, y]: readonly [number, number],
    material: MeshStandardMaterial,
  ) => {
    const mesh = new Mesh(
      new RoundedBoxGeometry(length, height, width, 4, Math.min(length, height, width) * 0.28),
      material,
    );
    mesh.position.set(x, y + height / 2, 0);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };
  return [
    part([0.11, 0.014, 0.066], [0.18, 0], dark),
    part([0.075, 0.026, 0.05], [0.2, 0.012], light),
    part([0.024, 0.016, 0.078], [0.165, 0.014], dark),
    part([0.15, 0.014, 0.062], [-0.185, 0], dark),
    part([0.07, 0.036, 0.044], [-0.19, 0.012], light),
    part([0.07, 0.013, 0.03], [-0.222, 0.036], dark),
  ];
}

function snowGround() {
  const geometry = new PlaneGeometry(8, SNOW_FRONT_M - SNOW_BACK_M, 400, 60);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, 0, (SNOW_FRONT_M + SNOW_BACK_M) / 2);
  const position = geometry.getAttribute('position');
  for (let i = 0; i < position.count; i++) {
    const [x, z] = [position.getX(i), position.getZ(i)];
    // Flat where the skis are, a soft drift behind them.
    const far = Math.max(0, (-0.42 - z) / 0.2);
    const drift = 0.03 + 0.022 * Math.sin(x * 2.3 + 0.6) + 0.012 * Math.sin(x * 5.9);
    position.setY(i, far * far * drift);
  }
  geometry.computeVertexNormals();
  const snow = new Mesh(
    geometry,
    new MeshStandardMaterial({
      color: SNOW,
      roughness: 0.95,
      bumpMap: snowGrain(),
      bumpScale: 1.6,
    }),
  );
  snow.receiveShadow = true;
  return snow;
}

export class SkiScene {
  private readonly scene = new Scene();
  private readonly camera = new OrthographicCamera();
  private readonly renderer: WebGLRenderer;
  private readonly models: readonly SkiModel[];
  private readonly host: HTMLElement;
  private elevation: number;
  private view: View = 'quarter';
  private turn = 0;
  private frame = 0;
  private readonly still = matchMedia('(prefers-reduced-motion: reduce)');

  constructor(host: HTMLElement, skis: readonly { name: string; ski: SkiProfile }[]) {
    this.host = host;
    this.elevation = this.angle('quarter');
    const canvas = host.querySelector('canvas') as HTMLCanvasElement;
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;

    const sun = new DirectionalLight('#fff1dc', 2.9);
    sun.position.set(-1.9, 1.7, 1.1);
    sun.castShadow = true;
    sun.shadow.mapSize.set(4096, 1024);
    sun.shadow.radius = 4;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.002;
    Object.assign(sun.shadow.camera, {
      left: -1.4,
      right: 1.4,
      top: 0.9,
      bottom: -0.9,
      near: 0.1,
      far: 5,
    });
    this.scene.add(sun, new HemisphereLight('#c4d9ff', '#eef3fa', 1.7), snowGround());

    this.models = skis.map(
      ({ name, ski }, i) => new SkiModel(name, COLOURS[i] as string, LANES_M[i] as number, ski),
    );
    this.scene.add(...this.models.map((model) => model.group));
    this.enableDrag(canvas);
    new ResizeObserver(() => this.draw()).observe(host);
  }

  pose(poses: readonly Pose[]) {
    poses.forEach((pose, i) => {
      this.models[i]?.pose(pose);
    });
    this.draw();
  }

  /** On a narrow screen the skis are small: look at them from higher up. */
  private angle(view: View) {
    return view === 'quarter' && this.host.clientWidth < 760 ? 52 : ELEVATION[view];
  }

  look(view: View) {
    this.view = view;
    const target = this.angle(view);
    const [fromElevation, fromTurn, start] = [this.elevation, this.turn, performance.now()];
    cancelAnimationFrame(this.frame);
    const step = (now: number) => {
      const t = this.still.matches ? 1 : Math.min(1, (now - start) / 700);
      const eased = 1 - (1 - t) ** 4;
      this.elevation = fromElevation + (target - fromElevation) * eased;
      this.turn = fromTurn * (1 - eased);
      this.draw();
      if (t < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  /** Dragging tilts the view. It comes back on release, so the curves below stay aligned. */
  private enableDrag(canvas: HTMLCanvasElement) {
    let from: { x: number; y: number; elevation: number } | undefined;
    canvas.addEventListener('pointerdown', ({ clientX, clientY, pointerId, pointerType }) => {
      if (pointerType === 'touch') return;
      cancelAnimationFrame(this.frame);
      canvas.setPointerCapture(pointerId);
      from = { x: clientX, y: clientY, elevation: this.elevation };
    });
    canvas.addEventListener('pointermove', ({ clientX, clientY }) => {
      if (!from) return;
      this.turn = Math.max(-60, Math.min(60, (from.x - clientX) * 0.15));
      this.elevation = Math.max(3, Math.min(85, from.elevation + (clientY - from.y) * 0.2));
      this.draw();
    });
    const release = () => {
      if (!from) return;
      from = undefined;
      this.look(this.view);
    };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
  }

  private draw() {
    const { clientWidth: width, clientHeight: height } = this.host;
    if (!width || !height) return;
    const deck = document.getElementById('strips')?.getBoundingClientRect();
    const host = this.host.getBoundingClientRect();
    const padding = Number.parseFloat(
      getComputedStyle(document.getElementById('strips') as HTMLElement).paddingLeft,
    );
    const left = (deck?.left ?? 0) - host.left + padding;
    const inner = (deck?.width ?? width) - 2 * padding;
    const metresPerPixel = (END_M - START_M) / inner;

    const elevation = (this.elevation * Math.PI) / 180;
    const turn = (this.turn * Math.PI) / 180;
    const centreX = START_M + (width / 2 - left) * metresPerPixel;
    const halfHeight = (height * metresPerPixel) / 2;
    const halfWidth = (width * metresPerPixel) / 2;
    // The front edge of the snow sits on the bottom of the picture, where the page takes over.
    const front = SNOW_FRONT_M - 0.09 * Math.max(0, Math.min(1, (this.elevation - 32) / 36));
    const middle = -front * Math.sin(elevation) + halfHeight;
    const aim = new Vector3(centreX, 0, 0);
    this.camera.position
      .set(
        Math.sin(turn) * Math.cos(elevation),
        Math.sin(elevation),
        Math.cos(turn) * Math.cos(elevation),
      )
      .multiplyScalar(5)
      .add(aim);
    this.camera.lookAt(aim);
    Object.assign(this.camera, {
      left: -halfWidth,
      right: halfWidth,
      top: middle + halfHeight,
      bottom: middle - halfHeight,
      near: 0.1,
      far: 12,
    });
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.renderer.render(this.scene, this.camera);
  }
}
