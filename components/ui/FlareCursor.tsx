'use client';

import { useEffect, useRef } from 'react';

// Kursor bercahaya: ekor komet + percikan bintang yang warnanya berputar
// mengikuti palet background (indigo → violet → emerald).
//
// Catatan performa: semua cahaya digambar dari sprite yang dirender sekali
// (bukan shadowBlur per frame), canvas dibatasi DPR 1, dan loop berhenti
// saat kursor diam atau tab tidak terlihat.

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  hue: number;
  phase: number;
};

type Point = { x: number; y: number; t: number; hue: number };

// Hue palet background: indigo, violet, emerald
const PALETTE = [239, 262, 160];
const TRAIL_MS = 380;
const MAX_SPARKS = 90;
const HUE_STEP = 12; // jumlah sprite per jenis = 360 / HUE_STEP

const hueAt = (time: number) => {
  const p = (time / 2000) % PALETTE.length;
  const i = Math.floor(p);
  const a = PALETTE[i];
  const b = PALETTE[(i + 1) % PALETTE.length];
  const k = p - i;
  const ease = k * k * (3 - 2 * k);
  let d = b - a;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return (a + d * ease + 360) % 360;
};

const bucket = (hue: number) => (Math.round(hue / HUE_STEP) * HUE_STEP) % 360;

// Sprite bintang 4 sudut dengan halo, dirender sekali per hue
const starCache = new Map<number, HTMLCanvasElement>();
const STAR_PX = 32;
const starSprite = (hue: number) => {
  const key = bucket(hue);
  let c = starCache.get(key);
  if (c) return c;
  c = document.createElement('canvas');
  c.width = c.height = STAR_PX;
  const g = c.getContext('2d')!;
  const m = STAR_PX / 2;
  const halo = g.createRadialGradient(m, m, 0, m, m, m);
  halo.addColorStop(0, `hsla(${key}, 100%, 75%, 0.55)`);
  halo.addColorStop(1, `hsla(${key}, 100%, 60%, 0)`);
  g.fillStyle = halo;
  g.fillRect(0, 0, STAR_PX, STAR_PX);
  g.fillStyle = `hsl(${key}, 100%, 92%)`;
  g.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? m * 0.85 : m * 0.16;
    const a = (Math.PI / 4) * i - Math.PI / 2;
    g.lineTo(m + Math.cos(a) * r, m + Math.sin(a) * r);
  }
  g.closePath();
  g.fill();
  starCache.set(key, c);
  return c;
};

