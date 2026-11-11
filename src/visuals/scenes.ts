// The scenes the terrain engine draws: the live home hero, and the plates the studio photographs
// (studio/README.md). A plate is named after the page or subject it illustrates.
import type { Route, Stop, TerrainConfig } from './terrain';

type Vec3 = [number, number, number];

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// Home hero. The high ground sits to the right, so the left of the frame, where the headline is
// set, stays low and quiet. The camera looks right of centre so the map runs off the right edge.
// Each route is a piece of work finding its way to done.
export const heroScene: TerrainConfig = {
  seed: 7,
  theme: 'ink',
  eye: [0.42, 1.9, 2.3],
  target: [0.42, 0, 0.05],
  // On a phone the map sits above the copy, so the camera centres the high ground.
  narrow: { eye: [0.82, 2.15, 2.1], target: [0.82, 0, -0.02], fov: 36 },
  shape: (u) => 0.14 + 0.86 * smooth(0.22, 0.8, u),
  stillRoutes: 1,
  routes: [
    { from: { u: 0.66, v: 0.86, label: 'New enquiry' }, to: { u: 0.9, v: 0.3, label: 'Booked call' } },
    { from: { u: 0.64, v: 0.36, label: 'Supplier invoice' }, to: { u: 0.9, v: 0.74, label: 'Paid and reconciled' } },
    { from: { u: 0.72, v: 0.9, label: 'Signed offer' }, to: { u: 0.74, v: 0.22, label: 'Ready on day one' } },
    { from: { u: 0.63, v: 0.6, label: 'Customer question' }, to: { u: 0.93, v: 0.52, label: 'Answered' } },
  ],
};

// ---------- Plates ----------

export interface Plate extends TerrainConfig {
  /** Size of the photograph in CSS pixels. The studio shoots it at twice this. */
  size?: [number, number];
}

type View = 'oblique' | 'low' | 'plan';

// Three ways to look at a point on the map: from a hillside, from near the ground, and from
// straight above, as a map sheet. `zoom` above 1 steps the camera back.
function look(view: View, u: number, v: number, zoom = 1): Pick<TerrainConfig, 'eye' | 'target'> {
  const x = (u * 2 - 1) * 1.5;
  const z = v * 2 - 1;
  const d: Vec3 = { oblique: [0, 1.7, 1.9] as Vec3, low: [0, 0.82, 1.95] as Vec3, plan: [0, 2.35, 0.02] as Vec3 }[view];
  return { eye: [x, d[1] * zoom, z + d[2] * zoom], target: [x, 0.06, z] };
}

const s = (u: number, v: number): Stop => ({ u, v });
/** One journey through several stops. */
const legs = (...stops: Stop[]): Route[] => stops.slice(1).map((to, i) => ({ from: stops[i], to }));
/** Several starting points that arrive at one place. */
const into = (to: Stop, ...from: Stop[]): Route[] => from.map((f) => ({ from: f, to }));

const plate = (seed: number, theme: 'ink' | 'mist', view: View, routes: Route[], more: Partial<Plate> = {}): Plate => ({
  seed,
  theme,
  routes,
  lineWidth: 2,
  ...look(view, 0.5, 0.5),
  ...more,
});

export const plates: Record<string, Plate> = {
  // Services
  'ai-readiness-assessment': plate(
    11,
    'ink',
    'plan',
    [
      { from: s(0.36, 0.62), to: s(0.66, 0.34) },
      { from: s(0.36, 0.62), to: s(0.68, 0.66) },
      { from: s(0.36, 0.62), to: s(0.5, 0.26) },
      { from: s(0.36, 0.62), to: s(0.3, 0.3) },
    ],
    { stillRoutes: 1, stillGhosts: true },
  ),
  'ai-agents': plate(23, 'ink', 'oblique', legs(s(0.34, 0.68), s(0.64, 0.38)), { relief: 0.38, ...look('oblique', 0.5, 0.52, 0.86) }),
  'operational-automation': plate(31, 'mist', 'oblique', legs(s(0.3, 0.7), s(0.44, 0.5), s(0.58, 0.56), s(0.7, 0.34))),
  'system-data-integration': plate(
    42,
    'mist',
    'plan',
    into(s(0.5, 0.5), s(0.3, 0.3), s(0.72, 0.34), s(0.68, 0.7), s(0.32, 0.68)),
  ),
  'secure-ai-implementation': plate(57, 'ink', 'oblique', legs(s(0.34, 0.68), s(0.64, 0.36)), { levels: 34 }),
  'sales-marketing': plate(64, 'mist', 'oblique', into(s(0.62, 0.36), s(0.3, 0.42), s(0.36, 0.66), s(0.56, 0.74))),
  'revenue-operations': plate(78, 'ink', 'oblique', legs(s(0.26, 0.6), s(0.42, 0.5), s(0.6, 0.56), s(0.74, 0.42)), {
    ...look('oblique', 0.5, 0.5, 1.2),
  }),

  // Industries
  'cybersecurity-automation': plate(86, 'ink', 'plan', legs(s(0.34, 0.4), s(0.52, 0.58), s(0.68, 0.42)), { levels: 34 }),
  'financial-services': plate(93, 'mist', 'oblique', legs(s(0.34, 0.66), s(0.5, 0.48), s(0.66, 0.38))),
  'legal-services': plate(109, 'mist', 'oblique', legs(s(0.36, 0.66), s(0.5, 0.56), s(0.64, 0.42)), { ...look('oblique', 0.5, 0.52, 0.9) }),
  recruitment: plate(118, 'ink', 'oblique', into(s(0.64, 0.4), s(0.3, 0.44), s(0.4, 0.7), s(0.6, 0.72))),

  // Topics that have no service page of their own
  'finance-ops': plate(127, 'mist', 'plan', legs(s(0.3, 0.64), s(0.5, 0.44), s(0.7, 0.58))),
  guides: plate(133, 'ink', 'oblique', legs(s(0.3, 0.64), s(0.7, 0.4))),

  // Pages
  about: plate(7, 'ink', 'low', [], { size: [1600, 900], ...look('low', 0.6, 0.5, 1.2), relief: 0.34 }),
  cta: plate(149, 'ink', 'oblique', legs(s(0.52, 0.7), s(0.78, 0.36)), { size: [1600, 700], ...look('oblique', 0.56, 0.52, 0.8) }),
  'not-found': plate(151, 'mist', 'plan', [], { ...look('plan', 0.12, 0.5) }),
  poster: { ...heroScene, size: [1920, 1080], lineWidth: 1.5 },
};
