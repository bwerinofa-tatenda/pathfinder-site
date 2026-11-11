// The Pathfinder terrain: a surveyed landscape drawn as contour lines, with a route found across it.
// One engine draws every piece of brand art on the site. The live hero mounts it animated; the
// studio (studio/README.md) mounts it with `still` set and photographs the canvas for the plates,
// the poster and the social card.
//
// The landscape is a seeded height field. A route is a least-cost path over that field (it prefers
// low ground and gentle slopes, the way a road does), drawn in the logo gradient from its start to
// its destination.
import { createNoise2D } from 'simplex-noise';

export type Theme = 'ink' | 'mist';

type Vec3 = [number, number, number];

/** A point on the map, in map coordinates: u runs left to right, v runs far to near, both 0 to 1. */
export interface Stop {
  u: number;
  v: number;
  label?: string;
}

export interface Route {
  from: Stop;
  to: Stop;
}

export interface TerrainConfig {
  seed?: number;
  theme?: Theme;
  routes?: Route[];
  /** Camera position and look-at point in world units. The map spans x -1.5..1.5 and z -1..1. */
  eye?: Vec3;
  target?: Vec3;
  /** Vertical field of view in degrees. */
  fov?: number;
  /** Camera used instead while the canvas is narrower than 720 CSS pixels. */
  narrow?: { eye: Vec3; target: Vec3; fov?: number };
  /** Height of the tallest ground in world units. */
  relief?: number;
  /** Number of contour levels between the lowest and highest ground. */
  levels?: number;
  /** Contour line width, as a multiple of the default. A plate that will be scaled down wants more. */
  lineWidth?: number;
  /** Where the high ground sits: a multiplier on height, given map coordinates. */
  shape?: (u: number, v: number) => number;
  /** Render one finished frame (every route drawn in full) and never animate. */
  still?: boolean;
  /** How many routes a still draws in full. Defaults to all of them. */
  stillRoutes?: number;
  /** Draw the rest of a still's routes faintly, as routes considered and not taken. */
  stillGhosts?: boolean;
  /** Element that receives the waypoint labels. Leave out for art without labels. */
  labels?: HTMLElement | null;
}

export interface TerrainHandle {
  destroy(): void;
}

const ASPECT = 1.5;
const GW = 384;
const GH = 256;
const MESH_W = 264;
const MESH_H = 176;
const PATH_W = 132;
const PATH_H = 88;
const ROUTE_POINTS = 220;

// Colours are 0..1 sRGB. The CSS equivalents are the tokens in src/styles/global.css:
// ink bg = --ink (#0a1c2e), mist bg = --mist (#edf1f5), route = --signal-soft to --signal.
const THEMES = {
  ink: {
    bg: [0.039, 0.11, 0.18],
    low: [0.047, 0.125, 0.204],
    high: [0.118, 0.275, 0.408],
    line: [0.74, 0.84, 0.93],
    routeFrom: [1.0, 0.74, 0.36],
    routeTo: [1.0, 0.36, 0.12],
    minor: 0.2,
    major: 0.5,
    shade: 0.9,
    glow: 1,
    core: 1.7,
    ghost: 0.2,
  },
  mist: {
    bg: [0.929, 0.945, 0.961],
    low: [0.855, 0.89, 0.93],
    high: [1.0, 1.0, 1.0],
    line: [0.039, 0.11, 0.18],
    routeFrom: [0.98, 0.58, 0.14],
    routeTo: [0.91, 0.3, 0.05],
    minor: 0.3,
    major: 0.62,
    shade: 0.26,
    glow: 0,
    core: 2.3,
    ghost: 0.28,
  },
} as const;

