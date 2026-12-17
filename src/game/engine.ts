// A tiny top-down pixel game. All art is drawn in code with rectangles.
import { maps, otis, type GameMap, type Spot } from './data';

const T = 16, COLS = 20, ROWS = 13;
type Dir = 'up' | 'down' | 'left' | 'right';
const DIRS: Record<Dir, [number, number]> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

// ---------------- Sprites (pixel strings) ----------------
const PAL: Record<string, string> = {
  k: '#2b1d17', h: '#6b4228', y: '#d9b06a', Y: '#f0d295', s: '#f3c9a6', e: '#1a1010', l: '#f2a09a', m: '#c9566b',
  c: '#9b6a42', C: '#7a5032', b: '#e8cf9a', n: '#17171c', t: '#4b3f4a', B: '#1b1719', w: '#fff',
};
const HEAD_FRONT = [
  '.....kkkkkk.....',
  '....khhhhhhk....',
  '...khhhhhhhhk...',
  '..khhhhhhhhhhk..',
  '..khysssssssyhk.',
  '..kyseessseesyk.',
  '..kysesssssesyk.',
  '..kyslsssssslyk.',
  '..kyysssmsssyyk.',
  '..kyyykssskyyyk.',
];
const HEAD_BACK = [
  '.....kkkkkk.....',
  '....khhhhhhk....',
  '...khhhhhhhhk...',
  '..khhhhhhhhhhk..',
  '..khhhhhhhhhhk..',
  '..khhyhhhhyhhk..',
  '..khyyhhhhyyhk..',
  '..kyyyYyyYyyyk..',
  '..kyyyyyyyyyyk..',
  '..kyyyyyyyyyyk..',
];
const HEAD_SIDE = [
  '.....kkkkkk.....',
  '....khhhhhhk....',
  '...khhhhhhhhk...',
  '..khhhhhhhhhhk..',
  '..khhhhyssssk...',
  '..khhhyysseesk..',
  '..khhyyyssesk...',
  '..kyyyyysslsk...',
  '..kyyyyysmsk....',
  '..kyyyyyksk.....',
];
const BODY_FRONT = [
  '..kyyccCbCccyyk.',
  '..kyccccbccccyk.',
  '...kcccCbCccck..',
  '..kscccbcccccsk.',
  '..kscccbcccccsk.',
  '...kccCbCccck...',
  '...kcccccccck...',
];
const BODY_BACK = [
  '..kyyyyyyyyyyk..',
  '..kcyyyyyyyyck..',
  '...kccccccccck..',
  '..kscccccccccsk.',
  '..kscccccccccsk.',
  '...kccccccccck..',
  '...kcccccccck...',
];
const BODY_SIDE = [
  '..kyyyyccCck....',
  '...kyyccccbk....',
  '...kcccccCbk....',
  '...kcccscccbk...',
  '...kcccscccck...',
  '...kccccccck....',
  '...kcccccccck...',
];
const LEGS_STAND = [
  '....knnnnnnk....',
  '....kttkkttk....',
  '....kttkkttk....',
  '....kBBkkBBk....',
  '....kBBkkBBk....',
  '....kBBkkBBk....',
  '...kBBBkkBBBk...',
];
const LEGS_WALK = [
  '....knnnnnnk....',
  '...kttk..kttk...',
  '...kttk..kttk...',
  '...kBBk..kBBk...',
  '..kBBk....kBBk..',
  '..kBBk....kBBk..',
  '.kBBBk....kBBBk.',
];
const OTIS_PAL: Record<string, string> = { k: '#2a2220', t: '#c07a3e', d: '#3a2e2a', w: '#f5efe4', e: '#111', p: '#e98a9a' };
const OTIS_A = [
  '..........k.k...',
  '.........kdkdk..',
  '........kttttttk',
  '........kttekwwk',
  '.k......kttwwwkk',
  'kdk....kdttwwk..',
  '.kdkkkkddddwk...',
  '..kttttddttwk...',
  '..kttttttwwwk...',
  '..kwwkttkkwwk...',
  '..kwk.kwk.kwk...',
  '..kk..kk..kk....',
];
const OTIS_B = [
  '..........k.k...',
  '.........kdkdk..',
  '........kttttttk',
  '........kttekwwk',
  'k.......kttwwwkk',
  '.kdk...kdttwwk..',
  '..dkkkkddddwk...',
  '..kttttddttwk...',
  '..kttttttwwwk...',
  '..kwwkttkkwwk...',
  '.kwk..kwk..kwk..',
  '.kk...kk...kk...',
];

