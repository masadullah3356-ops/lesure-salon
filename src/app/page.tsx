"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CardDeal, type DealCard } from "@/components/ui/card-deal";
import { LeisureGrid } from "@/components/ui/leisure-grid";
import { Navbar } from "@/components/navigation/Navbar";
import { Sparkles, ArrowRight, Scissors, ShieldCheck, Calendar } from "lucide-react";

export default function LandingPage() {
  const router = useRouter();

  const CARDS: DealCard[] = [
    {
      label: "Hair Architecture: Precision structural cuts, fades, and styling.",
      content: (
        <div className="h-full w-full bg-[var(--deal-bg,#fff)] text-[var(--deal-ink,#0a0a0b)] [container-type:size] flex flex-col justify-between p-[6cqw]">
          <div className="flex items-center justify-between">
            <span className="text-[7cqw] leading-none font-medium tracking-[-0.03em]">
              Hair Architecture
            </span>
            <Scissors className="w-[8cqw] h-[8cqw] text-[var(--deal-ink,#0a0a0b)] opacity-80" />
          </div>
          <span className="max-w-[75%] text-[3.8cqw] leading-[1.3] text-[var(--deal-mute,#6e6e73)]">
            Immaculate consultation, tailored scissor shaping, and razor finish starting from PKR 12,500.
          </span>
          <Link
            className="inline-flex items-center gap-2 text-[3.5cqw] font-semibold underline underline-offset-4"
            href="/booking"
          >
            Explore Services <ArrowRight className="w-[4cqw] h-[4cqw]" />
          </Link>
        </div>
      ),
      onClick: () => router.push("/booking"),
    },
    {
      label: "Grooming & Shaves: Traditional hot lather straight razor rituals.",
      content: (
        <div className="h-full w-full bg-[var(--deal-bg,#fff)] text-[var(--deal-ink,#0a0a0b)] [container-type:size] flex flex-col justify-between p-[6cqw]">
          <div className="flex items-center justify-between">
            <span className="text-[7cqw] leading-none font-medium tracking-[-0.03em]">
              Grooming &amp; Shaves
            </span>
            <Sparkles className="w-[8cqw] h-[8cqw] text-[var(--deal-ink,#0a0a0b)] opacity-80" />
          </div>
          <span className="max-w-[75%] text-[3.8cqw] leading-[1.3] text-[var(--deal-mute,#6e6e73)]">
            Eucalyptus steam towels, warm lather luxury, and surgical blade precision starting from PKR 8,500.
          </span>
          <Link
            className="inline-flex items-center gap-2 text-[3.5cqw] font-semibold underline underline-offset-4"
            href="/booking"
          >
            Book Shave <ArrowRight className="w-[4cqw] h-[4cqw]" />
          </Link>
        </div>
      ),
      onClick: () => router.push("/booking"),
    },
    {
      label: "Skin & Facials: Advanced Hydra-Glow glass skin therapy.",
      content: (
        <div className="h-full w-full bg-[var(--deal-bg,#fff)] text-[var(--deal-ink,#0a0a0b)] [container-type:size] flex flex-col justify-between p-[6cqw]">
          <div className="flex items-center justify-between">
            <span className="text-[7cqw] leading-none font-medium tracking-[-0.03em]">
              Skin &amp; Facials
            </span>
            <ShieldCheck className="w-[8cqw] h-[8cqw] text-[var(--deal-ink,#0a0a0b)] opacity-80" />
          </div>
          <span className="max-w-[75%] text-[3.8cqw] leading-[1.3] text-[var(--deal-mute,#6e6e73)]">
            Vortex-fusion exfoliation, custom serums, and LED light therapy starting from PKR 18,000.
          </span>
          <Link
            className="inline-flex items-center gap-2 text-[3.5cqw] font-semibold underline underline-offset-4"
            href="/booking"
          >
            View Facials <ArrowRight className="w-[4cqw] h-[4cqw]" />
          </Link>
        </div>
      ),
      onClick: () => router.push("/booking"),
    },
    {
      label: "Instant Confirmation: Zero waitlists, live slot locking & calendar sync.",
      content: (
        <div className="h-full w-full bg-[var(--deal-bg,#fff)] text-[var(--deal-ink,#0a0a0b)] [container-type:size] flex flex-col justify-between p-[6cqw]">
          <div className="flex items-center justify-between">
            <span className="text-[7cqw] leading-none font-medium tracking-[-0.03em]">
              Instant Pass
            </span>
            <Calendar className="w-[8cqw] h-[8cqw] text-[var(--deal-ink,#0a0a0b)] opacity-80" />
          </div>
          <span className="max-w-[75%] text-[3.8cqw] leading-[1.3] text-[var(--deal-mute,#6e6e73)]">
            Lock your appointment instantly with PKR pricing, digital pass, and 1-click .ICS export.
          </span>
          <Link
            className="inline-flex items-center gap-2 text-[3.5cqw] font-semibold underline underline-offset-4"
            href="/manage"
          >
            Manage Booking <ArrowRight className="w-[4cqw] h-[4cqw]" />
          </Link>
        </div>
      ),
      onClick: () => router.push("/manage"),
    },
  ];

  return (
    <main className="bg-[#131018] text-white selection:bg-[#904C77] selection:text-white">
      <Navbar />

      {/* 3D Card Deal Hero Section */}
      <CardDeal cards={CARDS} curl={100} tint="#904C77">
        <div className="absolute inset-0 bg-[#131018]" />
        <div
          className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
          style={{
            opacity: "calc(0.08 + var(--form) * 0.92)",
            translate: "0 calc((1 - var(--form)) * 18svh)",
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#E0FBFC_0%,#E49AB0_16%,#904C77_34%,#2F9C95_54%,#1b1420_78%,transparent_96%)]" />
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,rgba(19,16,24,0)_0%,rgba(19,16,24,0.4)_50%,#131018_100%)]"
          style={{ opacity: "clamp(0, (var(--form) - 0.6) * 2.5, 1)" }}
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[6svh] text-center">
          <div>
            <h1
              className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] font-medium tracking-[-0.035em] text-balance"
              style={{
                opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
                translate: "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)",
                filter: "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))",
              }}
            >
              <span className="block">Flagship Grooming &amp; Sanctuary.</span>
              <span className="block text-white/55">Scroll to Deal Your Experience.</span>
            </h1>
          </div>
        </div>
      </CardDeal>

      {/* Leisure Salon 2x2 Grid Section */}
      <LeisureGrid />

      {/* Footer CTA */}
      <section className="flex min-h-[50svh] items-center justify-center px-5 text-center text-white bg-[#131018] border-t border-white/10">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-medium tracking-tight">
            Ready for Your Transformation?
          </h2>
          <p className="text-white/60 text-lg">
            Select your treatments, choose your master specialist, and lock your slot in Pakistani Rupees (PKR) at LESURE.
          </p>
          <div className="pt-4">
            <Link
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#904C77] to-[#FC9E4F] text-white font-medium hover:brightness-110 transition-all shadow-xl shadow-[#904C77]/35 hover:scale-105 inline-block"
              href="/booking"
            >
              Launch Interactive Booking Studio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
