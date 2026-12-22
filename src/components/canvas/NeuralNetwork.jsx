import { useEffect, useRef } from "react";

/**
 * The hero's centrepiece: a small neural network drawn in real 3D (projected on a 2D canvas).
 * Layers are discs of nodes; signals travel edge to edge, firing nodes as they arrive.
 * The whole structure slowly rotates and leans toward the pointer.
 */
export default function NeuralNetwork({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    /* ── Build the network ── */
    const sizes = small ? [8, 12, 12, 8, 4] : [12, 18, 18, 12, 6];
    const radii = [0.55, 0.85, 1, 0.85, 0.5];
    const gap = 0.95;
    const nodes = [];
    const layers = [];

    sizes.forEach((n, l) => {
      const layer = [];
      const x = (l - (sizes.length - 1) / 2) * gap;
      for (let i = 0; i < n; i++) {
        const r = radii[l] * Math.sqrt((i + 0.5) / n);
        const theta = i * 2.399963 + l * 0.7; // golden angle spreads nodes evenly over the disc
        const node = { x, y: Math.cos(theta) * r, z: Math.sin(theta) * r, energy: 0, out: [] };
        nodes.push(node);
        layer.push(node);
      }
      layers.push(layer);
    });

    const edges = [];
    layers.forEach((layer, l) => {
      const next = layers[l + 1];
      if (!next) return;
      layer.forEach((a) => {
        const ranked = [...next].sort(
          (p, q) => (p.y - a.y) ** 2 + (p.z - a.z) ** 2 - ((q.y - a.y) ** 2 + (q.z - a.z) ** 2)
        );
        const picks = new Set(ranked.slice(0, 3));
        picks.add(next[Math.floor(Math.random() * next.length)]);
        picks.forEach((b) => {
          const edge = { a, b };
          edges.push(edge);
          a.out.push(edge);
        });
      });
    });

    const pulses = [];
    const firstLayer = layers[0];
    const spawnFromInput = () => {
      const node = firstLayer[Math.floor(Math.random() * firstLayer.length)];
      const edge = node.out[Math.floor(Math.random() * node.out.length)];
      if (edge && pulses.length < 70) {
        node.energy = 1;
        pulses.push({ edge, t: 0, speed: 0.55 + Math.random() * 0.45 });
      }
    };

    /* ── Sizing ── */
    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let scale = 1;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (w >= 1024) {
        cx = w * 0.68;
        cy = h * 0.46;
        scale = Math.min(w / 4.9, h / 2.9);
      } else {
        cx = w * 0.5;
        cy = h * 0.24;
        scale = Math.min(w / 4.3, h / 4.2);
      }
    };

    /* ── Pointer lean ── */
    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointer = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    /* ── Projection ── */
    const project = (n, yaw, pitch) => {
      const cyw = Math.cos(yaw);
      const syw = Math.sin(yaw);
      const x = n.x * cyw + n.z * syw;
      let z = -n.x * syw + n.z * cyw;
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const y = n.y * cp - z * sp;
      z = n.y * sp + z * cp;
      const p = 6 / (6 + z);
      return { sx: cx + x * scale * p, sy: cy + y * scale * p, z, p };
    };

    /* ── Render loop ── */
    let raf = 0;
    let running = false;
    let last = performance.now();
    let spawnTimer = 0;
    let time = 0;

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;

      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;
      const yaw = -0.62 + Math.sin(time * 0.17) * 0.3 + mouse.x * 0.4;
      const pitch = 0.2 + mouse.y * 0.16;

      ctx.clearRect(0, 0, w, h);

      const proj = new Map();
      nodes.forEach((n) => proj.set(n, project(n, yaw, pitch)));

      // layer rings hint at the planes the nodes live on
      ctx.lineWidth = 1;
      layers.forEach((layer, l) => {
        ctx.beginPath();
        for (let k = 0; k <= 56; k++) {
          const t = (k / 56) * Math.PI * 2;
          const q = project(
            { x: layer[0].x, y: Math.cos(t) * radii[l] * 1.08, z: Math.sin(t) * radii[l] * 1.08 },
            yaw,
            pitch
          );
          k === 0 ? ctx.moveTo(q.sx, q.sy) : ctx.lineTo(q.sx, q.sy);
        }
        ctx.strokeStyle = "rgba(160,185,255,0.07)";
        ctx.stroke();
      });

      // edges
      edges.forEach((e) => {
        const a = proj.get(e.a);
        const b = proj.get(e.b);
        const depth = 1 - Math.min(Math.max(((a.z + b.z) / 2 + 1.2) / 2.4, 0), 1);
        ctx.strokeStyle = `rgba(140,170,255,${0.05 + depth * 0.15})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      });

      // signals
      if (!reduce) {
        spawnTimer -= dt;
        if (spawnTimer <= 0) {
          spawnFromInput();
          spawnTimer = 0.22 + Math.random() * 0.3;
        }
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += dt * p.speed;
        if (p.t >= 1) {
          const dest = p.edge.b;
          dest.energy = 1;
          if (dest.out.length) {
            const count = Math.random() < 0.35 ? 2 : 1;
            for (let k = 0; k < count; k++) {
              const edge = dest.out[Math.floor(Math.random() * dest.out.length)];
              if (pulses.length < 70) pulses.push({ edge, t: 0, speed: p.speed });
            }
          }
          pulses.splice(i, 1);
          continue;
        }
        const a = proj.get(p.edge.a);
        const b = proj.get(p.edge.b);
        const x = a.sx + (b.sx - a.sx) * p.t;
        const y = a.sy + (b.sy - a.sy) * p.t;
        ctx.fillStyle = "rgba(94,140,255,0.2)";
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#cfe0ff";
        ctx.beginPath();
        ctx.arc(x, y, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // nodes, back to front
      const ordered = [...nodes].sort((n1, n2) => proj.get(n2).z - proj.get(n1).z);
      ordered.forEach((n) => {
        const q = proj.get(n);
        n.energy = Math.max(0, n.energy - dt * 1.4);
        const depth = 1 - Math.min(Math.max((q.z + 1.2) / 2.4, 0), 1);
        const r = (1.5 + depth * 1.6) * (1 + n.energy * 0.9);
        if (n.energy > 0.05) {
          ctx.fillStyle = `rgba(61,123,255,${n.energy * 0.28})`;
          ctx.beginPath();
          ctx.arc(q.sx, q.sy, r * 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = n.energy > 0.25 ? "#9fc0ff" : `rgba(210,218,230,${0.45 + depth * 0.5})`;
        ctx.beginPath();
        ctx.arc(q.sx, q.sy, r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (running && !reduce) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) frame(performance.now());
    });
    ro.observe(canvas.parentElement);

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !document.hidden) start();
      else stop();
    });
    io.observe(canvas);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    if (!reduce) window.addEventListener("pointermove", onPointer, { passive: true });
    if (reduce) frame(performance.now());

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 ${className}`} />;
}
