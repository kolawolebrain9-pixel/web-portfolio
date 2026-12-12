import { useEffect, useRef } from 'react';

/**
 * Mature Cyberpunk Vortex Background
 * ----------------------------------
 * Smooth, restrained silver & ice-steel logarithmic vortex tunnel rendered on Canvas 2D.
 * Respects prefers-reduced-motion and subtly tracks cursor parallax.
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

    // Create vortex spiral particles (depth z from 0.05 to 1.0)
    const PARTICLE_COUNT = 220;
    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      angle: (i / PARTICLE_COUNT) * Math.PI * 16 + Math.random() * 0.6,
      z: Math.random(),
      speed: 0.0014 + Math.random() * 0.0018,
      spin: 0.004 + Math.random() * 0.004,
      size: 0.7 + Math.random() * 1.4,
      ice: Math.random() < 0.22,
    }));

    // Structural concentric vortex rings
    const RING_COUNT = 16;
    const rings = Array.from({ length: RING_COUNT }, (_, i) => ({
      z: i / RING_COUNT,
      rotation: i * 0.28,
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
      time += reducedMotion ? 0 : 0.006;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      // Deep obsidian clear
      ctx.fillStyle = '#050608';
      ctx.fillRect(0, 0, width, height);

      // Anchor vortex center slightly right-of-center on desktop so it frames the hero & hologram
      const cx = width * (width > 960 ? 0.62 : 0.5) - pointer.x * 26;
      const cy = height * 0.44 - pointer.y * 18;
      const maxRadius = Math.hypot(width, height) * 0.72;

      // Ambient dark radial core glow
      const coreGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, maxRadius * 0.65);
      coreGlow.addColorStop(0, 'rgba(186, 230, 253, 0.11)');
      coreGlow.addColorStop(0.2, 'rgba(148, 163, 184, 0.06)');
      coreGlow.addColorStop(0.55, 'rgba(15, 23, 42, 0.04)');
      coreGlow.addColorStop(1, 'rgba(5, 6, 8, 0)');
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      // Draw spiraling architectural vortex filaments
      const ARM_COUNT = 8;
      for (let arm = 0; arm < ARM_COUNT; arm++) {
        const baseAngle = (arm / ARM_COUNT) * Math.PI * 2 + time * 0.45;
        ctx.beginPath();
        const steps = 42;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps; // 0 = center, 1 = outer rim
          const r = Math.pow(t, 1.85) * maxRadius;
          const twist = baseAngle + t * 3.15 + Math.sin(t * 4 - time * 1.4) * 0.08;
          const x = cx + Math.cos(twist) * r;
          const y = cy + Math.sin(twist) * r * 0.74;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          arm % 2 === 0
            ? 'rgba(203, 213, 225, 0.11)'
            : 'rgba(186, 230, 253, 0.09)';
        ctx.lineWidth = arm % 2 === 0 ? 1.1 : 0.85;
        ctx.stroke();
      }

      // Draw receding elliptical vortex rings (pulled inward)
      for (let i = 0; i < rings.length; i++) {
        const ring = rings[i];
        if (!reducedMotion) {
          ring.z -= 0.0016;
          if (ring.z <= 0.01) ring.z += 1;
          ring.rotation += 0.0018;
        }
        const depth = Math.pow(ring.z, 2.05);
        const rx = depth * maxRadius * 0.92;
        const ry = rx * 0.68;
        const alpha = Math.sin(ring.z * Math.PI) * 0.2;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ring.rotation * 0.25);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle =
          i % 3 === 0
            ? `rgba(186, 230, 253, ${alpha * 0.85})`
            : `rgba(203, 213, 225, ${alpha * 0.7})`;
        ctx.lineWidth = 0.85;
        ctx.setLineDash(i % 2 === 0 ? [12, 18] : []);
        ctx.stroke();
        ctx.restore();
      }

      // Draw vortex dust / telemetry sparks spiraling inward
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.z -= p.speed;
          p.angle += p.spin * (1.4 - p.z * 0.7);
          if (p.z <= 0.02) {
            p.z = 1;
            p.angle = Math.random() * Math.PI * 2;
          }
        }
        const r = Math.pow(p.z, 1.9) * maxRadius;
        const px = cx + Math.cos(p.angle) * r;
        const py = cy + Math.sin(p.angle) * r * 0.74;
        const fade = Math.sin(p.z * Math.PI);
        const radius = p.size * (0.4 + p.z * 0.9);

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = p.ice
          ? `rgba(186, 230, 253, ${fade * 0.55})`
          : `rgba(226, 232, 240, ${fade * 0.45})`;
        ctx.fill();
      }

      // Subtle center dark singularity so the vortex feels deep and focused
      const centerVoid = ctx.createRadialGradient(cx, cy, 0, cx, cy, 64);
      centerVoid.addColorStop(0, 'rgba(5, 6, 8, 0.88)');
      centerVoid.addColorStop(0.55, 'rgba(5, 6, 8, 0.25)');
      centerVoid.addColorStop(1, 'rgba(5, 6, 8, 0)');
      ctx.fillStyle = centerVoid;
      ctx.beginPath();
      ctx.arc(cx, cy, 64, 0, Math.PI * 2);
      ctx.fill();

      // Edge vignette to ground text readability
      const vignette = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        Math.min(width, height) * 0.25,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.82
      );
      vignette.addColorStop(0, 'rgba(5, 6, 8, 0)');
      vignette.addColorStop(1, 'rgba(5, 6, 8, 0.84)');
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
