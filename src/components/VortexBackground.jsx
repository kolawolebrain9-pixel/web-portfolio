/**
 * @file VortexBackground.jsx
 * @description Full-viewport HTML5 Canvas background rendering a monochrome
 * gravitational accretion vortex with logarithmic spiral ribbons, orbital dust
 * streams, subtle pointer parallax, theme reactivity, and reduced-motion support.
 */
import { useEffect, useRef } from 'react';

/**
 * Animated canvas background component layered behind the portfolio shell.
 * Respects `prefers-reduced-motion` by rendering a static frame and re-drawing
 * only when the root `data-theme` attribute changes.
 *
 * @returns {JSX.Element}
 */
export default function VortexBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    // Orbital silver-dust streaks pulled inward along spiral trajectories
    const STREAM_COUNT = 64;
    const streams = Array.from({ length: STREAM_COUNT }, (_, i) => ({
      angle: (i / STREAM_COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.4,
      radiusNorm: 0.14 + Math.random() * 0.86,
      angularSpeed: 0.0014 + Math.random() * 0.0022,
      inwardSpeed: 0.00045 + Math.random() * 0.00055,
      arcLen: 0.28 + Math.random() * 0.62,
      width: 0.5 + Math.random() * 1.15,
      alpha: 0.08 + Math.random() * 0.22,
      eccentricity: 0.72 + (Math.random() - 0.5) * 0.08,
    }));

    // Fine background carbon-silver dust motes
    const DUST_COUNT = 120;
    const dust = Array.from({ length: DUST_COUNT }, () => ({
      angle: Math.random() * Math.PI * 2,
      r: 0.08 + Math.random() * 0.92,
      speed: 0.0006 + Math.random() * 0.0011,
      size: 0.5 + Math.random() * 0.95,
      alpha: 0.08 + Math.random() * 0.24,
    }));

    /** Resizes the backing canvas buffer for HiDPI displays (capped at 2x DPR). */
    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    /** Normalizes cursor position into `[-1, 1]` range for smooth parallax lerping. */
    function onMouseMove(e) {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let time = 0;

    /** Renders one animation frame of the vortex, trails, dust, and editorial scrim. */
    function drawFrame() {
      const isLight = document.documentElement.dataset.theme === 'light';
      time += reducedMotion ? 0 : 0.0038;
      pointer.x += (pointer.tx - pointer.x) * 0.03;
      pointer.y += (pointer.ty - pointer.y) * 0.03;

      // Warm carbon black (dark) or warm alabaster paper (light)
      ctx.fillStyle = isLight ? '#f5f4f0' : '#08080a';
      ctx.fillRect(0, 0, width, height);

      // Anchor vortex behind the hovering figure on desktop
      const cx = width * (width > 960 ? 0.72 : 0.5) - pointer.x * 20;
      const cy = height * 0.48 - pointer.y * 14;
      const maxR = Math.hypot(width, height) * 0.72;

      // Soft gravitational bloom at the vortex center
      const bloom = ctx.createRadialGradient(cx, cy, 4, cx, cy, maxR * 0.62);
      if (isLight) {
        bloom.addColorStop(0, 'rgba(17, 17, 20, 0.08)');
        bloom.addColorStop(0.25, 'rgba(17, 17, 20, 0.035)');
        bloom.addColorStop(0.55, 'rgba(17, 17, 20, 0.012)');
        bloom.addColorStop(1, 'rgba(245, 244, 240, 0)');
      } else {
        bloom.addColorStop(0, 'rgba(242, 241, 237, 0.11)');
        bloom.addColorStop(0.22, 'rgba(214, 211, 203, 0.05)');
        bloom.addColorStop(0.55, 'rgba(120, 118, 112, 0.02)');
        bloom.addColorStop(1, 'rgba(8, 8, 10, 0)');
      }
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, width, height);

      // Continuous sweeping logarithmic vortex ribbons
      const RIBBONS = 6;
      for (let arm = 0; arm < RIBBONS; arm++) {
        const base = (arm / RIBBONS) * Math.PI * 2 + time * 0.35;
        ctx.beginPath();
        const steps = 56;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const r = Math.pow(t, 1.8) * maxR;
          const theta = base + t * 3.85 + Math.sin(t * 2.5 - time) * 0.07;
          const x = cx + Math.cos(theta) * r;
          const y = cy + Math.sin(theta) * r * 0.74;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = isLight
          ? arm % 2 === 0
            ? 'rgba(17, 17, 20, 0.075)'
            : 'rgba(60, 59, 55, 0.045)'
          : arm % 2 === 0
            ? 'rgba(242, 241, 237, 0.065)'
            : 'rgba(180, 178, 172, 0.04)';
        ctx.lineWidth = arm % 2 === 0 ? 1.15 : 0.7;
        ctx.stroke();
      }

      // Tapering curved accretion trails pulling inward
      for (let i = 0; i < streams.length; i++) {
        const s = streams[i];
        if (!reducedMotion) {
          // Kepler-like faster angular velocity closer to the singularity
          const speedBoost = 1.65 - s.radiusNorm * 0.95;
          s.angle += s.angularSpeed * speedBoost;
          s.radiusNorm -= s.inwardSpeed * (0.7 + (1 - s.radiusNorm) * 0.6);
          if (s.radiusNorm < 0.05) {
            s.radiusNorm = 0.98;
            s.angle = Math.random() * Math.PI * 2;
          }
        }

        const rOuter = Math.pow(s.radiusNorm, 1.55) * maxR;
        const fade = Math.sin(s.radiusNorm * Math.PI);
        const segs = 12;

        ctx.beginPath();
        for (let k = 0; k <= segs; k++) {
          const f = k / segs;
          const r = rOuter * (1 - f * 0.08);
          const a = s.angle - f * s.arcLen;
          const x = cx + Math.cos(a) * r;
          const y = cy + Math.sin(a) * r * s.eccentricity;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = isLight
          ? `rgba(24, 24, 28, ${s.alpha * fade * 0.72})`
          : `rgba(236, 234, 228, ${s.alpha * fade})`;
        ctx.lineWidth = s.width;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // Fine drifting dust motes
      for (let i = 0; i < dust.length; i++) {
        const p = dust[i];
        if (!reducedMotion) {
          p.r -= p.speed * 0.45;
          p.angle += p.speed * (2.2 - p.r);
          if (p.r < 0.04) {
            p.r = 1;
            p.angle = Math.random() * Math.PI * 2;
          }
        }
        const r = Math.pow(p.r, 1.65) * maxR;
        const x = cx + Math.cos(p.angle) * r;
        const y = cy + Math.sin(p.angle) * r * 0.74;
        const fade = Math.sin(p.r * Math.PI);

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(24, 24, 28, ${p.alpha * fade * 0.62})`
          : `rgba(242, 241, 237, ${p.alpha * fade})`;
        ctx.fill();
      }

      // Event-horizon center behind hologram for depth contrast
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, 74);
      if (isLight) {
        core.addColorStop(0, 'rgba(245, 244, 240, 0.55)');
        core.addColorStop(0.6, 'rgba(245, 244, 240, 0.16)');
        core.addColorStop(1, 'rgba(245, 244, 240, 0)');
      } else {
        core.addColorStop(0, 'rgba(8, 8, 10, 0.76)');
        core.addColorStop(0.6, 'rgba(8, 8, 10, 0.22)');
        core.addColorStop(1, 'rgba(8, 8, 10, 0)');
      }
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, 74, 0, Math.PI * 2);
      ctx.fill();

      // Left-side editorial contrast scrim
      const scrim = ctx.createLinearGradient(0, 0, width * 0.62, 0);
      if (isLight) {
        scrim.addColorStop(0, 'rgba(245, 244, 240, 0.94)');
        scrim.addColorStop(0.55, 'rgba(245, 244, 240, 0.46)');
        scrim.addColorStop(1, 'rgba(245, 244, 240, 0)');
      } else {
        scrim.addColorStop(0, 'rgba(8, 8, 10, 0.92)');
        scrim.addColorStop(0.55, 'rgba(8, 8, 10, 0.44)');
        scrim.addColorStop(1, 'rgba(8, 8, 10, 0)');
      }
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, width, height);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();

    // Re-render static frame on theme toggle when continuous animation is disabled
    const themeObserver = new MutationObserver(() => {
      if (reducedMotion) drawFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      themeObserver.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="vortex-canvas" aria-hidden="true" />;
}
