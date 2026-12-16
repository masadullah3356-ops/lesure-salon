"use client";

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type ExperienceWorld = "men" | "groom" | "women" | "bride";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  color: string;
  angle: number;
}

const WORLD_COLORS: Record<ExperienceWorld, string[]> = {
  men: ["#2F9C95", "#E0FBFC"],
  groom: ["#FC9E4F", "#2F9C95"],
  women: ["#E49AB0", "#E0FBFC"],
  bride: ["#904C77", "#E49AB0", "#FC9E4F"],
};

export function WorldCanvas({ world }: { world: ExperienceWorld }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize, { passive: true });

    const colors = WORLD_COLORS[world];
    const count = 42;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * (world === "men" ? 0.6 : 0.4),
      vy:
        world === "women"
          ? (Math.random() - 0.5) * 0.35
          : -(0.3 + Math.random() * 0.65),
      size:
        world === "women"
          ? 14 + Math.random() * 26
          : world === "men"
          ? 1.5 + Math.random() * 2.5
          : 2 + Math.random() * 3.5,
      alpha: 0.15 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      color: colors[i % colors.length],
      angle: Math.random() * Math.PI * 2,
    }));

    const render = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const t = time * 0.001;

      for (const p of particles) {
        p.x += p.vx + Math.sin(t + p.phase) * 0.18;
        p.y += p.vy;
        p.angle += 0.005;

        if (p.y < -40) p.y = h + 40;
        if (p.y > h + 40) p.y = -40;
        if (p.x < -40) p.x = w + 40;
        if (p.x > w + 40) p.x = -40;

        ctx.save();
        ctx.globalAlpha = p.alpha * (0.75 + 0.25 * Math.sin(t * 1.5 + p.phase));

        if (world === "men") {
          // Geometric precision lines + eucalyptus vapor dots
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + 18, p.y - 18);
          ctx.stroke();

          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (world === "groom") {
          // Warm golden-amber embers
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (world === "women") {
          // Glowing bokeh orbs
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, "transparent");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Champagne & rose-petal shimmer dust
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.7, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [world]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-75"
      />

      {/* Distinct Transition Wipe Overlay */}
      <AnimatePresence mode="wait">
        {world === "men" && (
          <motion.div
            key="wipe-men"
            initial={{ opacity: 0.35, scaleX: 0 }}
            animate={{ opacity: 0, scaleX: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0, willChange: "transform, opacity" }}
            className="pointer-events-none fixed inset-0 z-10 bg-gradient-to-r from-[#2F9C95]/25 via-[#E0FBFC]/10 to-transparent"
          />
        )}
        {world === "groom" && (
          <motion.div
            key="wipe-groom"
            initial={{ opacity: 0.35, scaleY: 0 }}
            animate={{ opacity: 0, scaleY: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0.5, willChange: "transform, opacity" }}
            className="pointer-events-none fixed inset-0 z-10 bg-gradient-to-b from-[#FC9E4F]/20 via-transparent to-[#2F9C95]/20"
          />
        )}
        {world === "women" && (
          <motion.div
            key="wipe-women"
            initial={{ opacity: 0.35, y: 40 }}
            animate={{ opacity: 0, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{ willChange: "transform, opacity" }}
            className="pointer-events-none fixed inset-0 z-10 bg-gradient-to-tr from-[#E49AB0]/20 via-[#E0FBFC]/10 to-transparent"
          />
        )}
        {world === "bride" && (
          <motion.div
            key="wipe-bride"
            initial={{ opacity: 0.4, scale: 0.6 }}
            animate={{ opacity: 0, scale: 1.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ willChange: "transform, opacity" }}
            className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(252,158,79,0.22),rgba(144,76,119,0.25),transparent_70%)]"
          />
        )}
      </AnimatePresence>
    </>
  );
}
