"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Scissors,
  Crown,
  Sparkles,
  Gem,
  ArrowRight,
} from "lucide-react";

interface SalonCardData {
  id: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  accent: string;
  icon: React.ReactNode;
}

const LEFT_COLUMN_CARDS: SalonCardData[] = [
  {
    id: "men",
    title: "Men",
    description:
      "Tailored scissor cuts, beard sculpting, eucalyptus steam shaves, and revitalizing grooming treatments starting from PKR 8,500.",
    cta: "Explore Men's Services",
    href: "/booking",
    accent: "#2F9C95",
    icon: <Scissors className="w-6 h-6" strokeWidth={1.5} />,
  },
  {
    id: "groom",
    title: "Groom",
    description:
      "Complete pre-wedding grooming packages, bespoke hair styling, royal shaves, and luxury facials starting from PKR 25,000.",
    cta: "Book Groom Package",
    href: "/booking",
    accent: "#FC9E4F",
    icon: <Crown className="w-6 h-6" strokeWidth={1.5} />,
  },
];

const RIGHT_COLUMN_CARDS: SalonCardData[] = [
  {
    id: "women",
    title: "Women",
    description:
      "Precision hair styling, luxury blowouts, custom skin facials, and rejuvenating beauty rituals starting from PKR 12,500.",
    cta: "Explore Women's Services",
    href: "/booking",
    accent: "#E49AB0",
    icon: <Sparkles className="w-6 h-6" strokeWidth={1.5} />,
  },
  {
    id: "bride",
    title: "Bride",
    description:
      "Bespoke bridal makeup, signature hair architecture, pre-bridal glow treatments, and full wedding day prep starting from PKR 45,000.",
    cta: "Book Bridal Consultation",
    href: "/booking",
    accent: "#904C77",
    icon: <Gem className="w-6 h-6" strokeWidth={1.5} />,
  },
];

function SalonCard({
  card,
  index,
}: {
  card: SalonCardData;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 8;
    const rx = (0.5 - py) * 8;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ willChange: "transform, opacity" }}
    >
      <Link href={card.href} className="block group">
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative rounded-3xl p-7 sm:p-8 overflow-hidden bg-white text-[#0a0a0b] shadow-2xl shadow-black/40 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            willChange: "transform",
            transform: tilt.hovered
              ? `perspective(1000px) translateY(-6px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
              : "perspective(1000px) translateY(0px) rotateX(0deg) rotateY(0deg)",
          }}
        >
          {/* Color-coded top accent bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
            style={{ backgroundColor: card.accent }}
          />

          {/* Cursor-tracking soft glow highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.hovered ? 0.16 : 0,
              background: `radial-gradient(circle 240px at ${tilt.gx}% ${tilt.gy}%, ${card.accent}, transparent 75%)`,
            }}
          />

          <div className="relative z-10 flex flex-col justify-between min-h-[220px] gap-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0a0a0b]">
                {card.title}
              </h3>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#0a0a0b]/[0.04] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:rotate-6"
                style={{ color: card.accent }}
              >
                {card.icon}
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#6e6e73] leading-relaxed">
              {card.description}
            </p>

            <div
              className="inline-flex items-center gap-2 text-sm font-semibold"
              style={{ color: card.accent }}
            >
              <span>{card.cta}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[5px]" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function LeisureGrid() {
  return (
    <section className="relative overflow-hidden py-24 px-5 sm:px-8 bg-[#131018]">
      {/* 60fps GPU-composited ambient glowing orbs */}
      <motion.div
        aria-hidden="true"
        animate={{
          transform: [
            "translate3d(0px, 0px, 0px) scale(1)",
            "translate3d(40px, -30px, 0px) scale(1.08)",
            "translate3d(0px, 0px, 0px) scale(1)",
          ],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: "transform" }}
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#904C77]/25 blur-[110px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          transform: [
            "translate3d(0px, 0px, 0px) scale(1)",
            "translate3d(-35px, 25px, 0px) scale(1.06)",
            "translate3d(0px, 0px, 0px) scale(1)",
          ],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: "transform" }}
        className="pointer-events-none absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#2F9C95]/25 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          transform: [
            "translate3d(0px, 0px, 0px) scale(1)",
            "translate3d(25px, 20px, 0px) scale(1.05)",
            "translate3d(0px, 0px, 0px) scale(1)",
          ],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: "transform" }}
        className="pointer-events-none absolute top-1/2 left-1/3 w-72 h-72 rounded-full bg-[#E49AB0]/15 blur-[100px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          transform: [
            "translate3d(0px, 0px, 0px) scale(1)",
            "translate3d(-25px, -20px, 0px) scale(1.07)",
            "translate3d(0px, 0px, 0px) scale(1)",
          ],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: "transform" }}
        className="pointer-events-none absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-[#FC9E4F]/15 blur-[100px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto space-y-12">
        {/* Refined Salon Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase bg-[#E0FBFC]/10 text-[#E0FBFC] border border-[#E0FBFC]/30">
            LEISURE Sanctuary
          </div>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-[0.22em] text-white uppercase">
            LEISURE
          </h2>
          <p className="text-white/65 max-w-xl mx-auto text-sm sm:text-base">
            Curated grooming and bridal sanctuaries crafted for effortless elegance.
          </p>
        </div>

        {/* 2x2 Grid with Column Headers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Men & Groom */}
          <div className="space-y-5">
            <div className="flex items-center justify-between px-1 pb-2 border-b border-white/10">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E0FBFC]">
                Men &amp; Groom
              </span>
              <span className="text-xs text-white/45">Tailored Lounge</span>
            </div>
            <div className="space-y-6">
              {LEFT_COLUMN_CARDS.map((card, i) => (
                <SalonCard key={card.id} card={card} index={i} />
              ))}
            </div>
          </div>

          {/* Right Column: Women & Bride */}
          <div className="space-y-5">
            <div className="flex items-center justify-between px-1 pb-2 border-b border-white/10">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E0FBFC]">
                Women &amp; Bride
              </span>
              <span className="text-xs text-white/45">Couture Sanctuary</span>
            </div>
            <div className="space-y-6">
              {RIGHT_COLUMN_CARDS.map((card, i) => (
                <SalonCard key={card.id} card={card} index={i + 2} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
