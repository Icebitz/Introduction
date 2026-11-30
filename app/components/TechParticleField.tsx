"use client";

import { useEffect, useRef } from "react";

type Vec3 = [number, number, number];

type Model = {
  pos: Float32Array;
  weight: Uint8Array;
  edges: Uint32Array;
  color: Vec3;
  scale: number;
};

type Body = {
  slot: number;
  kind: number;
  cx: number;
  cy: number;
  radius: number;
  angle: number;
  speed: number;
  tilt: number;
  roll: number;
  age: number;
  life: number;
  fadeIn: number;
  fadeOut: number;
};

type Dust = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
};

function seeded(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class MeshBuilder {
  pos: Vec3[] = [];
  weight: number[] = [];
  edges = new Set<number>();

  add(x: number, y: number, z: number, weight = 1) {
    this.pos.push([x, y, z]);
    this.weight.push(weight);
    return this.pos.length - 1;
  }

  link(i: number, j: number, total = 4096) {
    this.edges.add(Math.min(i, j) * total + Math.max(i, j));
  }

  linkNearest(indices: number[], k: number, maxDist: number, total = 4096) {
    const max2 = maxDist * maxDist;
    for (const i of indices) {
      const [xi, yi, zi] = this.pos[i];
      const best: Array<[number, number]> = [];
      for (const j of indices) {
        if (i === j) continue;
        const [xj, yj, zj] = this.pos[j];
        const d2 = (xi - xj) ** 2 + (yi - yj) ** 2 + (zi - zj) ** 2;
        if (d2 > max2) continue;
        if (best.length < k) {
          best.push([d2, j]);
          best.sort((a, b) => a[0] - b[0]);
        } else if (d2 < best[k - 1][0]) {
          best[k - 1] = [d2, j];
          best.sort((a, b) => a[0] - b[0]);
        }
      }
      for (const [, j] of best) {
        this.edges.add(Math.min(i, j) * total + Math.max(i, j));
      }
    }
  }

  finish(color: Vec3, total = 4096): Model {
    let maxR = 0;
    for (const [x, y, z] of this.pos) maxR = Math.max(maxR, Math.hypot(x, y, z));
    const pos = new Float32Array(this.pos.length * 3);
    this.pos.forEach(([x, y, z], i) => {
      pos[i * 3] = x / maxR;
      pos[i * 3 + 1] = y / maxR;
      pos[i * 3 + 2] = z / maxR;
    });
    const edges = new Uint32Array(this.edges.size * 2);
    let e = 0;
    for (const key of this.edges) {
      edges[e++] = Math.floor(key / total);
      edges[e++] = key % total;
    }
    return { pos, weight: Uint8Array.from(this.weight), edges, color, scale: 1 };
  }
}

function makeBrain(): Model {
  const rng = seeded(11);
  const mesh = new MeshBuilder();
  const surface: number[] = [];

  for (const side of [-1, 1]) {
    for (let i = 0; i < 520; i += 1) {
      const u = rng() * 2 - 1;
      const theta = rng() * Math.PI * 2;
      const ring = Math.sqrt(1 - u * u);
      const dx = ring * Math.cos(theta);
      const dy = u;
      const dz = ring * Math.sin(theta);
      const rx = dx * side < 0 ? 0.14 : 0.44;
      let y = dy * 0.56;
      if (y < -0.2) y = -0.2 + (y + 0.2) * 0.5;
      if (dz > 0.15 && dy < 0.1) y -= 0.1 * dz;
      const fold =
        1 + 0.06 * Math.sin(dx * 15 + dz * 11) * Math.cos(dy * 14 - dz * 8) + (rng() - 0.5) * 0.035;
      surface.push(mesh.add(side * 0.2 + dx * rx * fold, y * fold + 0.1, dz * 0.86 * fold));
    }
  }

  for (let i = 0; i < 220; i += 1) {
    const u = rng() * 2 - 1;
    const theta = rng() * Math.PI * 2;
    const ring = Math.sqrt(1 - u * u);
    const x = ring * Math.cos(theta) * 0.44;
    const z = ring * Math.sin(theta) * 0.28;
    const y = u * 0.2 + 0.018 * Math.sin(z * 60 + x * 8);
    surface.push(mesh.add(x, y - 0.42, z - 0.56));
  }

  for (let i = 0; i < 46; i += 1) {
    const t = rng();
    const a = rng() * Math.PI * 2;
    surface.push(mesh.add(Math.cos(a) * 0.08, -0.3 - t * 0.5, -0.24 - t * 0.08 + Math.sin(a) * 0.08));
  }

  mesh.linkNearest(surface, 4, 0.2);
  return mesh.finish([96, 214, 255]);
}

function makeChain(): Model {
  const rng = seeded(23);
  const mesh = new MeshBuilder();
  const all: number[] = [];
  const a = 0.26;
  const straight = 0.42;
  const tube = 0.085;
  const perimeter = 2 * straight + 2 * Math.PI * a;
  const along = 46;
  const around = 7;

  const centerline = (t: number) => {
    if (t < straight) return { x: -straight / 2 + t, y: a, tx: 1, ty: 0 };
    if (t < straight + Math.PI * a) {
      const ang = Math.PI / 2 - (t - straight) / a;
      return { x: straight / 2 + a * Math.cos(ang), y: a * Math.sin(ang), tx: Math.sin(ang), ty: -Math.cos(ang) };
    }
    if (t < 2 * straight + Math.PI * a) {
      return { x: straight / 2 - (t - straight - Math.PI * a), y: -a, tx: -1, ty: 0 };
    }
    const ang = -Math.PI / 2 - (t - 2 * straight - Math.PI * a) / a;
    return { x: -straight / 2 + a * Math.cos(ang), y: a * Math.sin(ang), tx: Math.sin(ang), ty: -Math.cos(ang) };
  };

  [-1, 0, 1].forEach((link) => {
    const offset = link * 0.72;
    const crossed = link === 0;
    for (let j = 0; j < along; j += 1) {
      for (let k = 0; k < around; k += 1) {
        const t = ((j + rng() * 0.45) / along) * perimeter;
        const phi = ((k + rng() * 0.45) / around) * Math.PI * 2;
        const c = centerline(t);
        const nx = c.ty;
        const ny = -c.tx;
        const lx = c.x + nx * tube * Math.cos(phi);
        const ly = c.y + ny * tube * Math.cos(phi);
        const lz = tube * Math.sin(phi);
        const weight = rng() < 0.18 ? 2 : 1;
        all.push(
          crossed ? mesh.add(lx + offset, lz, ly, weight) : mesh.add(lx + offset, ly, lz, weight),
        );
      }
    }
  });

  mesh.linkNearest(all, 5, 0.15);
  return { ...mesh.finish([170, 190, 255]), scale: 1.2 };
}

const LAND: Array<[number, number, number, number]> = [
  [48, -100, 22, 32],
  [63, -125, 11, 30],
  [16, -92, 9, 11],
  [-14, -60, 24, 15],
  [-40, -68, 12, 7],
  [51, 14, 11, 21],
  [64, 22, 8, 15],
  [8, 18, 26, 20],
  [-22, 25, 14, 12],
  [50, 90, 21, 48],
  [63, 120, 11, 40],
  [21, 78, 11, 9],
  [27, 46, 9, 12],
  [12, 104, 9, 9],
  [-2, 116, 6, 14],
  [-25, 134, 11, 17],
  [72, -40, 9, 16],
  [-83, 0, 7, 360],
];

function isLand(lat: number, lon: number) {
  const noise = Math.sin(lat * 0.21 + lon * 0.13) * 0.14 + Math.sin(lat * 0.07 - lon * 0.31) * 0.1;
  for (const [la, lo, rla, rlo] of LAND) {
    const dl = ((((lon - lo + 540) % 360) + 360) % 360) - 180;
    if (((lat - la) / rla) ** 2 + (dl / rlo) ** 2 < 1 + noise) return true;
  }
  return false;
}

function makeGlobe(): Model {
  const rng = seeded(37);
  const mesh = new MeshBuilder();
  const toXYZ = (lat: number, lon: number, r: number): Vec3 => {
    const la = (lat * Math.PI) / 180;
    const lo = (lon * Math.PI) / 180;
    return [Math.cos(la) * Math.cos(lo) * r, Math.sin(la) * r, Math.cos(la) * Math.sin(lo) * r];
  };

  const step = 3.4;
  for (let lat = -84; lat <= 84; lat += step) {
    const lonStep = step / Math.max(0.2, Math.cos((lat * Math.PI) / 180));
    for (let lon = -180; lon < 180; lon += lonStep) {
      if (!isLand(lat, lon)) continue;
      const [x, y, z] = toXYZ(lat, lon, 1);
      mesh.add(x, y, z, 0);
    }
  }

  const network: number[] = [];
  for (let i = 0; i < 110; i += 1) {
    const lat = Math.asin(rng() * 2 - 1) * (180 / Math.PI);
    const lon = rng() * 360 - 180;
    const r = i < 80 ? 1.01 : 1.1 + rng() * 0.22;
    const [x, y, z] = toXYZ(lat, lon, r);
    network.push(mesh.add(x, y, z, rng() < 0.3 ? 2 : 1));
  }
  mesh.linkNearest(network, 3, 0.62);
  return mesh.finish([84, 232, 150]);
}

type Stroke2D = Array<[number, number]>;

function addSegment(mesh: MeshBuilder, a: Vec3, b: Vec3, step: number, ids: number[], weight = 1) {
  const count = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / step));
  let prev = -1;
  for (let i = 0; i <= count; i += 1) {
    const t = i / count;
    const id = mesh.add(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, weight);
    if (prev >= 0) mesh.link(prev, id);
    ids.push(id);
    prev = id;
  }
}

