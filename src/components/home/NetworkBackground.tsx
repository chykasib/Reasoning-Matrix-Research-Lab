"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number };

// Slowly drifting network of dots and lines, drawn in the theme's accent color.
export default function NetworkBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    let nodes: Node[] = [];
    const LINK = 190;

    const rgb = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--c-accent").trim().split(/\s+/).join(",") || "14,165,233";

    function resize() {
      const r = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas!.width = w * dpr; canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(46, Math.max(16, (w * h) / 28000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      }));
    }

    function frame() {
      ctx!.clearRect(0, 0, w, h);
      const c = rgb();
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < LINK) {
            ctx!.strokeStyle = `rgba(${c},${0.18 * (1 - d / LINK)})`;
            ctx!.beginPath(); ctx!.moveTo(nodes[i].x, nodes[i].y); ctx!.lineTo(nodes[j].x, nodes[j].y); ctx!.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx!.fillStyle = `rgba(${c},0.55)`;
        ctx!.beginPath(); ctx!.arc(n.x, n.y, 2.5, 0, Math.PI * 2); ctx!.fill();
        ctx!.strokeStyle = `rgba(${c},0.18)`;
        ctx!.beginPath(); ctx!.arc(n.x, n.y, 9, 0, Math.PI * 2); ctx!.stroke();
        if (!reduce) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    }

    resize(); frame();
    const onResize = () => { resize(); if (reduce) frame(); };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
