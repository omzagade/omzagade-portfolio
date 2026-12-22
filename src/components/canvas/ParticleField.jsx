import { useEffect, useRef } from "react";

/** Slow drifting dust behind the whole page. Cheap: ~70 dots, paused when the tab is hidden. */
export default function ParticleField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = window.innerWidth < 768 ? 34 : 70;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const dots = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.15 + Math.random() * 0.85,
      vx: (Math.random() - 0.5) * 0.00005,
      vy: -(0.00002 + Math.random() * 0.00006),
      phase: Math.random() * Math.PI * 2,
    }));

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      ctx.clearRect(0, 0, w, h);
      const scrollShift = window.scrollY;
      for (const d of dots) {
        if (!reduce) {
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          if (d.y < -0.02) d.y = 1.02;
          if (d.x < -0.02) d.x = 1.02;
          if (d.x > 1.02) d.x = -0.02;
        }
        const twinkle = 0.65 + 0.35 * Math.sin(now * 0.0009 + d.phase);
        const px = d.x * w;
        const py = (((d.y * h - scrollShift * 0.06 * d.z) % h) + h) % h;
        ctx.globalAlpha = (0.12 + d.z * 0.45) * twinkle;
        ctx.fillStyle = d.z > 0.8 ? "#9db9ff" : "#c7ccd4";
        ctx.beginPath();
        ctx.arc(px, py, 0.5 + d.z * 1.25, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce && !document.hidden) raf = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />;
}