function addBox(mesh: MeshBuilder, rng: () => number, c: Vec3, h: Vec3, step: number) {
  const ids: number[] = [];
  const corners: Vec3[] = [];
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) corners.push([c[0] + sx * h[0], c[1] + sy * h[1], c[2] + sz * h[2]]);
    }
  }
  for (let i = 0; i < 8; i += 1) {
    for (let j = i + 1; j < 8; j += 1) {
      const diff = [0, 1, 2].filter((axis) => corners[i][axis] !== corners[j][axis]).length;
      if (diff === 1) addSegment(mesh, corners[i], corners[j], step, ids);
    }
  }
  for (const corner of corners) ids.push(mesh.add(corner[0], corner[1], corner[2], 2));
  for (let axis = 0; axis < 3; axis += 1) {
    const [u, v] = [0, 1, 2].filter((a) => a !== axis);
    const count = Math.round(((4 * h[u] * h[v]) / (step * step)) * 0.45);
    for (const side of [-1, 1]) {
      for (let n = 0; n < count; n += 1) {
        const p: Vec3 = [0, 0, 0];
        p[axis] = c[axis] + side * h[axis];
        p[u] = c[u] + (rng() * 2 - 1) * h[u] * 0.92;
        p[v] = c[v] + (rng() * 2 - 1) * h[v] * 0.92;
        ids.push(mesh.add(p[0], p[1], p[2]));
      }
    }
  }
  return ids;
}

