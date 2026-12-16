"use client";

import React, { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Plus, Check, Sparkles, Scissors, Crown, Gem } from "lucide-react";
import { ServiceCategory, ServiceItem } from "@/lib/types";
import { SERVICES } from "@/lib/mock-data";
import type { ExperienceWorld } from "./WorldCanvas";

interface ServicePickerProps {
  activeWorld: ExperienceWorld;
  onWorldChange: (world: ExperienceWorld) => void;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
}

const WORLDS: {
  id: ExperienceWorld;
  label: string;
  accent: string;
  icon: React.ReactNode;
}[] = [
  { id: "men", label: "Men", accent: "#2F9C95", icon: <Scissors className="w-3.5 h-3.5" /> },
  { id: "groom", label: "Groom", accent: "#FC9E4F", icon: <Crown className="w-3.5 h-3.5" /> },
  { id: "women", label: "Women", accent: "#E49AB0", icon: <Sparkles className="w-3.5 h-3.5" /> },
  { id: "bride", label: "Bride", accent: "#904C77", icon: <Gem className="w-3.5 h-3.5" /> },
];

function getCardVariants(world: ExperienceWorld, index: number) {
  if (world === "men") {
    return {
      initial: { opacity: 0, x: -40 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] as const },
    };
  }
  if (world === "groom") {
    return {
      initial: { opacity: 0, y: 30, rotateY: -18 },
      animate: { opacity: 1, y: 0, rotateY: 0 },
      transition: { duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] as const },
    };
  }
  if (world === "women") {
    return {
      initial: { opacity: 0, y: 45, scale: 0.94 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: { duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] as const },
    };
  }
  return {
    initial: { opacity: 0, y: 50, scale: 0.88 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.6, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] as const },
  };
}

function RitualCard({
  service,
  selected,
  world,
  accent,
  index,
  onToggle,
}: {
  service: ServiceItem;
  selected: boolean;
  world: ExperienceWorld;
  accent: string;
  index: number;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  const [rippleKey, setRippleKey] = useState(0);

  const anim = getCardVariants(world, index);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 6,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const handleClick = () => {
    setRippleKey((k) => k + 1);
    onToggle();
  };

  return (
    <motion.div
      initial={anim.initial}
      animate={anim.animate}
      transition={anim.transition}
      style={{ willChange: "transform, opacity", perspective: 1000 }}
    >
      <div
        ref={ref}
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false })}
        style={{
          willChange: "transform",
          transform: tilt.hovered
            ? `perspective(1000px) translateY(-4px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : "perspective(1000px) translateY(0px) rotateX(0deg) rotateY(0deg)",
          borderColor: selected ? accent : undefined,
        }}
        className={`relative group p-5 rounded-2xl border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          selected
            ? "bg-white/[0.08] shadow-xl"
            : "glass-panel border-white/10 hover:border-white/25"
        }`}
      >
        {/* Cursor-tracking aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.hovered ? 0.18 : 0,
            background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, ${accent}, transparent 75%)`,
          }}
        />

        {/* Top glowing border trace */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300"
          style={{
            opacity: tilt.hovered || selected ? 0.9 : 0.25,
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          }}
        />

        <div className="relative z-10 space-y-1.5 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-base font-semibold text-white">
              {service.name}
            </span>
            {service.badge && (
              <span
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border"
                style={{
                  backgroundColor: `${accent}25`,
                  borderColor: `${accent}55`,
                  color: "#E0FBFC",
                }}
              >
                <Sparkles className="w-3 h-3" /> {service.badge}
              </span>
            )}
            {service.popular && !service.badge && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/10 text-white/80">
                Popular
              </span>
            )}
          </div>
          <p className="text-sm text-white/65 leading-relaxed">
            {service.description}
          </p>
          <div className="flex items-center gap-4 pt-1 text-xs text-white/50">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {service.durationMinutes} min
            </span>
            <span>{service.category}</span>
          </div>
        </div>

        <div className="relative z-10 flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
          <span className="text-lg font-semibold text-white">
            PKR {service.price.toLocaleString()}
          </span>

          {/* Morphing + / Check button with ripple shockwave */}
          <div className="relative">
            {rippleKey > 0 && (
              <motion.span
                key={rippleKey}
                initial={{ scale: 0.6, opacity: 0.7 }}
                animate={{ scale: 2.1, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{ backgroundColor: accent }}
              />
            )}
            <motion.div
              animate={{ rotate: selected ? 90 : 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              style={{
                backgroundColor: selected ? accent : "rgba(255,255,255,0.1)",
                color: "#ffffff",
              }}
            >
              {selected ? (
                <Check className="w-4 h-4 -rotate-90" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ServicePicker({
  activeWorld,
  onWorldChange,
  selectedServiceIds,
  onToggleService,
}: ServicePickerProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | "All">("All");

  const currentWorldObj = WORLDS.find((w) => w.id === activeWorld) ?? WORLDS[0];

  const categories = useMemo(() => {
    const cats = Array.from(new Set(SERVICES.map((s) => s.category)));
    return ["All" as const, ...cats];
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return SERVICES;
    return SERVICES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="space-y-5">
      {/* Experience World Tabs with Shared-Layout Sliding Pill */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-full glass-panel border border-white/10 w-fit">
        {WORLDS.map((w) => {
          const active = activeWorld === w.id;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => onWorldChange(w.id)}
              className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                active ? "text-white" : "text-white/65 hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="world-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: w.accent }}
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {w.icon}
                {w.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Category Filter Pills with Shared-Layout Sliding Pill */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                active ? "text-white" : "text-white/65 hover:text-white glass-panel"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="cat-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#904C77] shadow-md shadow-[#904C77]/30"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Service Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeWorld}-${activeCategory}`}
          className="grid grid-cols-1 gap-3"
        >
          {filtered.map((service, idx) => (
            <RitualCard
              key={service.id}
              service={service}
              selected={selectedServiceIds.includes(service.id)}
              world={activeWorld}
              accent={currentWorldObj.accent}
              index={idx}
              onToggle={() => onToggleService(service.id)}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
