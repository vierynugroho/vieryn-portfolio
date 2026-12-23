'use client';

import { useEffect, useRef } from 'react';

// Kursor bercahaya: ekor komet + percikan bintang yang warnanya berputar
// mengikuti palet background (indigo → violet → emerald).

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  hue: number;
  spin: number;
  rot: number;
};

type Point = { x: number; y: number; t: number; hue: number };

// Hue palet background: indigo, violet, emerald
const PALETTE = [239, 262, 160];
const TRAIL_MS = 420;
const MAX_SPARKS = 220;

const hueAt = (time: number) => {
  // Bergeser halus antar warna palet, satu putaran ~6 detik
  const p = (time / 2000) % PALETTE.length;
  const i = Math.floor(p);
  const a = PALETTE[i];
  const b = PALETTE[(i + 1) % PALETTE.length];
  const k = p - i;
  const ease = k * k * (3 - 2 * k);
  // Ambil jalur hue terpendek
  let d = b - a;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return (a + d * ease + 360) % 360;
};

const drawStar = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number
) => {
  // Bintang 4 sudut ramping
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.22;
    const a = (Math.PI / 4) * i;
    ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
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
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const trail: Point[] = [];
    const sparks: Spark[] = [];
    const mouse = { x: -100, y: -100, inside: false };
    const glow = { x: -100, y: -100 };
    let last = { x: -100, y: -100 };
    let raf = 0;
    let running = false;

    const spawn = (x: number, y: number, speed: number, hue: number) => {
      const count = Math.min(6, 2 + Math.floor(speed / 10));
      for (let i = 0; i < count && sparks.length < MAX_SPARKS; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = 0.2 + Math.random() * 0.9;
        sparks.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v + 0.25,
          life: 0,
          max: 38 + Math.random() * 34,
          size: 3 + Math.random() * 4.5,
          hue: (hue + (Math.random() - 0.5) * 30 + 360) % 360,
          spin: (Math.random() - 0.5) * 0.2,
          rot: Math.random() * Math.PI
        });
      }
    };

    const frame = (now: number) => {
      const hue = hueAt(now);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      // Cahaya lembut yang mengikuti kursor dengan sedikit jeda
      glow.x += (mouse.x - glow.x) * 0.18;
      glow.y += (mouse.y - glow.y) * 0.18;
      if (mouse.inside) {
        const g = ctx.createRadialGradient(
          glow.x,
          glow.y,
          0,
          glow.x,
          glow.y,
          70
        );
        g.addColorStop(0, `hsla(${hue}, 95%, 70%, 0.32)`);
        g.addColorStop(0.4, `hsla(${hue}, 90%, 60%, 0.12)`);
        g.addColorStop(1, `hsla(${hue}, 90%, 50%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(glow.x, glow.y, 70, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ekor komet: garis yang menipis dan memudar
      while (trail.length && now - trail[0].t > TRAIL_MS) trail.shift();
      ctx.lineCap = 'round';
      for (let i = 1; i < trail.length; i++) {
        const p0 = trail[i - 1];
        const p1 = trail[i];
        const k = i / trail.length;
        ctx.strokeStyle = `hsla(${p1.hue}, 95%, ${62 + k * 18}%, ${k * 0.85})`;
        ctx.lineWidth = 1 + k * 6;
        ctx.shadowColor = `hsla(${p1.hue}, 95%, 65%, ${k})`;
        ctx.shadowBlur = 18 * k;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }

      // Percikan bintang yang berkelip lalu memudar
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life++;
        if (s.life >= s.max) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.97;
        s.vy = s.vy * 0.97 + 0.015;
        s.rot += s.spin;
        const k = 1 - s.life / s.max;
        const twinkle = 0.55 + 0.45 * Math.sin(s.life * 0.6 + s.size * 3);
        const alpha = k * twinkle;
        ctx.shadowColor = `hsla(${s.hue}, 100%, 70%, ${alpha})`;
        ctx.shadowBlur = 16;
        ctx.fillStyle = `hsla(${s.hue}, 100%, ${75 + 20 * twinkle}%, ${alpha})`;
        drawStar(ctx, s.x, s.y, s.size * (0.6 + 0.4 * k), s.rot);
      }
      ctx.shadowBlur = 0;

      const settled =
        Math.abs(mouse.x - glow.x) < 0.5 && Math.abs(mouse.y - glow.y) < 0.5;
      if (!trail.length && !sparks.length && (settled || !mouse.inside)) {
        // Diam: gambar cahaya terakhir lalu hentikan loop agar hemat CPU
        running = false;
        if (!mouse.inside) ctx.clearRect(0, 0, w, h);
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (running) return;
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
      if (speed > 2) spawn(e.clientX, e.clientY, speed, hue);
      wake();
    };

    const onLeave = () => {
      mouse.inside = false;
      wake();
    };

    const onClick = (e: MouseEvent) => {
      // Ledakan kecil saat klik
      const hue = hueAt(performance.now());
      for (let i = 0; i < 14 && sparks.length < MAX_SPARKS; i++) {
        const a = (Math.PI * 2 * i) / 14;
        const v = 1.6 + Math.random() * 1.6;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v,
          life: 0,
          max: 30 + Math.random() * 20,
          size: 3.5 + Math.random() * 3.5,
          hue: (hue + (Math.random() - 0.5) * 40 + 360) % 360,
          spin: (Math.random() - 0.5) * 0.3,
          rot: Math.random() * Math.PI
        });
      }
      wake();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('click', onClick);
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('click', onClick);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[999999] hidden [@media(pointer:fine)]:block"
    />
  );
};

export default FlareCursor;