function addTriangle(mesh: MeshBuilder, a: Vec3, b: Vec3, c: Vec3, step: number, ids: number[]) {
  const n = Math.max(1, Math.round(Math.max(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2])) / step));
  for (let i = 0; i <= n; i += 1) {
    for (let j = 0; i + j <= n; j += 1) {
      const u = i / n;
      const v = j / n;
      const corner = (i === 0 && j === 0) || i === n || j === n;
      ids.push(
        mesh.add(
          a[0] + (b[0] - a[0]) * u + (c[0] - a[0]) * v,
          a[1] + (b[1] - a[1]) * u + (c[1] - a[1]) * v,
          a[2] + (b[2] - a[2]) * u + (c[2] - a[2]) * v,
          corner ? 2 : 1,
        ),
      );
    }
  }
}

function addStrokeTubes(mesh: MeshBuilder, strokes: Stroke2D[], halfWidth: number, depth: number, step: number) {
  const ids: number[] = [];
  for (const stroke of strokes) {
    for (let s = 0; s < stroke.length - 1; s += 1) {
      const [x0, y0] = stroke[s];
      const [x1, y1] = stroke[s + 1];
      const length = Math.hypot(x1 - x0, y1 - y0);
      const count = Math.max(1, Math.round(length / step));
      const nx = -(y1 - y0) / length;
      const ny = (x1 - x0) / length;
      for (let i = 0; i <= count; i += 1) {
        const t = i / count;
        const x = x0 + (x1 - x0) * t;
        const y = y0 + (y1 - y0) * t;
        for (const side of [-1, 1]) {
          for (const z of [-depth, depth]) {
            ids.push(mesh.add(x + nx * halfWidth * side, y + ny * halfWidth * side, z, i === 0 ? 2 : 1));
          }
        }
      }
    }
  }
  mesh.linkNearest(ids, 4, Math.max(step, halfWidth * 2, depth * 2) * 1.35);
  return ids;
}