// ---------- Height field ----------

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildHeights(seed: number, shape: (u: number, v: number) => number) {
  const rnd = mulberry32(seed);
  const base = createNoise2D(rnd);
  const warp = createNoise2D(rnd);
  const ridge = createNoise2D(rnd);
  const h = new Float32Array(GW * GH);
  let lo = Infinity;
  let hi = -Infinity;
  for (let j = 0; j < GH; j++) {
    for (let i = 0; i < GW; i++) {
      const u = i / (GW - 1);
      const v = j / (GH - 1);
      // Isotropic coordinates, so hills are as wide as they are deep.
      const x = u * ASPECT * 2;
      const y = v * 2;
      const wx = warp(x * 0.7, y * 0.7) * 0.3;
      const wy = warp(x * 0.7 + 31.7, y * 0.7 - 12.3) * 0.3;
      let sum = 0;
      let amp = 1;
      let freq = 0.95;
      let norm = 0;
      for (let o = 0; o < 4; o++) {
        sum += amp * base((x + wx) * freq + o * 17.1, (y + wy) * freq - o * 9.3);
        norm += amp;
        amp *= 0.42;
        freq *= 2.05;
      }
      const r = 1 - Math.abs(ridge(x * 0.6 + wx, y * 0.6 + wy));
      const value = (sum / norm) * 0.6 + r * r * 0.6;
      h[j * GW + i] = value;
      if (value < lo) lo = value;
      if (value > hi) hi = value;
    }
  }
  for (let j = 0; j < GH; j++) {
    for (let i = 0; i < GW; i++) {
      const k = j * GW + i;
      h[k] = ((h[k] - lo) / (hi - lo)) * shape(i / (GW - 1), j / (GH - 1));
    }
  }
  return h;
}

function sampleHeight(h: Float32Array, u: number, v: number) {
  const x = Math.min(GW - 1.001, Math.max(0, u * (GW - 1)));
  const y = Math.min(GH - 1.001, Math.max(0, v * (GH - 1)));
  const i = Math.floor(x);
  const j = Math.floor(y);
  const fx = x - i;
  const fy = y - j;
  const a = h[j * GW + i];
  const b = h[j * GW + i + 1];
  const c = h[(j + 1) * GW + i];
  const d = h[(j + 1) * GW + i + 1];
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

// ---------- Route finding ----------

// A* over a coarse grid of the height field. Climbing costs more than walking and high ground
// costs more than low ground, so the route keeps to the valleys.
function findPath(h: Float32Array, from: Stop, to: Stop): [number, number][] {
  const W = PATH_W;
  const H = PATH_H;
  const node = (s: Stop) => Math.round(s.v * (H - 1)) * W + Math.round(s.u * (W - 1));
  const start = node(from);
  const goal = node(to);
  const height = new Float32Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) height[j * W + i] = sampleHeight(h, i / (W - 1), j / (H - 1));

  const g = new Float32Array(W * H).fill(Infinity);
  const came = new Int32Array(W * H).fill(-1);
  const closed = new Uint8Array(W * H);
  const heap: number[] = [];
  const f = new Float32Array(W * H).fill(Infinity);
  const push = (n: number) => {
    heap.push(n);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (f[heap[p]] <= f[heap[i]]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = i * 2 + 1;
        const r = l + 1;
        let m = i;
        if (l < heap.length && f[heap[l]] < f[heap[m]]) m = l;
        if (r < heap.length && f[heap[r]] < f[heap[m]]) m = r;
        if (m === i) break;
        [heap[m], heap[i]] = [heap[i], heap[m]];
        i = m;
      }
    }
    return top;
  };
  const cell = (2 * ASPECT) / (W - 1);
  const gx = goal % W;
  const gy = (goal / W) | 0;
  const estimate = (n: number) => Math.hypot((n % W) - gx, ((n / W) | 0) - gy) * cell * 0.25;

  g[start] = 0;
  f[start] = estimate(start);
  push(start);
  while (heap.length) {
    const cur = pop();
    if (cur === goal) break;
    if (closed[cur]) continue;
    closed[cur] = 1;
    const cx = cur % W;
    const cy = (cur / W) | 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const n = ny * W + nx;
        if (closed[n]) continue;
        const dist = Math.hypot(dx, dy) * cell;
        const rise = (height[n] - height[cur]) / dist;
        const ground = (height[n] + height[cur]) * 0.5;
        const cost = dist * (0.25 + 9 * ground * ground + 1.4 * rise * rise);
        if (g[cur] + cost < g[n]) {
          g[n] = g[cur] + cost;
          f[n] = g[n] + estimate(n);
          came[n] = cur;
          push(n);
        }
      }
    }
  }
  const out: [number, number][] = [];
  for (let n = goal; n !== -1; n = came[n]) out.push([(n % W) / (W - 1), ((n / W) | 0) / (H - 1)]);
  return out.reverse();
}

