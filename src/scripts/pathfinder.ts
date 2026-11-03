// Hero map: an A* route from "Enquiry" to a finish point that follows the pointer,
// planned around labelled blockers. Static (no animation) under prefers-reduced-motion.

type Cell = { x: number; y: number };
type Block = { x: number; y: number; w: number; h: number; label: string };

const CELL = 24;
const COLORS = {
  dot: '#d6d6d6',
  blockFill: '#f5f5f5',
  blockLine: '#e1e1e1',
  blockText: '#6b6b6b',
  explored: 'rgba(109, 40, 217, 0.09)',
  route: '#6d28d9',
  routeUnder: 'rgba(109, 40, 217, 0.12)',
  ink: '#1f1f1f',
  orange: '#fa7e11',
};
const LABELS = [
  'Re-keying',
  'Email approvals',
  'Spreadsheet v7',
  'Missing data',
  'Manual follow-up',
  'Copy and paste',
  'Paper forms',
  'Waiting on sign-off',
  'Duplicate records',
];
const FONT = '500 11px "IBM Plex Mono", ui-monospace, monospace';
const LABEL_FONT = '500 12px "IBM Plex Mono", ui-monospace, monospace';

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

class Heap {
  private items: { k: number; f: number }[] = [];
  get size() { return this.items.length; }
  push(k: number, f: number) {
    const a = this.items;
    a.push({ k, f });
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p].f <= a[i].f) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop(): number {
    const a = this.items;
    const top = a[0];
    const last = a.pop()!;
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && a[l].f < a[m].f) m = l;
        if (r < a.length && a[r].f < a[m].f) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top.k;
  }
}