function makeNeural(): Model {
  const rng = seeded(41);
  const mesh = new MeshBuilder();
  const layers = [4, 6, 6, 3];
  const xs = [-0.95, -0.32, 0.32, 0.95];
  const nodes: number[][] = layers.map((count, layer) => {
    const radius = count === 3 ? 0.36 : count === 4 ? 0.46 : 0.62;
    return Array.from({ length: count }, (_, k) => {
      const angle = (k / count) * Math.PI * 2 + layer * 0.35;
      const x = xs[layer];
      const y = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const center = mesh.add(x, y, z, 2);
      const shell: number[] = [];
      for (let h = 0; h < 14; h += 1) {
        const u = rng() * 2 - 1;
        const theta = rng() * Math.PI * 2;
        const ring = Math.sqrt(1 - u * u);
        shell.push(mesh.add(x + ring * Math.cos(theta) * 0.075, y + u * 0.075, z + ring * Math.sin(theta) * 0.075));
      }
      mesh.linkNearest(shell, 3, 0.12);
      shell.forEach((id, i) => i % 3 === 0 && mesh.link(center, id));
      return center;
    });
  });
  for (let layer = 0; layer < nodes.length - 1; layer += 1) {
    for (const a of nodes[layer]) {
      for (const b of nodes[layer + 1]) mesh.link(a, b);
    }
  }
  return mesh.finish([190, 150, 255]);
}

function makeChip(): Model {
  const mesh = new MeshBuilder();
  const die: number[] = [];
  const step = 0.075;
  for (const y of [-0.07, 0.07]) {
    for (let x = -0.6; x <= 0.601; x += step) {
      for (let z = -0.6; z <= 0.601; z += step) die.push(mesh.add(x, y, z, 1));
    }
  }
  mesh.linkNearest(die, 4, step * 1.5);

  const core: number[] = [];
  for (let x = -0.28; x <= 0.281; x += 0.056) {
    for (let z = -0.28; z <= 0.281; z += 0.056) core.push(mesh.add(x, 0.14, z, 2));
  }
  mesh.linkNearest(core, 4, 0.085);

  const pins = 7;
  for (let side = 0; side < 4; side += 1) {
    for (let k = 0; k < pins; k += 1) {
      const offset = -0.48 + (k / (pins - 1)) * 0.96;
      const out = (v: number): Vec3 => {
        if (side === 0) return [v, 0, offset];
        if (side === 1) return [-v, 0, offset];
        if (side === 2) return [offset, 0, v];
        return [offset, 0, -v];
      };
      const ids: number[] = [];
      const start = out(0.6);
      const knee = out(0.82);
      const foot: Vec3 = [knee[0], -0.2, knee[2]];
      addSegment(mesh, start, knee, 0.05, ids);
      addSegment(mesh, knee, foot, 0.05, ids, 2);
    }
  }
  return mesh.finish([110, 225, 255]);
}

function makeBlocks(): Model {
  const rng = seeded(59);
  const mesh = new MeshBuilder();
  const centers: Vec3[] = [-1.05, -0.35, 0.35, 1.05].map((x, i) => [x, Math.sin(i * 1.3) * 0.18, i % 2 ? 0.16 : -0.16]);
  const half = 0.22;
  centers.forEach((c) => {
    const ids = addBox(mesh, rng, c, [half, half, half], 0.06);
    mesh.linkNearest(ids, 4, 0.1);
  });
  for (let i = 0; i < centers.length - 1; i += 1) {
    const a = centers[i];
    const b = centers[i + 1];
    const ids: number[] = [];
    addSegment(mesh, [a[0] + half, a[1], a[2]], [b[0] - half, b[1], b[2]], 0.05, ids, 2);
  }
  return mesh.finish([120, 175, 255]);
}

