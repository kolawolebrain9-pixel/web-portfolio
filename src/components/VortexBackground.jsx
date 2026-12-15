import { useEffect, useRef } from 'react';

/**
 * Precision Optical Vortex Backdrop
 * ---------------------------------
 * Sculptural obsidian-and-silver generative vortex anchored behind the hero hologram.
 * Subtle logarithmic filaments, receding elliptical rings, and smooth cursor gravity.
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

    const PARTICLE_COUNT = 180;
    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      angle: (i / PARTICLE_COUNT) * Math.PI * 14 + Math.random() * 0.8,
      z: Math.random(),
      speed: 0.0011 + Math.random() * 0.0014,
      spin: 0.0032 + Math.random() * 0.003,
      size: 0.55 + Math.random() * 1.15,
      ice: Math.random() < 0.24,
    }));

    const RING_COUNT = 18;
    const rings = Array.from({ length: RING_COUNT }, (_, i) => ({
      z: i / RING_COUNT,
      rotation: i * 0.24,
    }));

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

    function onMouseMove(e) {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let time = 0;

    function drawFrame() {
      time += reducedMotion ? 0 : 0.0045;
      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;

      // Pure obsidian base
      ctx.fillStyle = '#040507';
      ctx.fillRect(0, 0, width, height);

      // Anchor vortex singularity right behind the right-side hero hologram on desktop
      const cx = width * (width > 960 ? 0.72 : 0.5) - pointer.x * 22;
      const cy = height * 0.46 - pointer.y * 16;
      const maxRadius = Math.hypot(width, height) * 0.78;

      // Subtle atmospheric silver/ice halo at vortex core
      const coreGlow = ctx.createRadialGradient(cx, cy, 2, cx, cy, maxRadius * 0.56);
      coreGlow.addColorStop(0, 'rgba(186, 230, 253, 0.13)');
      coreGlow.addColorStop(0.18, 'rgba(203, 213, 225, 0.055)');
      coreGlow.addColorStop(0.48, 'rgba(30, 41, 59, 0.03)');
      coreGlow.addColorStop(1, 'rgba(4, 5, 7, 0)');
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      // Fine logarithmic spiral filaments
      const ARM_COUNT = 10;
      for (let arm = 0; arm < ARM_COUNT; arm++) {
        const baseAngle = (arm / ARM_COUNT) * Math.PI * 2 + time * 0.38;
        ctx.beginPath();
        const steps = 48;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const r = Math.pow(t, 1.92) * maxRadius;
          const twist = baseAngle + t * 3.45 + Math.sin(t * 3.5 - time * 1.1) * 0.06;
          const x = cx + Math.cos(twist) * r;
          const y = cy + Math.sin(twist) * r * 0.78;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          arm % 2 === 0
            ? 'rgba(226, 232, 240, 0.075)'
            : 'rgba(186, 230, 253, 0.06)';
        ctx.lineWidth = arm % 2 === 0 ? 0.9 : 0.65;
        ctx.stroke();
      }

      // Receding elliptical orbital rings
      for (let i = 0; i < rings.length; i++) {
        const ring = rings[i];
        if (!reducedMotion) {
          ring.z -= 0.0012;
          if (ring.z <= 0.01) ring.z += 1;
          ring.rotation += 0.0012;
        }
        const depth = Math.pow(ring.z, 2.15);
        const rx = depth * maxRadius * 0.9;
        const ry = rx * 0.72;
        const alpha = Math.sin(ring.z * Math.PI) * 0.16;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ring.rotation * 0.2);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle =
          i % 3 === 0
            ? `rgba(186, 230, 253, ${alpha * 0.85})`
            : `rgba(226, 232, 240, ${alpha * 0.65})`;
        ctx.lineWidth = 0.75;
        ctx.setLineDash(i % 2 === 0 ? [8, 22] : []);
        ctx.stroke();
        ctx.restore();
      }

      // Orbital silver/ice motes pulled smoothly inward
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.z -= p.speed;
          p.angle += p.spin * (1.35 - p.z * 0.65);
          if (p.z <= 0.02) {
            p.z = 1;
            p.angle = Math.random() * Math.PI * 2;
          }
        }
        const r = Math.pow(p.z, 1.95) * maxRadius;
        const px = cx + Math.cos(p.angle) * r;
        const py = cy + Math.sin(p.angle) * r * 0.78;
        const fade = Math.sin(p.z * Math.PI);
        const radius = p.size * (0.35 + p.z * 0.85);

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = p.ice
          ? `rgba(186, 230, 253, ${fade * 0.5})`
          : `rgba(241, 245, 249, ${fade * 0.38})`;
        ctx.fill();
      }

      // Left-side readability gradient so editorial copy stays razor-sharp
      const readMask = ctx.createLinearGradient(0, 0, width * 0.65, 0);
      readMask.addColorStop(0, 'rgba(4, 5, 7, 0.86)');
      readMask.addColorStop(0.55, 'rgba(4, 5, 7, 0.38)');
      readMask.addColorStop(1, 'rgba(4, 5, 7, 0)');
      ctx.fillStyle = readMask;
      ctx.fillRect(0, 0, width, height);

      // Subtle outer vignette
      const vignette = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        Math.min(width, height) * 0.3,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.86
      );
      vignette.addColorStop(0, 'rgba(4, 5, 7, 0)');
      vignette.addColorStop(1, 'rgba(4, 5, 7, 0.78)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="vortex-canvas" aria-hidden="true" />;
}