// Corner-cutting turns the grid path into a line a surveyor might have drawn, then the line is
// re-sampled at even spacing so it draws at a steady speed.
function smoothPath(points: [number, number][]): [number, number][] {
  let p = points.filter((_, i) => i % 3 === 0 || i === points.length - 1);
  for (let k = 0; k < 4; k++) {
    const q: [number, number][] = [p[0]];
    for (let i = 0; i < p.length - 1; i++) {
      const [ax, ay] = p[i];
      const [bx, by] = p[i + 1];
      q.push([ax * 0.75 + bx * 0.25, ay * 0.75 + by * 0.25], [ax * 0.25 + bx * 0.75, ay * 0.25 + by * 0.75]);
    }
    q.push(p[p.length - 1]);
    p = q;
  }
  const lengths = [0];
  for (let i = 1; i < p.length; i++) lengths.push(lengths[i - 1] + Math.hypot((p[i][0] - p[i - 1][0]) * ASPECT, p[i][1] - p[i - 1][1]));
  const total = lengths[lengths.length - 1];
  const out: [number, number][] = [];
  let seg = 1;
  for (let i = 0; i < ROUTE_POINTS; i++) {
    const want = (i / (ROUTE_POINTS - 1)) * total;
    while (seg < p.length - 1 && lengths[seg] < want) seg++;
    const span = lengths[seg] - lengths[seg - 1] || 1;
    const t = (want - lengths[seg - 1]) / span;
    out.push([p[seg - 1][0] + (p[seg][0] - p[seg - 1][0]) * t, p[seg - 1][1] + (p[seg][1] - p[seg - 1][1]) * t]);
  }
  return out;
}

// ---------- Matrices ----------

function perspective(fovDeg: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan((fovDeg * Math.PI) / 360);
  const m = new Float32Array(16);
  m[0] = f / aspect;
  m[5] = f;
  m[10] = (far + near) / (near - far);
  m[11] = -1;
  m[14] = (2 * far * near) / (near - far);
  return m;
}

function lookAt(eye: Vec3, target: Vec3) {
  const z = norm([eye[0] - target[0], eye[1] - target[1], eye[2] - target[2]]);
  const x = norm(cross([0, 1, 0], z));
  const y = cross(z, x);
  const m = new Float32Array(16);
  m.set([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]);
  return m;
}

function multiply(a: Float32Array, b: Float32Array) {
  const m = new Float32Array(16);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++) m[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return m;
}

const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: Vec3): Vec3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

// ---------- Shaders ----------

const TERRAIN_VERT = `#version 300 es
in vec2 aUv;
uniform sampler2D uHeight;
uniform mat4 uVP;
uniform float uRelief;
out vec2 vUv;
out float vDepth;
void main() {
  float h = textureLod(uHeight, aUv, 0.0).r;
  vec3 p = vec3((aUv.x * 2.0 - 1.0) * ${ASPECT.toFixed(1)}, h * uRelief, aUv.y * 2.0 - 1.0);
  vUv = aUv;
  gl_Position = uVP * vec4(p, 1.0);
  vDepth = gl_Position.w;
}`;

const TERRAIN_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
in float vDepth;
uniform sampler2D uHeight;
uniform vec3 uBg, uLow, uHigh, uLine;
uniform float uLevels, uMinor, uMajor, uShade, uRelief, uFogNear, uFogFar, uLineW;
out vec4 outColor;

const vec2 SIZE = vec2(${GW}.0, ${GH}.0);