function makeEthereum(): Model {
  const mesh = new MeshBuilder();
  const ids: number[] = [];
  const r = 0.62;
  const ring = (y: number): Vec3[] => [0, 1, 2, 3].map((k) => [Math.cos((k * Math.PI) / 2) * r, y, Math.sin((k * Math.PI) / 2) * r]);
  const top: Vec3 = [0, 1, 0];
  const upperBottom: Vec3 = [0, -0.26, 0];
  const lowerTop: Vec3 = [0, -0.36, 0];
  const bottom: Vec3 = [0, -1, 0];
  const equator = ring(0.02);
  const lower = ring(-0.46);
  for (let k = 0; k < 4; k += 1) {
    const n = (k + 1) % 4;
    addTriangle(mesh, top, equator[k], equator[n], 0.08, ids);
    addTriangle(mesh, upperBottom, equator[k], equator[n], 0.08, ids);
    addTriangle(mesh, bottom, lower[k], lower[n], 0.08, ids);
    addTriangle(mesh, lowerTop, lower[k], lower[n], 0.08, ids);
  }
  mesh.linkNearest(ids, 4, 0.12);
  return mesh.finish([175, 165, 255]);
}

function makeCode(): Model {
  const mesh = new MeshBuilder();
  addStrokeTubes(
    mesh,
    [
      [
        [-0.42, 0.52],
        [-0.95, 0],
        [-0.42, -0.52],
      ],
      [
        [0.2, 0.66],
        [-0.2, -0.66],
      ],
      [
        [0.42, 0.52],
        [0.95, 0],
        [0.42, -0.52],
      ],
    ],
    0.055,
    0.07,
    0.04,
  );
  return mesh.finish([110, 200, 255]);
}

function makeCloud(): Model {
  const rng = seeded(71);
  const mesh = new MeshBuilder();
  const spheres: Array<[number, number, number, number]> = [
    [-0.52, -0.06, 0, 0.36],
    [-0.05, 0.16, 0, 0.5],
    [0.5, 0, 0.02, 0.38],
    [0.12, -0.08, 0.2, 0.32],
  ];
  const floor = -0.3;
  const ids: number[] = [];
  const inside = (x: number, y: number, z: number, skip: number) =>
    spheres.some(([cx, cy, cz, r], i) => i !== skip && (x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2 < (r * 0.985) ** 2);
  spheres.forEach(([cx, cy, cz, r], index) => {
    const count = Math.round(r * r * 3600);
    for (let n = 0; n < count; n += 1) {
      const u = rng() * 2 - 1;
      const theta = rng() * Math.PI * 2;
      const ring = Math.sqrt(1 - u * u);
      const x = cx + ring * Math.cos(theta) * r;
      const y = cy + u * r;
      const z = cz + ring * Math.sin(theta) * r;
      if (y < floor || inside(x, y, z, index)) continue;
      ids.push(mesh.add(x, y, z));
    }
  });
  for (let n = 0; n < 260; n += 1) {
    const x = rng() * 1.8 - 0.9;
    const z = rng() * 0.9 - 0.45;
    if (!spheres.some(([cx, cy, cz, r]) => (x - cx) ** 2 + (floor - cy) ** 2 + (z - cz) ** 2 < r * r)) continue;
    ids.push(mesh.add(x, floor, z));
  }
  mesh.linkNearest(ids, 4, 0.12);
  return mesh.finish([150, 205, 255]);
}

function makeDatabase(): Model {
  const rng = seeded(83);
  const mesh = new MeshBuilder();
  const ids: number[] = [];
  const radius = 0.62;
  const levels = [0.78, 0.26, -0.26, -0.78];
  for (const y of levels) {
    const ring: number[] = [];
    for (let k = 0; k < 72; k += 1) {
      const a = (k / 72) * Math.PI * 2;
      ring.push(mesh.add(Math.cos(a) * radius, y, Math.sin(a) * radius, k % 9 === 0 ? 2 : 1));
    }
    ring.forEach((id, k) => mesh.link(id, ring[(k + 1) % ring.length]));
  }
  for (let n = 0; n < 420; n += 1) {
    const a = rng() * Math.PI * 2;
    const y = -0.78 + rng() * 1.56;
    ids.push(mesh.add(Math.cos(a) * radius, y, Math.sin(a) * radius));
  }
  for (let n = 0; n < 150; n += 1) {
    const a = rng() * Math.PI * 2;
    const r = Math.sqrt(rng()) * radius * 0.96;
    ids.push(mesh.add(Math.cos(a) * r, 0.78, Math.sin(a) * r));
  }
  mesh.linkNearest(ids, 3, 0.16);
  return mesh.finish([90, 225, 200]);
}

function makeGear(): Model {
  const rng = seeded(97);
  const mesh = new MeshBuilder();
  const teeth = 10;
  const outline: Stroke2D = [];
  for (let i = 0; i < teeth; i += 1) {
    const a0 = (i / teeth) * Math.PI * 2;
    const w = (Math.PI * 2) / teeth;
    for (const [f, r] of [
      [0, 0.7],
      [0.22, 0.7],
      [0.32, 0.92],
      [0.68, 0.92],
      [0.78, 0.7],
    ] as Array<[number, number]>) {
      outline.push([Math.cos(a0 + f * w) * r, Math.sin(a0 + f * w) * r]);
    }
  }
  outline.push(outline[0]);
  const rim: Array<[number, number]> = [];
  for (let s = 0; s < outline.length - 1; s += 1) {
    const [x0, y0] = outline[s];
    const [x1, y1] = outline[s + 1];
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.04));
    for (let k = 0; k < n; k += 1) rim.push([x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n]);
  }
  const hole = Array.from({ length: 40 }, (_, k): [number, number] => {
    const a = (k / 40) * Math.PI * 2;
    return [Math.cos(a) * 0.26, Math.sin(a) * 0.26];
  });
  const face = (z: number, ring: Array<[number, number]>, weight: number) => {
    const out = ring.map(([x, y]) => mesh.add(x, y, z, weight));
    out.forEach((id, k) => mesh.link(id, out[(k + 1) % out.length]));
    return out;
  };
  const fill: number[] = [];
  for (const z of [-0.08, 0.08]) {
    for (let n = 0; n < 320; n += 1) {
      const a = rng() * Math.PI * 2;
      const r = Math.sqrt(0.09 + rng() * (0.4 - 0.09));
      fill.push(mesh.add(Math.cos(a) * r, Math.sin(a) * r, z));
    }
  }
  const front = face(0.08, rim, 1);
  const back = face(-0.08, rim, 1);
  const holeFront = face(0.08, hole, 2);
  const holeBack = face(-0.08, hole, 2);
  front.forEach((id, k) => k % 2 === 0 && mesh.link(id, back[k]));
  holeFront.forEach((id, k) => k % 2 === 0 && mesh.link(id, holeBack[k]));
  mesh.linkNearest([...fill, ...holeFront, ...holeBack], 3, 0.1);
  return mesh.finish([160, 190, 255]);
}