// Sprite titik bercahaya untuk ekor komet dan cahaya kursor
const dotCache = new Map<number, HTMLCanvasElement>();
const DOT_PX = 64;
const dotSprite = (hue: number) => {
  const key = bucket(hue);
  let c = dotCache.get(key);
  if (c) return c;
  c = document.createElement('canvas');
  c.width = c.height = DOT_PX;
  const g = c.getContext('2d')!;
  const m = DOT_PX / 2;
  const grad = g.createRadialGradient(m, m, 0, m, m, m);
  grad.addColorStop(0, `hsla(${key}, 100%, 85%, 1)`);
  grad.addColorStop(0.25, `hsla(${key}, 95%, 65%, 0.55)`);
  grad.addColorStop(1, `hsla(${key}, 90%, 50%, 0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, DOT_PX, DOT_PX);
  dotCache.set(key, c);
  return c;
};

const FlareCursor = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const canvas = canvasRef.current;
    if (!fine || reduced || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      // DPR 1 cukup untuk cahaya yang memang buram; 4x lebih ringan di layar retina
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    };
    resize();

    const trail: Point[] = [];
    const sparks: Spark[] = [];
    const mouse = { x: -100, y: -100, inside: false };
    const glow = { x: -100, y: -100 };
    let last = { x: -100, y: -100 };
    let lastSpawn = 0;
    let raf = 0;
    let running = false;
    // Area yang digambar frame sebelumnya, supaya clear cukup sebagian
    let dirty = { x0: 0, y0: 0, x1: w, y1: h };

    const addSpark = (s: Spark) => {
      if (sparks.length < MAX_SPARKS) sparks.push(s);
    };

    const spawn = (x: number, y: number, speed: number, hue: number) => {
      const count = Math.min(4, 1 + Math.floor(speed / 14));
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = 0.2 + Math.random() * 0.9;
        addSpark({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v + 0.25,
          life: 0,
          max: 36 + Math.random() * 30,
          size: 7 + Math.random() * 9,
          hue: (hue + (Math.random() - 0.5) * 30 + 360) % 360,
          phase: Math.random() * 6
        });
      }
    };

    const frame = (now: number) => {
      const hue = hueAt(now);
      ctx.clearRect(
        dirty.x0,
        dirty.y0,
        dirty.x1 - dirty.x0,
        dirty.y1 - dirty.y0
      );
      let x0 = Infinity;
      let y0 = Infinity;
      let x1 = -Infinity;
      let y1 = -Infinity;
      const mark = (x: number, y: number, r: number) => {
        if (x - r < x0) x0 = x - r;
        if (y - r < y0) y0 = y - r;
        if (x + r > x1) x1 = x + r;
        if (y + r > y1) y1 = y + r;
      };

      ctx.globalCompositeOperation = 'lighter';

      // Cahaya lembut yang mengikuti kursor dengan sedikit jeda
      glow.x += (mouse.x - glow.x) * 0.2;
      glow.y += (mouse.y - glow.y) * 0.2;
      if (mouse.inside) {
        ctx.globalAlpha = 0.35;
        ctx.drawImage(dotSprite(hue), glow.x - 70, glow.y - 70, 140, 140);
        mark(glow.x, glow.y, 72);
      }

      // Ekor komet: titik bercahaya yang mengecil dan memudar
      while (trail.length && now - trail[0].t > TRAIL_MS) trail.shift();
      for (let i = 1; i < trail.length; i++) {
        const p0 = trail[i - 1];
        const p1 = trail[i];
        const k = i / trail.length;
        const r = 3 + k * 9;
        const steps = Math.min(
          6,
          Math.ceil(Math.hypot(p1.x - p0.x, p1.y - p0.y) / 8)
        );
        const sprite = dotSprite(p1.hue);
        ctx.globalAlpha = k * 0.7;
        for (let s = 1; s <= steps; s++) {
          const x = p0.x + ((p1.x - p0.x) * s) / steps;
          const y = p0.y + ((p1.y - p0.y) * s) / steps;
          ctx.drawImage(sprite, x - r, y - r, r * 2, r * 2);
        }
        mark(p1.x, p1.y, r + 1);
        mark(p0.x, p0.y, r + 1);
      }

      // Percikan bintang yang berkelip lalu memudar
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life++;
        if (s.life >= s.max) {
          sparks[i] = sparks[sparks.length - 1];
          sparks.pop();
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.97;
        s.vy = s.vy * 0.97 + 0.015;
        const k = 1 - s.life / s.max;
        const twinkle = 0.55 + 0.45 * Math.sin(s.life * 0.6 + s.phase);
        const size = s.size * (0.6 + 0.4 * k);
        ctx.globalAlpha = k * twinkle;
        ctx.drawImage(
          starSprite(s.hue),
          s.x - size / 2,
          s.y - size / 2,
          size,
          size
        );
        mark(s.x, s.y, size / 2 + 1);
      }
      ctx.globalAlpha = 1;

      dirty =
        x1 > x0
          ? {
              x0: Math.max(0, Math.floor(x0)),
              y0: Math.max(0, Math.floor(y0)),
              x1: Math.min(w, Math.ceil(x1)),
              y1: Math.min(h, Math.ceil(y1))
            }
          : { x0: 0, y0: 0, x1: 0, y1: 0 };

      const settled =
        Math.abs(mouse.x - glow.x) < 0.5 && Math.abs(mouse.y - glow.y) < 0.5;
      if (
        document.hidden ||
        (!trail.length && !sparks.length && (settled || !mouse.inside))
      ) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (running || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      const hue = hueAt(now);
      if (!mouse.inside) {
        glow.x = e.clientX;
        glow.y = e.clientY;
        last = { x: e.clientX, y: e.clientY };
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.inside = true;
      const speed = Math.hypot(e.clientX - last.x, e.clientY - last.y);
      last = { x: e.clientX, y: e.clientY };
      trail.push({ x: e.clientX, y: e.clientY, t: now, hue });
      // Batasi percikan ~60 kali per detik, walau mouse polling 1000 Hz
      if (speed > 2 && now - lastSpawn > 16) {
        lastSpawn = now;
        spawn(e.clientX, e.clientY, speed, hue);
      }
      wake();
    };

    const onLeave = () => {
      mouse.inside = false;
      trail.length = 0;
      wake();
    };

    const onClick = (e: MouseEvent) => {
      const hue = hueAt(performance.now());
      for (let i = 0; i < 12; i++) {
        const a = (Math.PI * 2 * i) / 12;
        const v = 1.6 + Math.random() * 1.6;
        addSpark({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v,
          life: 0,
          max: 28 + Math.random() * 18,
          size: 9 + Math.random() * 7,
          hue: (hue + (Math.random() - 0.5) * 40 + 360) % 360,
          phase: Math.random() * 6
        });
      }
      wake();
    };

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      running = false;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('click', onClick);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[999999] hidden h-screen w-screen [@media(pointer:fine)]:block"
    />
  );
};

export default FlareCursor;