vec4 cubic(float v) {
  vec4 n = vec4(1.0, 2.0, 3.0, 4.0) - v;
  vec4 s = n * n * n;
  float x = s.x;
  float y = s.y - 4.0 * s.x;
  float z = s.z - 4.0 * s.y + 6.0 * s.x;
  return vec4(x, y, z, 6.0 - x - y - z) / 6.0;
}

// Bicubic height, so contour lines curve between samples.
float heightAt(vec2 uv) {
  uv = uv * SIZE - 0.5;
  vec2 f = fract(uv);
  uv -= f;
  vec4 xc = cubic(f.x);
  vec4 yc = cubic(f.y);
  vec4 c = uv.xxyy + vec2(-0.5, 1.5).xyxy;
  vec4 s = vec4(xc.xz + xc.yw, yc.xz + yc.yw);
  vec4 o = (c + vec4(xc.yw, yc.yw) / s) / SIZE.xxyy;
  float a = texture(uHeight, o.xz).r;
  float b = texture(uHeight, o.yz).r;
  float d = texture(uHeight, o.xw).r;
  float e = texture(uHeight, o.yw).r;
  float sx = s.x / (s.x + s.y);
  float sy = s.z / (s.z + s.w);
  return mix(mix(e, d, sx), mix(b, a, sx), sy);
}

float contour(float f, float width) {
  float d = abs(fract(f - 0.5) - 0.5) / max(fwidth(f), 1e-5);
  return 1.0 - smoothstep(width - 0.5, width + 0.5, d);
}

void main() {
  float h = heightAt(vUv);
  vec2 e = 1.5 / SIZE;
  float hx = heightAt(vUv + vec2(e.x, 0.0)) - heightAt(vUv - vec2(e.x, 0.0));
  float hz = heightAt(vUv + vec2(0.0, e.y)) - heightAt(vUv - vec2(0.0, e.y));
  vec3 n = normalize(vec3(-hx * uRelief / (e.x * ${(4 * ASPECT).toFixed(1)}), 1.0, -hz * uRelief / (e.y * 4.0)));
  float lit = dot(n, normalize(vec3(-0.55, 0.62, -0.5)));

  vec3 col = mix(uLow, uHigh, smoothstep(0.0, 1.0, h));
  col *= 1.0 + uShade * (lit - 0.62);

  float f = h * uLevels;
  // Lines thin out where the ground is too steep or too far away to draw them cleanly.
  float crowd = 1.0 - smoothstep(0.28, 0.75, fwidth(f));
  float line = max(contour(f, 0.55 * uLineW) * uMinor, contour(f / 5.0, 0.95 * uLineW) * uMajor) * crowd;
  col = mix(col, uLine, line);

  vec2 edge = smoothstep(vec2(0.0), vec2(0.1, 0.14), vUv) * smoothstep(vec2(0.0), vec2(0.1, 0.05), 1.0 - vUv);
  float fog = 1.0 - smoothstep(uFogNear, uFogFar, vDepth);
  outColor = vec4(mix(uBg, col, edge.x * edge.y * fog), 1.0);
}`;

const ROUTE_VERT = `#version 300 es
in vec3 aPos, aPrev, aNext;
in float aSide, aT;
uniform mat4 uVP;
uniform vec2 uHalfRes;
uniform float uWidth;
out float vT, vSide;
void main() {
  vec4 c = uVP * vec4(aPos, 1.0);
  vec4 p = uVP * vec4(aPrev, 1.0);
  vec4 n = uVP * vec4(aNext, 1.0);
  vec2 dir = normalize((n.xy / n.w - p.xy / p.w) * uHalfRes + 1e-6);
  c.xy += vec2(-dir.y, dir.x) * aSide * uWidth / uHalfRes * c.w;
  c.z -= 0.0015 * c.w;
  gl_Position = c;
  vT = aT;
  vSide = aSide;
}`;

const ROUTE_FRAG = `#version 300 es
precision highp float;
in float vT, vSide;
uniform float uProgress, uAlpha, uSoft, uHead;
uniform vec3 uFrom, uTo;
out vec4 outColor;