export function mountPathfinder(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const caption = root.querySelector<HTMLElement>('[data-caption]');
  const ctx = canvas.getContext('2d')!;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');

  let w = 0, h = 0, cols = 0, rows = 0, dpr = 1;
  let blocked = new Uint8Array(0);
  let reachable = new Uint8Array(0);
  let blocks: Block[] = [];
  let start: Cell = { x: 0, y: 0 };
  let goal: Cell = { x: 0, y: 0 };
  let route: Cell[] = [];
  let explored: number[] = [];
  let routeLen = 0;
  let plannedAt = 0;
  let base: HTMLCanvasElement | null = null;
  let pointerActive = false;
  let autoAt = 0;
  let autoIndex = 0;
  let visible = true;
  let raf = 0;

  const idx = (x: number, y: number) => y * cols + x;
  const centre = (c: Cell) => ({ x: (c.x + 0.5) * CELL, y: (c.y + 0.5) * CELL });

  function layout() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    cols = Math.max(8, Math.floor(w / CELL));
    rows = Math.max(8, Math.floor(h / CELL));
    blocked = new Uint8Array(cols * rows);
    blocks = [];
    start = { x: 1, y: Math.floor(rows / 2) };

    ctx.font = FONT;
    const rand = rng(cols * 7919 + rows * 104729);
    const target = Math.min(LABELS.length, Math.floor((cols * rows) / 70));
    for (const label of LABELS) {
      if (blocks.length >= target) break;
      const bw = Math.ceil((ctx.measureText(label.toUpperCase()).width + 26) / CELL);
      const bh = 2;
      for (let attempt = 0; attempt < 80; attempt++) {
        const x = 3 + Math.floor(rand() * Math.max(1, cols - bw - 4));
        const y = 1 + Math.floor(rand() * Math.max(1, rows - bh - 2));
        const clash = blocks.some(
          (b) => x < b.x + b.w + 2 && x + bw + 2 > b.x && y < b.y + b.h + 1 && y + bh + 1 > b.y,
        );
        const nearStart = Math.abs(y - start.y) < 3 && x < start.x + 4;
        if (clash || nearStart) continue;
        blocks.push({ x, y, w: bw, h: bh, label });
        for (let yy = y; yy < y + bh; yy++) for (let xx = x; xx < x + bw; xx++) blocked[idx(xx, yy)] = 1;
        break;
      }
    }

    // Flood fill from the start, so a finish point is always snapped to a reachable cell.
    reachable = new Uint8Array(cols * rows);
    const queue = [idx(start.x, start.y)];
    reachable[queue[0]] = 1;
    while (queue.length) {
      const k = queue.pop()!;
      const x = k % cols, y = (k / cols) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
        const nk = idx(nx, ny);
        if (blocked[nk] || reachable[nk]) continue;
        reachable[nk] = 1;
        queue.push(nk);
      }
    }

    paintBase();
    setGoal(autoGoals()[autoIndex % autoGoals().length], true);
  }

  function autoGoals(): Cell[] {
    return [
      { x: cols - 2, y: Math.floor(rows * 0.3) },
      { x: cols - 3, y: rows - 3 },
      { x: Math.floor(cols * 0.62), y: 1 },
      { x: cols - 2, y: Math.floor(rows * 0.66) },
    ];
  }

  function snap(c: Cell): Cell {
    const x0 = Math.min(cols - 1, Math.max(0, c.x));
    const y0 = Math.min(rows - 1, Math.max(0, c.y));
    if (reachable[idx(x0, y0)]) return { x: x0, y: y0 };
    for (let r = 1; r < Math.max(cols, rows); r++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
          const x = x0 + dx, y = y0 + dy;
          if (x >= 0 && y >= 0 && x < cols && y < rows && reachable[idx(x, y)]) return { x, y };
        }
      }
    }
    return start;
  }

  function plan() {
    const total = cols * rows;
    const g = new Float32Array(total).fill(Infinity);
    const from = new Int32Array(total).fill(-1);
    const dir = new Int8Array(total).fill(-1);
    const closed = new Uint8Array(total);
    const s = idx(start.x, start.y), t = idx(goal.x, goal.y);
    const heap = new Heap();
    const steps = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    g[s] = 0;
    heap.push(s, 0);
    explored = [];
    while (heap.size) {
      const k = heap.pop();
      if (closed[k]) continue;
      closed[k] = 1;
      explored.push(k);
      if (k === t) break;
      const x = k % cols, y = (k / cols) | 0;
      for (let d = 0; d < 4; d++) {
        const nx = x + steps[d][0], ny = y + steps[d][1];
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
        const nk = idx(nx, ny);
        if (blocked[nk] || closed[nk]) continue;
        // A small turn penalty keeps the route in long straight runs, like a drawn circuit.
        const cost = g[k] + 1 + (dir[k] !== -1 && dir[k] !== d ? 0.45 : 0);
        if (cost < g[nk]) {
          g[nk] = cost;
          from[nk] = k;
          dir[nk] = d;
          heap.push(nk, cost + Math.abs(nx - goal.x) + Math.abs(ny - goal.y));
        }
      }
    }
    const cells: Cell[] = [];
    for (let k = t; k !== -1; k = from[k]) cells.push({ x: k % cols, y: (k / cols) | 0 });
    cells.reverse();
    route = cells[0] && cells[0].x === start.x && cells[0].y === start.y ? cells : [start];
    routeLen = Math.max(0, route.length - 1) * CELL;
    plannedAt = performance.now();
    if (caption) {
      const n = blocks.length;
      caption.textContent = `Route found in ${route.length - 1} steps, around ${n} blockers.`;
    }
  }

  function setGoal(c: Cell, force = false) {
    const next = snap(c);
    if (!force && next.x === goal.x && next.y === goal.y) return;
    goal = next;
    plan();
    if (still.matches) draw(performance.now());
  }

  function paintBase() {
    base = document.createElement('canvas');
    base.width = w * dpr;
    base.height = h * dpr;
    const b = base.getContext('2d')!;
    b.scale(dpr, dpr);
    b.fillStyle = COLORS.dot;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (blocked[idx(x, y)]) continue;
        b.fillRect((x + 0.5) * CELL - 1, (y + 0.5) * CELL - 1, 2, 2);
      }
    }
    b.font = FONT;
    b.textBaseline = 'middle';
    for (const k of blocks) {
      const px = k.x * CELL + 3, py = k.y * CELL + 3;
      const bw = k.w * CELL - 6, bh = k.h * CELL - 6;
      b.fillStyle = COLORS.blockFill;
      b.strokeStyle = COLORS.blockLine;
      b.lineWidth = 1;
      b.beginPath();
      b.roundRect(px + 0.5, py + 0.5, bw - 1, bh - 1, 6);
      b.fill();
      b.stroke();
      b.fillStyle = COLORS.blockText;
      b.fillText(k.label.toUpperCase(), px + 12, py + bh / 2 + 0.5);
    }
  }

  // The route as corner points, so it can be stroked with rounded turns.
  function corners(): { x: number; y: number }[] {
    if (route.length < 2) return route.map(centre);
    const pts = [centre(route[0])];
    for (let i = 1; i < route.length - 1; i++) {
      const a = route[i - 1], b = route[i], c = route[i + 1];
      if (b.x - a.x !== c.x - b.x || b.y - a.y !== c.y - b.y) pts.push(centre(b));
    }
    pts.push(centre(route[route.length - 1]));
    return pts;
  }

  function pointAt(pts: { x: number; y: number }[], dist: number) {
    let left = dist;
    for (let i = 1; i < pts.length; i++) {
      const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      if (left <= seg) {
        const t = seg ? left / seg : 0;
        return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t };
      }
      left -= seg;
    }
    return pts[pts.length - 1];
  }

  function strokeRoute(pts: { x: number; y: number }[], upTo: number) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    let done = 0;
    for (let i = 1; i < pts.length; i++) {
      const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      if (done + seg >= upTo) {
        const p = pointAt(pts, upTo);
        ctx.lineTo(p.x, p.y);
        break;
      }
      ctx.lineTo(pts[i].x, pts[i].y);
      done += seg;
    }
    ctx.stroke();
  }

  function node(c: Cell, fill: string, label: string, ring = false) {
    const p = centre(c);
    ctx.fillStyle = fill;
    if (ring) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(250, 126, 17, 0.18)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
    } else {
      ctx.fillRect(p.x - 5, p.y - 5, 10, 10);
    }
    ctx.font = LABEL_FONT;
    ctx.textBaseline = 'middle';
    const text = label.toUpperCase();
    const tw = ctx.measureText(text).width;
    const right = p.x + 16 + tw < w - 6;
    const tx = right ? p.x + 16 : p.x - 16 - tw;
    const ty = Math.min(h - 12, Math.max(12, p.y - (c.y <= 1 ? -18 : 0)));
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fillRect(tx - 4, ty - 9, tw + 8, 18);
    ctx.fillStyle = COLORS.ink;
    ctx.fillText(text, tx, ty + 0.5);
  }

  function draw(now: number) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (base) ctx.drawImage(base, 0, 0, w, h);

    const t = now - plannedAt;
    const animate = !still.matches;
    const searchMs = 320, drawMs = 520;

    // Search frontier: cells A* looked at, revealed quickly, then faded once the route is drawn.
    if (animate && t < searchMs + drawMs + 600) {
      const shown = Math.min(explored.length, Math.ceil((explored.length * t) / searchMs));
      const fade = t > searchMs + drawMs ? 1 - (t - searchMs - drawMs) / 600 : 1;
      ctx.globalAlpha = Math.max(0, fade);
      ctx.fillStyle = COLORS.explored;
      for (let i = 0; i < shown; i++) {
        const k = explored[i];
        ctx.fillRect((k % cols) * CELL + 2, ((k / cols) | 0) * CELL + 2, CELL - 4, CELL - 4);
      }
      ctx.globalAlpha = 1;
    }

    const pts = corners();
    const progress = animate ? Math.min(1, Math.max(0, (t - searchMs * 0.6) / drawMs)) : 1;
    const eased = 1 - Math.pow(1 - progress, 3);
    if (pts.length > 1 && progress > 0) {
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.strokeStyle = COLORS.routeUnder;
      ctx.lineWidth = 9;
      strokeRoute(pts, routeLen * eased);
      ctx.strokeStyle = COLORS.route;
      ctx.lineWidth = 2.5;
      strokeRoute(pts, routeLen * eased);
    }

    // A packet that travels the finished route, start to finish, on a loop.
    if (animate && progress >= 1 && routeLen > 0) {
      const speed = 0.16; // px per ms
      const d = ((t - searchMs * 0.6 - drawMs) * speed) % (routeLen + 160);
      if (d <= routeLen) {
        const p = pointAt(pts, d);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.orange;
        ctx.fill();
      }
    }

    node(start, COLORS.ink, 'Enquiry');
    node(goal, COLORS.orange, 'Done', true);
  }

  function frame(now: number) {
    raf = 0;
    if (!visible) return;
    if (!pointerActive && now - autoAt > 3600) {
      autoAt = now;
      autoIndex++;
      setGoal(autoGoals()[autoIndex % autoGoals().length]);
    }
    draw(now);
    raf = requestAnimationFrame(frame);
  }

  function start_() {
    if (still.matches) {
      draw(performance.now());
      return;
    }
    if (!raf && visible) {
      autoAt = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    pointerActive = true;
    const r = canvas.getBoundingClientRect();
    setGoal({ x: Math.floor((e.clientX - r.left) / CELL), y: Math.floor((e.clientY - r.top) / CELL) });
  });
  canvas.addEventListener('pointerleave', () => {
    pointerActive = false;
    autoAt = performance.now();
  });
  canvas.addEventListener('pointerdown', (e) => {
    const r = canvas.getBoundingClientRect();
    setGoal({ x: Math.floor((e.clientX - r.left) / CELL), y: Math.floor((e.clientY - r.top) / CELL) });
    autoAt = performance.now() + 4000;
  });

  new ResizeObserver(() => {
    layout();
    start_();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && !document.hidden;
    start_();
  }).observe(canvas);
  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden;
    start_();
  });
  still.addEventListener('change', () => start_());
  document.fonts?.ready.then(() => {
    layout();
    start_();
  });
}