function makeBrowser(): Model {
  const mesh = new MeshBuilder();
  const rect = (x0: number, y0: number, x1: number, y1: number): Stroke2D => [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
    [x0, y0],
  ];
  const circle = (cx: number, cy: number, r: number): Stroke2D =>
    Array.from({ length: 9 }, (_, i) => [cx + Math.cos((i / 8) * Math.PI * 2) * r, cy + Math.sin((i / 8) * Math.PI * 2) * r]);
  addStrokeTubes(
    mesh,
    [
      rect(-1, -0.66, 1, 0.66),
      [
        [-1, 0.44],
        [1, 0.44],
      ],
      circle(-0.88, 0.55, 0.04),
      circle(-0.76, 0.55, 0.04),
      circle(-0.64, 0.55, 0.04),
      rect(-0.86, -0.1, -0.06, 0.3),
      [
        [0.08, 0.26],
        [0.86, 0.26],
      ],
      [
        [0.08, 0.12],
        [0.7, 0.12],
      ],
      [
        [0.08, -0.02],
        [0.8, -0.02],
      ],
      rect(-0.86, -0.52, -0.3, -0.24),
      rect(-0.2, -0.52, 0.36, -0.24),
      rect(0.46, -0.52, 0.86, -0.24),
    ],
    0.018,
    0.05,
    0.035,
  );
  return mesh.finish([130, 190, 255]);
}

const MODEL_BUILDERS = [
  makeBrain,
  makeChain,
  makeGlobe,
  makeNeural,
  makeChip,
  makeBlocks,
  makeEthereum,
  makeCode,
  makeCloud,
  makeDatabase,
  makeGear,
  makeBrowser,
];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function placeBody(body: Body, count: number, width: number, height: number) {
  const side = body.slot % 2 === 0 ? -1 : 1;
  const rows = count <= 2 ? 2 : Math.ceil(count / 2);
  const row = count <= 2 ? body.slot : Math.floor(body.slot / 2);
  const contentHalf = Math.min(560, width / 2 - 24);
  const gutter = width / 2 - contentHalf;
  const band = height / rows;

  if (gutter > 300) {
    body.radius = Math.min(gutter * 0.4, band * 0.4, 190);
    body.cx = width / 2 + side * (contentHalf + gutter / 2) + rand(-gutter * 0.05, gutter * 0.05);
  } else {
    body.radius = Math.min(Math.max(width * 0.2, 110), 190);
    body.cx = width / 2 + side * (width / 2 - body.radius * 0.45);
  }
  body.cy = band * (row + 0.5) + rand(-band * 0.1, band * 0.1);
}