function drawSprite(ctx: CanvasRenderingContext2D, rows: string[], pal: Record<string, string>, x: number, y: number, flip = false) {
  rows.forEach((row, j) => {
    const r = row.padEnd(16, '.');
    for (let i = 0; i < 16; i++) {
      const ch = r[flip ? 15 - i : i];
      if (ch === '.' || !pal[ch]) continue;
      ctx.fillStyle = pal[ch];
      ctx.fillRect(x + i, y + j, 1, 1);
    }
  });
}

// ---------------- Themes ----------------
const THEMES = {
  pp: { grass: '#7cbf5a', grass2: '#64a647', path: '#d9b27a', path2: '#c49a63', pave: '#ead6aa', pave2: '#d9c08e', water: '#3f8fb5', water2: '#9ad7ee', flower: ['#f06292', '#ffd54f', '#fff'] },
  kz: { grass: '#6fae55', grass2: '#58963f', path: '#c7a27c', path2: '#ab8762', pave: '#d8d0c0', pave2: '#c2b8a6', water: '#4aa3c8', water2: '#c9eef8', flower: ['#f8bbd0', '#fff', '#ce93d8'] },
  bos: { grass: '#8ab563', grass2: '#739c4e', path: '#b5523b', path2: '#d9937a', pave: '#d6cdbd', pave2: '#bdb3a1', water: '#3a6d9c', water2: '#a9cdea', flower: ['#ff8a65', '#ffd54f', '#fff'] },
};
type Theme = (typeof THEMES)['pp'];
const hash = (x: number, y: number, n = 0) => { let h = (x * 374761393 + y * 668265263 + n * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };

function drawGround(ctx: CanvasRenderingContext2D, ch: string, tx: number, ty: number, th: Theme, time: number, mapTheme: string) {
  const x = tx * T, y = ty * T;
  const R = (a: number, b: number, w: number, h: number, c: string) => { ctx.fillStyle = c; ctx.fillRect(x + a, y + b, w, h); };
  if (ch === '^') {
    // sky + mountains are drawn once per frame in drawBackdrop
    return;
  }
  if (ch === 'w') {
    R(0, 0, T, T, th.water);
    const o = Math.floor(time / 400) % 4;
    for (let i = 0; i < 2; i++) { const yy = (i * 8 + 3 + (tx % 2) * 2) % 16; R(((tx * 5 + o * 2 + i * 7) % 12), yy, 4, 1, th.water2); }
    return;
  }
  if (ch === 'b') {
    R(0, 0, T, T, th.water);
    R(1, 0, 14, T, '#a0703f');
    for (let i = 0; i < 16; i += 4) R(1, i, 14, 1, '#7a512b');
    R(0, 0, 1, T, '#5c3b1e'); R(15, 0, 1, T, '#5c3b1e');
    return;
  }
  if (ch === 'p') {
    R(0, 0, T, T, th.path);
    for (let i = 0; i < 3; i++) R(Math.floor(hash(tx, ty, i) * 14), Math.floor(hash(ty, tx, i) * 14), 2, 1, th.path2);
    return;
  }
  if (ch === 'r') {
    R(0, 0, T, T, th.path);
    for (let row = 0; row < 4; row++) {
      R(0, row * 4 + 3, T, 1, th.path2);
      const off = row % 2 ? 4 : 0;
      for (let c = off; c < 16; c += 8) R(c, row * 4, 1, 3, th.path2);
    }
    return;
  }
  if (ch === 's') {
    R(0, 0, T, T, th.pave);
    R(0, 15, T, 1, th.pave2); R(15, 0, 1, T, th.pave2);
    if (mapTheme !== 'kz' && ty < ROWS - 1) R(0, 13, T, 2, th.pave2);
    return;
  }
  // grass, flowers, and the grass under trees
  R(0, 0, T, T, th.grass);
  for (let i = 0; i < 4; i++) R(Math.floor(hash(tx, ty, i) * 15), Math.floor(hash(tx + 9, ty, i) * 14), 1, 2, th.grass2);
  if (ch === 'f') {
    for (let i = 0; i < 3; i++) {
      const fx = 2 + Math.floor(hash(tx, ty, i + 5) * 11), fy = 2 + Math.floor(hash(ty, tx, i + 5) * 11);
      R(fx, fy, 2, 2, th.flower[i % th.flower.length]); R(fx, fy + 2, 1, 2, th.grass2);
    }
  }
}

function drawBackdrop(ctx: CanvasRenderingContext2D) {
  // Karuizawa: sky + a snow-capped volcano and hills (rows 0-1)
  const g = ctx.createLinearGradient(0, 0, 0, 32);
  g.addColorStop(0, '#9fd3ee'); g.addColorStop(1, '#e3f3fa');
  ctx.fillStyle = g; ctx.fillRect(0, 0, COLS * T, 32);
  const tri = (cx: number, base: number, half: number, h: number, c: string) => {
    for (let i = 0; i < h; i++) { const w = Math.round((half * i) / h); ctx.fillStyle = c; ctx.fillRect(cx - w, base - h + i, w * 2 + 1, 1); }
  };
  tri(70, 32, 70, 22, '#8aa0b8');
  tri(250, 32, 90, 18, '#7d93ab');
  tri(170, 32, 80, 30, '#6f839b');
  ctx.fillStyle = '#f4f8fc';
  for (let i = 0; i < 8; i++) { const w = Math.round((80 * i) / 30); ctx.fillRect(170 - w, 2 + i, w * 2 + 1, 1); }
  ctx.fillStyle = '#e8eef5'; ctx.fillRect(166, 0, 9, 3); // little steam puff
}

function drawTree(ctx: CanvasRenderingContext2D, tx: number, ty: number, theme: string) {
  const x = tx * T, y = ty * T;
  const R = (a: number, b: number, w: number, h: number, c: string) => { ctx.fillStyle = c; ctx.fillRect(x + a, y + b, w, h); };
  if (theme === 'pp') { // palm
    R(7, 2, 2, 14, '#8a5a32'); R(7, 6, 2, 1, '#6b4426'); R(7, 10, 2, 1, '#6b4426');
    R(1, -2, 6, 2, '#3f9142'); R(9, -2, 6, 2, '#3f9142'); R(3, -4, 10, 2, '#4caf50'); R(0, 0, 4, 2, '#2e7d32'); R(12, 0, 4, 2, '#2e7d32'); R(6, -5, 4, 2, '#66bb6a');
    R(6, 0, 2, 2, '#795548'); R(8, 1, 2, 2, '#795548');
  } else if (theme === 'kz') { // pine
    R(7, 11, 2, 5, '#6b4426');
    const layers: [number, number, string][] = [[-6, 4, '#2f6b3f'], [-2, 6, '#2a5f38'], [2, 8, '#245431'], [6, 7, '#1f4a2b']];
    layers.forEach(([yy, half, c]) => { for (let i = 0; i < 5; i++) { const w = Math.min(half, Math.round(i * half / 4)); R(8 - w, yy + i, w * 2, 1, c); } });
    R(6, -6, 1, 1, '#4f8f5f');
  } else { // fall maple
    R(7, 9, 2, 7, '#6b4426');
    R(2, 0, 12, 9, '#d9743b'); R(1, 2, 14, 5, '#d9743b'); R(3, -2, 10, 2, '#e8a33d'); R(4, 1, 3, 2, '#f2c14e'); R(10, 4, 2, 2, '#b85a2b'); R(5, 6, 2, 2, '#b85a2b');
  }
}

// ---------------- Buildings & props ----------------
function drawSpot(ctx: CanvasRenderingContext2D, s: Spot, time: number) {
  const X = s.x * T, Y = s.y * T, W = s.w * T, H = s.h * T;
  const R = (a: number, b: number, w: number, h: number, c: string) => { ctx.fillStyle = c; ctx.fillRect(X + a, Y + b, w, h); };
  const windows = (y: number, c: string, frame = '#5d4037') => { for (let i = 6; i < W - 10; i += 14) { R(i, y, 8, 7, frame); R(i + 1, y + 1, 6, 5, c); } };
  const door = (c: string) => { R(W / 2 - 4, H - 12, 8, 12, '#3e2723'); R(W / 2 - 3, H - 11, 6, 11, c); R(W / 2 + 1, H - 6, 1, 1, '#ffd54f'); };
  switch (s.kind) {
    case 'house':
      R(2, 16, W - 4, H - 16, '#f1e3c8'); R(2, H - 2, W - 4, 2, '#d7c29e');
      for (let i = 0; i < 14; i++) R(i - 2, 15 - i, W - 2 * (i - 2), 1, i % 3 ? '#c0573e' : '#a8452f');
      windows(22, '#bfe3f2'); door('#8d6e63'); R(4, H - 6, 6, 4, '#e57373'); R(W - 10, H - 6, 6, 4, '#ffb74d');
      break;
    case 'temple':
      R(8, 22, W - 16, H - 22, '#f4e4b8'); R(6, H - 4, W - 12, 4, '#e0c98f');
      for (let tier = 0; tier < 3; tier++) { const inset = 4 + tier * 7, yy = 20 - tier * 7; R(inset, yy, W - inset * 2, 4, '#c9a227'); R(inset - 3, yy + 3, 3, 2, '#c9a227'); R(W - inset, yy + 3, 3, 2, '#c9a227'); R(inset + 2, yy + 4, W - inset * 2 - 4, 2, '#8e2b2b'); }
      R(W / 2 - 1, -4, 2, 6, '#e6c34a'); R(W / 2 - 2, -6, 4, 2, '#f2d675');
      door('#8e2b2b');
      break;
    case 'market': {
      R(2, 18, W - 4, H - 18, '#8d6e63');
      for (let i = 0; i < W - 4; i += 6) { R(2 + i, 10, 3, 9, '#e53935'); R(5 + i, 10, 3, 9, '#fafafa'); }
      R(0, 18, W, 2, '#c62828');
      const fruit = ['#ffb300', '#7cb342', '#e53935', '#fb8c00', '#8e24aa'];
      for (let i = 0; i < 9; i++) R(6 + i * 6, 26 + (i % 2) * 4, 4, 3, fruit[i % fruit.length]);
      R(0, H - 8, W, 8, '#a1887f'); R(0, H - 8, W, 1, '#6d4c41');
      break;
    }
    case 'tuktuk':
      R(2, 3, 22, 9, '#1e88e5'); R(4, 0, 18, 4, '#fdd835'); R(5, 5, 8, 5, '#bbdefb'); R(24, 6, 6, 6, '#1565c0');
      R(4, 11, 5, 5, '#212121'); R(20, 11, 5, 5, '#212121'); R(6, 13, 1, 1, '#9e9e9e'); R(22, 13, 1, 1, '#9e9e9e');
      break;
    case 'boat': {
      const bob = Math.round(Math.sin(time / 500));
      R(2, 6 + bob, W - 4, 6, '#8d5524'); R(0, 6 + bob, 4, 3, '#8d5524'); R(W - 4, 6 + bob, 4, 3, '#8d5524');
      R(10, -2 + bob, 20, 8, '#ef5350'); R(12, 0 + bob, 16, 3, '#ffcdd2');
      break;
    }
    case 'cottage':
      R(2, 18, W - 4, H - 18, '#a1764e'); for (let yy = 20; yy < H; yy += 4) R(2, yy, W - 4, 1, '#8a6240');
      for (let i = 0; i < 16; i++) R(i - 3, 17 - i, W - 2 * (i - 3), 1, '#455a64');
      R(W - 14, -4, 6, 10, '#6d4c41'); windows(24, '#fff3c4'); door('#5d4037');
      break;
    case 'cafe':
      R(2, 14, W - 4, H - 14, '#fbe9e7'); R(0, 10, W, 6, '#2e7d32'); for (let i = 0; i < W; i += 8) R(i, 15, 4, 3, '#2e7d32');
      windows(22, '#ffe0b2'); door('#6d4c41');
      R(W - 12, H - 14, 8, 8, '#4e342e'); R(W - 11, H - 13, 6, 6, '#fff'); R(W - 9, H - 11, 2, 2, '#6d4c41');
      break;
    case 'lantern':
      R(5, 12, 6, 4, '#9e9e9e'); R(7, 6, 2, 6, '#9e9e9e'); R(3, 4, 10, 2, '#757575'); R(5, -1, 6, 5, '#bdbdbd'); R(6, 0, 4, 3, '#ffe082'); R(4, -3, 8, 2, '#757575');
      break;
    case 'tufts':
      R(0, 14, W, H - 14, '#e9e2d3'); R(0, H - 3, W, 3, '#cfc6b3');
      for (let i = 0; i < 12; i++) R(W / 2 - 30 + i * 2.5, 14 - i, 60 - i * 5, 1, '#5b7fb3');
      for (let i = 6; i < W - 4; i += 10) R(i, 18, 3, H - 21, '#fff');
      R(W / 2 - 10, 2, 20, 3, '#3e5f91'); door('#3e5f91');
      R(W / 2 - 1, -8, 2, 8, '#5d4037'); R(W / 2 + 1, -8, 6, 4, '#4f86c6');
      break;
    case 'studio':
      R(2, 8, W - 4, H - 8, '#fdf6e3'); R(0, 6, W, 4, '#1d2b34');
      R(6, 14, W - 12, 14, '#1d2b34'); R(7, 15, W - 14, 12, '#ebc766');
      R(10, 18, 8, 6, '#da5f44'); R(20, 17, 10, 3, '#3c726e'); R(20, 22, 14, 2, '#fff'); R(36, 18, 12, 6, '#fff');
      door('#da5f44');
      break;
    case 'theatre': {
      R(2, 12, W - 4, H - 12, '#7b1f2b'); R(0, 8, W, 6, '#4a1018');
      R(8, 14, W - 16, 8, '#1d1d1d');
      const blink = Math.floor(time / 300) % 2;
      for (let i = 9; i < W - 9; i += 4) R(i, 15, 2, 2, (i / 4 + blink) % 2 ? '#ffe082' : '#ffb300');
      R(14, 18, W - 28, 2, '#fff');
      R(W / 2 - 6, H - 14, 12, 14, '#e53935'); R(W / 2 - 6, H - 14, 2, 14, '#b71c1c'); R(W / 2 + 4, H - 14, 2, 14, '#b71c1c');
      break;
    }
    case 'apartment':
      R(2, 4, W - 4, H - 4, '#a0412d'); for (let yy = 7; yy < H; yy += 4) for (let xx = 2 + ((yy / 4) % 2) * 3; xx < W - 2; xx += 6) R(xx, yy, 1, 1, '#7f3221');
      R(0, 2, W, 3, '#3e2723'); windows(9, '#fff3c4', '#f5f5f5'); windows(24, '#fff3c4', '#f5f5f5'); door('#1b5e20');
      R(W / 2 - 6, H - 2, 12, 2, '#9e9e9e');
      break;
    case 'bench':
      R(1, 4, W - 2, 3, '#8d6e63'); R(1, 8, W - 2, 3, '#a1887f'); R(3, 11, 2, 5, '#424242'); R(W - 5, 11, 2, 5, '#424242');
      break;
    case 'sign-air': case 'sign-train': case 'sign-t': {
      R(7, 6, 2, 10, '#5d4037');
      const c = s.kind === 'sign-t' ? '#1565c0' : s.kind === 'sign-train' ? '#2e7d32' : '#00897b';
      R(1, -2, 14, 10, '#fff'); R(2, -1, 12, 8, c);
      ctx.fillStyle = '#fff';
      if (s.kind === 'sign-air') { R(4, 2, 8, 2, '#fff'); R(7, 0, 2, 6, '#fff'); R(5, 5, 6, 1, '#fff'); }
      else if (s.kind === 'sign-t') { R(4, 0, 8, 2, '#fff'); R(7, 0, 2, 6, '#fff'); }
      else { R(4, 0, 8, 5, '#fff'); R(5, 1, 6, 2, c); R(4, 5, 2, 1, '#fff'); R(10, 5, 2, 1, '#fff'); }
      break;
    }
  }
}

// ---------------- Game ----------------
export function startGame(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>('canvas')!;
  const ctx = canvas.getContext('2d')!;
  canvas.width = COLS * T; canvas.height = ROWS * T;
  const box = root.querySelector<HTMLElement>('.game__box')!;
  const boxTitle = box.querySelector<HTMLElement>('.game__box-title')!;
  const boxText = box.querySelector<HTMLElement>('.game__box-text')!;
  const boxLinks = box.querySelector<HTMLElement>('.game__box-links')!;
  const boxNext = box.querySelector<HTMLButtonElement>('.game__box-next')!;
  const hint = root.querySelector<HTMLElement>('.game__hint')!;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-map]')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const base = (root.dataset.base ?? '').replace(/\/$/, '');
  const touch = matchMedia('(hover: none), (pointer: coarse)').matches;

  let map: GameMap = maps[0];
  const player = { x: 0, y: 0, px: 0, py: 0, dir: 'down' as Dir, moving: false, step: 0 };
  const dog = { x: 0, y: 0, px: 0, py: 0, flip: false, moving: false, step: 0 };
  let trail: [number, number][] = [];
  const held = new Set<Dir>();
  let dialog: { lines: string[]; i: number; spot?: Spot | 'otis' } | null = null;

  const tileAt = (x: number, y: number) => map.grid[y]?.[x] ?? 'T';
  const spotAt = (x: number, y: number) => map.spots.find((s) => x >= s.x && x < s.x + s.w && y >= s.y && y < s.y + s.h);
  const solid = (x: number, y: number) => x < 0 || y < 0 || x >= COLS || y >= ROWS || 'Tw^'.includes(tileAt(x, y)) || !!spotAt(x, y);

  function load(id: GameMap['id']) {
    map = maps.find((m) => m.id === id) ?? maps[0];
    [player.x, player.y] = map.spawn; player.px = player.x * T; player.py = player.y * T; player.dir = 'down';
    dog.x = player.x - 1; dog.y = player.y; if (solid(dog.x, dog.y)) dog.x = player.x + 1;
    dog.px = dog.x * T; dog.py = dog.y * T;
    trail = [];
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.map === id)));
    root.querySelector<HTMLElement>('.game__place')!.textContent = `${map.name} · ${map.tagline.split(' · ')[1] ?? ''}`;
    closeDialog();
  }

  function facing(): [number, number] { const [dx, dy] = DIRS[player.dir]; return [player.x + dx, player.y + dy]; }
  function target(): Spot | 'otis' | undefined {
    const [fx, fy] = facing();
    if (fx === dog.x && fy === dog.y) return 'otis';
    return spotAt(fx, fy);
  }

  function say(title: string, lines: string[], spot?: Spot | 'otis') {
    dialog = { lines, i: 0, spot };
    box.hidden = false;
    boxTitle.textContent = title;
    render();
  }
  function render() {
    if (!dialog) return;
    boxText.textContent = dialog.lines[dialog.i];
    const last = dialog.i >= dialog.lines.length - 1;
    boxLinks.innerHTML = '';
    if (last && dialog.spot && dialog.spot !== 'otis') {
      const s = dialog.spot;
      if (s.travel) {
        maps.filter((m) => m.id !== map.id).forEach((m) => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'game__choice'; b.textContent = `→ ${m.name}`;
          b.addEventListener('click', () => { load(m.id); canvas.focus(); });
          boxLinks.appendChild(b);
        });
      }
      s.links?.forEach((l) => {
        const a = document.createElement('a');
        a.className = 'game__choice'; a.textContent = `${l.label} ↗`;
        a.href = l.href.startsWith('/') ? base + l.href : l.href;
        if (l.external) { a.target = '_blank'; a.rel = 'noopener'; }
        boxLinks.appendChild(a);
      });
    }
    boxNext.textContent = last ? 'Close' : 'Next ▸';
  }
  function advance() {
    if (!dialog) return;
    if (dialog.i < dialog.lines.length - 1) { dialog.i++; render(); } else closeDialog();
  }
  function closeDialog() { dialog = null; box.hidden = true; }
  boxNext.addEventListener('click', () => { advance(); if (!dialog) canvas.focus(); });

  function interact() {
    if (dialog) { advance(); return; }
    const t = target();
    if (t === 'otis') {
      say(otis.title, otis.text, 'otis');
      hearts = 40;
    } else if (t) say(t.title, t.text, t);
  }

  // Make sure the whole game is on screen once someone starts playing
  let shown = false;
  function bringIntoView() {
    if (shown) return; shown = true;
    const r = root.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) root.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: r.height > innerHeight ? 'start' : 'center' });
  }
  root.addEventListener('pointerdown', bringIntoView);

  // Input
  const KEYS: Record<string, Dir> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };
  window.addEventListener('keydown', (e) => {
    const el = e.target instanceof Element ? e.target : document.body;
    if (el.closest('input, textarea, dialog')) return;
    const onControl = el.closest('a, button') && el !== canvas;
    if (KEYS[e.key] || e.key === ' ') bringIntoView();
    if (KEYS[e.key]) { if (dialog) closeDialog(); held.add(KEYS[e.key]); e.preventDefault(); return; }
    if ((e.key === ' ' || e.key === 'Enter' || e.key === 'e' || e.key === 'E') && !onControl) { e.preventDefault(); interact(); }
    if (e.key === 'Escape' && dialog) closeDialog();
  });
  window.addEventListener('keyup', (e) => { if (KEYS[e.key]) held.delete(KEYS[e.key]); });
  window.addEventListener('blur', () => held.clear());
  root.querySelectorAll<HTMLButtonElement>('[data-pad]').forEach((b) => {
    const d = b.dataset.pad as Dir | 'a';
    const down = (e: Event) => { e.preventDefault(); if (d === 'a') interact(); else if (!dialog) held.add(d); };
    const up = () => { if (d !== 'a') held.delete(d); };
    b.addEventListener('pointerdown', down); b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up); b.addEventListener('pointercancel', up);
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.stopPropagation(); } });
    b.addEventListener('click', (e) => { if ((e as PointerEvent).pointerType === '' || e.detail === 0) { if (d === 'a') interact(); else tryMove(d); } });
  });
  canvas.addEventListener('click', () => canvas.focus());
  tabs.forEach((t) => t.addEventListener('click', () => { load(t.dataset.map as GameMap['id']); canvas.focus(); }));

  function tryMove(d: Dir) {
    player.dir = d;
    const [dx, dy] = DIRS[d];
    const nx = player.x + dx, ny = player.y + dy;
    if (solid(nx, ny) || (nx === dog.x && ny === dog.y && trail.length === 0)) return false;
    trail.unshift([player.x, player.y]); trail = trail.slice(0, 4);
    player.x = nx; player.y = ny; player.moving = true;
    // Otis follows one step behind
    const [ox, oy] = trail[0];
    if (ox !== dog.x || oy !== dog.y) { dog.flip = ox < dog.x ? true : ox > dog.x ? false : dog.flip; dog.x = ox; dog.y = oy; dog.moving = true; }
    return true;
  }

  // Loop
  let hearts = 0, last = performance.now();
  const SPEED = 1.6; // px per frame at 60fps
  function frame(now: number) {
    const dt = Math.min(3, (now - last) / 16.67); last = now;
    // movement
    const atTile = player.px === player.x * T && player.py === player.y * T;
    if (atTile) {
      player.moving = false;
      const d = [...held].pop();
      if (d && !dialog) tryMove(d);
    }
    const ease = (o: { px: number; py: number; x: number; y: number }) => {
      const tx = o.x * T, ty = o.y * T;
      o.px += Math.sign(tx - o.px) * Math.min(Math.abs(tx - o.px), SPEED * dt);
      o.py += Math.sign(ty - o.py) * Math.min(Math.abs(ty - o.py), SPEED * dt);
    };
    ease(player); ease(dog);
    if (player.px !== player.x * T || player.py !== player.y * T) player.step += dt; else player.step = 0;
    if (dog.px !== dog.x * T || dog.py !== dog.y * T) dog.step += dt; else dog.step = 0;

    // hint
    const t = !dialog && target();
    const label = t === 'otis' ? 'Pet Otis' : t ? (t.travel ? 'Travel' : `Talk: ${t.title}`) : '';
    if (hint.dataset.label !== label) { hint.dataset.label = label; hint.textContent = label ? `${label} · ${touch ? 'tap A' : 'press Space'}` : touch ? 'Walk with the pad below' : 'Walk with the arrow keys or WASD'; }

    draw(still ? 0 : now, t || undefined);
    requestAnimationFrame(frame);
  }

  function draw(time: number, focus?: Spot | 'otis') {
    const th = THEMES[map.theme];
    ctx.imageSmoothingEnabled = false;
    if (map.theme === 'kz') drawBackdrop(ctx);
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) drawGround(ctx, tileAt(x, y), x, y, th, time, map.theme);
    // depth-sorted things: trees, spots, player, dog
    const things: { y: number; draw: () => void }[] = [];
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (tileAt(x, y) === 'T') things.push({ y: y * T + 15, draw: () => drawTree(ctx, x, y, map.theme) });
    map.spots.forEach((s) => things.push({ y: (s.y + s.h) * T - 1, draw: () => drawSpot(ctx, s, time) }));
    const pBob = player.step > 0 && Math.floor(player.step / 6) % 2 ? 1 : 0;
    things.push({ y: player.py + 15.5, draw: () => {
      const x = Math.round(player.px), y = Math.round(player.py) - 8 - pBob;
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(x + 3, Math.round(player.py) + 14, 10, 2);
      const head = player.dir === 'up' ? HEAD_BACK : player.dir === 'down' ? HEAD_FRONT : HEAD_SIDE;
      const body = player.dir === 'up' ? BODY_BACK : player.dir === 'down' ? BODY_FRONT : BODY_SIDE;
      const legs = pBob ? LEGS_WALK : LEGS_STAND;
      const flip = player.dir === 'left';
      // 24px tall: 10 head + 7 body + 7 legs, drawn from 16px rows; squash to fit one tile + 8
      drawSprite(ctx, head, PAL, x, y, flip);
      drawSprite(ctx, body, PAL, x, y + 10, flip);
      drawSprite(ctx, legs, PAL, x, y + 17, false);
    } });
    const dBob = dog.step > 0 && Math.floor(dog.step / 5) % 2;
    things.push({ y: dog.py + 15, draw: () => {
      const x = Math.round(dog.px), y = Math.round(dog.py) + 4;
      ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(x + 3, y + 11, 11, 2);
      drawSprite(ctx, dBob ? OTIS_B : OTIS_A, OTIS_PAL, x, y, dog.flip);
    } });
    things.sort((a, b) => a.y - b.y).forEach((t) => t.draw());

    // "!" over whatever you're facing
    if (focus) {
      let fx: number, fy: number;
      if (focus === 'otis') { fx = dog.px + 8; fy = dog.py - 2; } else { fx = (focus.x + focus.w / 2) * T; fy = focus.y * T - 10; }
      const b = Math.round(Math.sin(time / 200) * 1.5);
      ctx.fillStyle = '#1d2b34'; ctx.fillRect(fx - 4, fy - 9 + b, 9, 11);
      ctx.fillStyle = '#ebc766'; ctx.fillRect(fx - 3, fy - 8 + b, 7, 9);
      ctx.fillStyle = '#1d2b34'; ctx.fillRect(fx, fy - 7 + b, 1, 4); ctx.fillRect(fx, fy - 2 + b, 1, 1);
    }
    if (hearts > 0) {
      hearts--;
      const hx = dog.px + 10, hy = dog.py - 4 - (40 - hearts) / 4;
      ctx.fillStyle = '#e91e63';
      [[0, 1, 2, 1], [3, 1, 2, 1], [0, 2, 5, 1], [1, 3, 3, 1], [2, 4, 1, 1], [1, 0, 1, 1], [3, 0, 1, 1]].forEach(([a, b2, w, h]) => ctx.fillRect(hx + a, hy + b2, w, h));
    }
  }

  load(maps[0].id);
  requestAnimationFrame(frame);
}