void main() {
  if (vT > uProgress) discard;
  float across = abs(vSide);
  float a = mix(smoothstep(1.0, 0.55, across), exp(-across * across * 5.0) * 0.4, uSoft);
  float head = smoothstep(uProgress - 0.05, uProgress, vT) * uHead;
  // The signal colour warms from the start of the route to its destination.
  vec3 col = mix(mix(uFrom, uTo, vT), vec3(1.0), head * 0.55);
  outColor = vec4(col, a * uAlpha * (1.0 + head * uSoft * 2.0));
}`;

function program(gl: WebGL2RenderingContext, vert: string, frag: string) {
  const make = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
    return s;
  };
  const p = gl.createProgram()!;
  gl.attachShader(p, make(gl.VERTEX_SHADER, vert));
  gl.attachShader(p, make(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
  return p;
}

// ---------- Mount ----------

const DRAW = 2.6;
const HOLD = 3.4;
const FADE = 1.1;
const CYCLE = DRAW + HOLD + FADE;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Draws the terrain into `canvas` and keeps it sized to the canvas's CSS box. Returns null when
 * WebGL 2 is not available, so the caller can leave its fallback image in place.
 */
export function mountTerrain(canvas: HTMLCanvasElement, config: TerrainConfig = {}): TerrainHandle | null {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const theme = THEMES[config.theme ?? 'ink'];
  const relief = config.relief ?? 0.3;
  const levels = config.levels ?? 24;
  const wide = { eye: config.eye ?? ([0, 2.1, 2.5] as Vec3), target: config.target ?? ([0, 0, 0] as Vec3), fov: config.fov ?? 30 };
  const narrow = config.narrow ? { fov: wide.fov, ...config.narrow } : wide;
  const routes = config.routes ?? [];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const still = config.still || reduced;

  const heights = buildHeights(config.seed ?? 7, config.shape ?? (() => 1));

  let terrain: WebGLProgram;
  let ribbon: WebGLProgram;
  try {
    terrain = program(gl, TERRAIN_VERT, TERRAIN_FRAG);
    ribbon = program(gl, ROUTE_VERT, ROUTE_FRAG);
  } catch {
    return null;
  }

  // Height texture.
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, GW, GH, 0, gl.RED, gl.FLOAT, heights);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  // Terrain mesh: a flat sheet of map coordinates, lifted in the vertex shader.
  const uv = new Float32Array((MESH_W + 1) * (MESH_H + 1) * 2);
  for (let j = 0, k = 0; j <= MESH_H; j++) for (let i = 0; i <= MESH_W; i++) (uv[k++] = i / MESH_W), (uv[k++] = j / MESH_H);
  const index = new Uint32Array(MESH_W * MESH_H * 6);
  for (let j = 0, k = 0; j < MESH_H; j++) {
    for (let i = 0; i < MESH_W; i++) {
      const a = j * (MESH_W + 1) + i;
      const b = a + MESH_W + 1;
      index.set([a, b, a + 1, a + 1, b, b + 1], k);
      k += 6;
    }
  }
  const meshVao = gl.createVertexArray();
  gl.bindVertexArray(meshVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
  const aUv = gl.getAttribLocation(terrain, 'aUv');
  gl.enableVertexAttribArray(aUv);
  gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);

  // One ribbon per route: two vertices per point, widened in screen space by the vertex shader.
  const world = (u: number, v: number, lift = 0.012): Vec3 => [(u * 2 - 1) * ASPECT, sampleHeight(heights, u, v) * relief + lift, v * 2 - 1];
  const ribbons = routes.map((route) => {
    const pts = smoothPath(findPath(heights, route.from, route.to)).map(([u, v]) => world(u, v));
    const data = new Float32Array(pts.length * 2 * 11);
    pts.forEach((p, i) => {
      const prev = pts[Math.max(0, i - 1)];
      const next = pts[Math.min(pts.length - 1, i + 1)];
      for (let s = 0; s < 2; s++) data.set([...p, ...prev, ...next, s ? 1 : -1, i / (pts.length - 1)], (i * 2 + s) * 11);
    });
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const attr = (name: string, size: number, offset: number) => {
      const loc = gl.getAttribLocation(ribbon, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 44, offset * 4);
    };
    attr('aPos', 3, 0);
    attr('aPrev', 3, 3);
    attr('aNext', 3, 6);
    attr('aSide', 1, 9);
    attr('aT', 1, 10);
    return { vao, count: pts.length * 2, start: pts[0], end: pts[pts.length - 1], route };
  });
  gl.bindVertexArray(null);

  // Waypoint labels live in the DOM so the type stays sharp.
  const stops = config.labels
    ? ribbons.map(({ route }) =>
        (['from', 'to'] as const).map((end) => {
          const el = document.createElement('span');
          el.className = `terrain-stop is-${end}`;
          el.innerHTML = '<i></i>';
          if (route[end].label) el.appendChild(Object.assign(document.createElement('b'), { textContent: route[end].label }));
          config.labels!.appendChild(el);
          return el;
        }),
      )
    : [];

  const tU = (name: string) => gl.getUniformLocation(terrain, name);
  const rU = (name: string) => gl.getUniformLocation(ribbon, name);
  gl.useProgram(terrain);
  gl.uniform3fv(tU('uBg'), theme.bg);
  gl.uniform3fv(tU('uLow'), theme.low);
  gl.uniform3fv(tU('uHigh'), theme.high);
  gl.uniform3fv(tU('uLine'), theme.line);
  gl.uniform1f(tU('uLevels'), levels);
  gl.uniform1f(tU('uMinor'), theme.minor);
  gl.uniform1f(tU('uMajor'), theme.major);
  gl.uniform1f(tU('uShade'), theme.shade);
  gl.uniform1f(tU('uRelief'), relief);
  gl.uniform1f(tU('uLineW'), config.lineWidth ?? 1);
  gl.clearColor(theme.bg[0], theme.bg[1], theme.bg[2], 1);
  gl.useProgram(ribbon);
  gl.uniform3fv(rU('uFrom'), theme.routeFrom);
  gl.uniform3fv(rU('uTo'), theme.routeTo);

  let width = 0;
  let height = 0;
  let cssW = 0;
  let cssH = 0;
  const resize = () => {
    cssW = canvas.clientWidth;
    cssH = canvas.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, cssW < 720 ? 1.5 : 2);
    width = Math.max(1, Math.round(cssW * dpr));
    height = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
  };

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };

  const place = (el: HTMLElement, p: Vec3, vp: Float32Array, opacity: number) => {
    const w = vp[3] * p[0] + vp[7] * p[1] + vp[11] * p[2] + vp[15];
    const x = ((vp[0] * p[0] + vp[4] * p[1] + vp[8] * p[2] + vp[12]) / w) * 0.5 + 0.5;
    const y = 0.5 - ((vp[1] * p[0] + vp[5] * p[1] + vp[9] * p[2] + vp[13]) / w) * 0.5;
    el.style.transform = `translate(${(x * cssW).toFixed(1)}px, ${(y * cssH).toFixed(1)}px)`;
    el.style.opacity = opacity.toFixed(3);
    // Near the right edge the label sits to the left of its marker, so it stays in the frame.
    el.classList.toggle('is-flip', x * cssW > cssW - 150);
  };

  const drawRibbon = (r: (typeof ribbons)[number], progress: number, alpha: number, head: number) => {
    gl.bindVertexArray(r.vao);
    gl.uniform1f(rU('uProgress'), progress);
    gl.uniform1f(rU('uHead'), head);
    const px = width / Math.max(cssW, 1);
    if (theme.glow) {
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.uniform1f(rU('uSoft'), 1);
      gl.uniform1f(rU('uWidth'), 11 * px);
      gl.uniform1f(rU('uAlpha'), alpha * theme.glow);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, r.count);
    }
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform1f(rU('uSoft'), 0);
    gl.uniform1f(rU('uWidth'), theme.core * px);
    gl.uniform1f(rU('uAlpha'), alpha);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, r.count);
  };

  const frame = (time: number) => {
    resize();
    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;
    // The camera sways a few degrees around the look-at point and leans toward the pointer.
    const yaw = still ? 0 : Math.sin(time * 0.11) * 0.045 + pointer.x * 0.035;
    const { eye: eye0, target, fov } = cssW < 720 ? narrow : wide;
    const dx = eye0[0] - target[0];
    const dz = eye0[2] - target[2];
    const eye: Vec3 = [
      target[0] + dx * Math.cos(yaw) - dz * Math.sin(yaw),
      eye0[1] - (still ? 0 : pointer.y * 0.05),
      target[2] + dx * Math.sin(yaw) + dz * Math.cos(yaw),
    ];
    const vp = multiply(perspective(fov, width / height, 0.1, 20), lookAt(eye, target));
    const eyeDist = Math.hypot(dx, eye0[1] - target[1], dz);

    gl.viewport(0, 0, width, height);
    // The depth mask must be on before the clear, or the last frame's depth survives it.
    gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.useProgram(terrain);
    gl.uniformMatrix4fv(tU('uVP'), false, vp);
    gl.uniform1f(tU('uFogNear'), eyeDist * 0.95);
    gl.uniform1f(tU('uFogFar'), eyeDist * 1.75);
    gl.bindVertexArray(meshVao);
    gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_INT, 0);

    gl.useProgram(ribbon);
    gl.uniformMatrix4fv(rU('uVP'), false, vp);
    gl.uniform2f(rU('uHalfRes'), width / 2, height / 2);
    gl.enable(gl.BLEND);
    gl.depthMask(false);

    const active = still ? -1 : Math.floor(time / CYCLE) % Math.max(ribbons.length, 1);
    const local = time % CYCLE;
    ribbons.forEach((r, i) => {
      let progress = 1;
      let alpha = theme.ghost;
      let head = 0;
      let from = 0;
      let to = 0;
      if (still) {
        const shown = i < (config.stillRoutes ?? ribbons.length);
        alpha = shown ? 1 : config.stillGhosts ? theme.ghost : 0;
        from = to = shown ? 1 : 0;
      } else if (i === active) {
        progress = easeInOut(Math.min(1, local / DRAW));
        const out = Math.max(0, (local - DRAW - HOLD) / FADE);
        alpha = 1 - out * (1 - theme.ghost);
        head = local < DRAW ? 1 : 0;
        from = Math.min(1, local / 0.5) * (1 - out);
        to = Math.min(1, Math.max(0, (local - DRAW * 0.92) / 0.5)) * (1 - out);
      } else if (time < CYCLE * ribbons.length && i > active) {
        // Not found yet on the first pass through the list.
        alpha = 0;
      }
      if (alpha > 0) drawRibbon(r, progress, alpha, head);
      if (stops[i]) {
        place(stops[i][0], r.start, vp, from);
        place(stops[i][1], r.end, vp, to);
      }
    });
    gl.bindVertexArray(null);
  };

  let raf = 0;
  let running = false;
  let visible = true;
  const t0 = performance.now();
  const loop = () => {
    frame((performance.now() - t0) / 1000);
    raf = requestAnimationFrame(loop);
  };
  const sync = () => {
    const want = !still && visible && !document.hidden;
    if (want && !running) raf = requestAnimationFrame(loop);
    if (!want && running) cancelAnimationFrame(raf);
    running = want;
  };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const resizer = new ResizeObserver(() => {
    if (still) frame(0);
  });
  observer.observe(canvas);
  resizer.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  if (!still) window.addEventListener('pointermove', onPointer, { passive: true });

  frame(0);
  canvas.dataset.ready = 'true';
  sync();

  return {
    destroy() {
      cancelAnimationFrame(raf);
      observer.disconnect();
      resizer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pointermove', onPointer);
      stops.flat().forEach((el) => el.remove());
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