function pickKind(bodies: Body[], self: Body, kinds: number) {
  const taken = new Set(bodies.filter((b) => b !== self && b.age > 0).map((b) => b.kind));
  const free = Array.from({ length: kinds }, (_, i) => i).filter((k) => !taken.has(k));
  const pool = free.length ? free : Array.from({ length: kinds }, (_, i) => i);
  return pool[Math.floor(Math.random() * pool.length)];
}

function resetBody(body: Body) {
  body.angle = rand(0, Math.PI * 2);
  body.speed = rand(0.1, 0.18) * (Math.random() < 0.5 ? -1 : 1);
  body.tilt = rand(-0.45, 0.45);
  body.roll = rand(-0.35, 0.35);
  body.life = rand(20, 28);
  body.fadeIn = rand(4, 5.5);
  body.fadeOut = rand(4, 5.5);
}

function makeBodies(width: number, height: number, kinds: number): Body[] {
  const count = width < 800 ? 2 : 4;
  const order = Array.from({ length: kinds }, (_, i) => i).sort(() => Math.random() - 0.5);
  return Array.from({ length: count }, (_, slot) => {
    const body: Body = {
      slot,
      kind: order[slot % kinds],
      cx: 0,
      cy: 0,
      radius: 0,
      angle: 0,
      speed: 0,
      tilt: 0,
      roll: 0,
      age: 0,
      life: 0,
      fadeIn: 0,
      fadeOut: 0,
    };
    resetBody(body);
    body.age = slot < Math.min(3, kinds) ? rand(body.fadeIn, body.life * 0.6) : -rand(3, 6);
    placeBody(body, count, width, height);
    return body;
  });
}

function fieldSpot(viewW: number, viewH: number, z: number) {
  const persp = 560 / z;
  return {
    x: rand(-viewW * 0.48, viewW * 0.48) / persp,
    y: rand(-viewH * 0.44, viewH * 0.44) / persp,
  };
}

function makeDust(viewW: number, viewH: number): Dust[] {
  const count = viewW < 760 ? 28 : 48;
  return Array.from({ length: count }, () => {
    const z = rand(300, 860);
    const spot = fieldSpot(viewW, viewH, z);
    return { x: spot.x, y: spot.y, z, vx: rand(-6, 6), vy: rand(-5, 5), vz: rand(-14, -5) };
  });
}

function wrap(value: number, limit: number) {
  if (value > limit) return -limit;
  if (value < -limit) return limit;
  return value;
}

export function TechParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const models: Array<Model | undefined> = new Array(MODEL_BUILDERS.length);
    const getModel = (kind: number) => (models[kind] ??= MODEL_BUILDERS[kind]());
    const sx = new Float32Array(4096);
    const sy = new Float32Array(4096);
    const sz = new Float32Array(4096);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let bodies: Body[] = [];
    let dust: Dust[] = [];
    let frame = 0;
    let last = performance.now();
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      bodies = makeBodies(width, height, models.length);
      if (reduced) bodies.forEach((body) => (body.age = body.slot < 3 ? body.life / 2 : -1));
      dust = makeDust(width, height);
    };

    const onPointer = (event: PointerEvent) => {
      pointer.tx = (event.clientX / window.innerWidth - 0.5) * 36;
      pointer.ty = (event.clientY / window.innerHeight - 0.5) * 24;
    };

    const drawBody = (body: Body, presence: number) => {
      const model = getModel(body.kind);
      const { pos, weight, edges, color } = model;
      const count = weight.length;
      const cy0 = Math.cos(body.angle);
      const sy0 = Math.sin(body.angle);
      const ct = Math.cos(body.tilt);
      const st = Math.sin(body.tilt);
      const cr = Math.cos(body.roll);
      const sr = Math.sin(body.roll);
      const cx = body.cx + pointer.x * 0.6;
      const cyScreen = body.cy + pointer.y * 0.6;
      const r = body.radius * model.scale;

      for (let i = 0; i < count; i += 1) {
        const x = pos[i * 3];
        const y = pos[i * 3 + 1];
        const z = pos[i * 3 + 2];
        const x1 = x * cy0 + z * sy0;
        const z1 = -x * sy0 + z * cy0;
        const y2 = y * ct - z1 * st;
        const z2 = y * st + z1 * ct;
        const x3 = x1 * cr - y2 * sr;
        const y3 = x1 * sr + y2 * cr;
        const persp = 3.2 / (3.2 + z2);
        sx[i] = cx + x3 * r * persp;
        sy[i] = cyScreen - y3 * r * persp;
        sz[i] = z2;
      }

      const [cr0, cg0, cb0] = color;
      const layers: Array<[number, number, number]> = [
        [0.25, 2, 0.3],
        [-0.3, 0.25, 0.62],
        [-2, -0.3, 1],
      ];

      context.lineWidth = 0.7;
      for (const [lo, hi, depth] of layers) {
        context.strokeStyle = `rgba(${cr0}, ${cg0}, ${cb0}, ${0.26 * depth * presence})`;
        context.beginPath();
        for (let e = 0; e < edges.length; e += 2) {
          const a = edges[e];
          const b = edges[e + 1];
          const mid = (sz[a] + sz[b]) / 2;
          if (mid < lo || mid >= hi) continue;
          context.moveTo(sx[a], sy[a]);
          context.lineTo(sx[b], sy[b]);
        }
        context.stroke();
      }

      const cell = Math.max(1.4, r * 0.018);
      for (const [lo, hi, depth] of layers) {
        context.fillStyle = `rgba(${Math.min(255, cr0 + 70)}, ${Math.min(255, cg0 + 40)}, ${cb0}, ${0.82 * depth * presence})`;
        for (let i = 0; i < count; i += 1) {
          if (sz[i] < lo || sz[i] >= hi) continue;
          const w = weight[i];
          const size = w === 0 ? cell : w === 2 ? 2.4 : 1.3;
          context.fillRect(sx[i] - size / 2, sy[i] - size / 2, size, size);
        }
      }
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      context.clearRect(0, 0, width, height);
      const focal = 560;
      const originX = width / 2 + pointer.x;
      const originY = height / 2 + pointer.y;

      if (!reduced) {
        for (const item of dust) {
          item.x = wrap(item.x + item.vx * dt, 1100);
          item.y = wrap(item.y + item.vy * dt, 700);
          item.z += item.vz * dt;
          if (item.z < 280) {
            item.z = rand(700, 820);
            const spot = fieldSpot(width, height, item.z);
            item.x = spot.x;
            item.y = spot.y;
          }
        }
      }

      const dustProjected = dust
        .map((item) => {
          const scale = focal / item.z;
          return { x: originX + item.x * scale, y: originY - item.y * scale, z: item.z, scale };
        })
        .sort((a, b) => b.z - a.z);

      context.strokeStyle = "rgba(168, 190, 255, 0.12)";
      context.lineWidth = 1;
      context.beginPath();
      for (let i = 0; i < dustProjected.length; i += 1) {
        for (let j = i + 1; j < dustProjected.length; j += 1) {
          const a = dustProjected[i];
          const b = dustProjected[j];
          if (Math.abs(a.z - b.z) > 90) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (dx * dx + dy * dy > 120 * 120) continue;
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
        }
      }
      context.stroke();

      for (const item of dustProjected) {
        context.fillStyle = `rgba(214, 226, 255, ${Math.max(0.14, 0.6 - item.z / 1400)})`;
        context.beginPath();
        context.arc(item.x, item.y, Math.max(1, 2.2 * item.scale), 0, Math.PI * 2);
        context.fill();
      }

      context.globalCompositeOperation = "lighter";
      for (const body of bodies) {
        if (!reduced) {
          const hidden = body.age <= 0;
          body.age += dt;
          body.angle += body.speed * dt;
          if (hidden && body.age > 0) body.kind = pickKind(bodies, body, models.length);
          if (body.age >= body.life) {
            resetBody(body);
            body.age = -rand(4, 8);
            placeBody(body, bodies.length, width, height);
          }
        }
        if (body.age <= 0) continue;
        const presence = smooth(body.age / body.fadeIn) * smooth((body.life - body.age) / body.fadeOut);
        if (presence > 0.01) drawBody(body, presence);
      }
      context.globalCompositeOperation = "source-over";

      if (!reduced) frame = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer);
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div className="tech-field" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="tech-field__veil" />
    </div>
  );
}
