"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck2 } from "lucide-react";
import { useBookingStore } from "@/hooks/use-booking-store";

export function Navbar() {
  const pathname = usePathname();
  const { appointments, hydrated } = useBookingStore();
  const activeCount = hydrated
    ? appointments.filter((a) => a.status === "confirmed").length
    : 0;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/10 px-6 py-4 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-3 group">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#904C77] to-[#2F9C95] flex items-center justify-center font-bold text-white shadow-lg shadow-[#904C77]/35 group-hover:scale-105 transition-transform">
          L
        </div>
        <span className="font-bold tracking-[0.22em] text-lg text-white uppercase">
          LEISURE
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm text-white/75">
        <Link
          className={`hover:text-white transition-colors ${
            pathname === "/booking" ? "text-white font-medium" : ""
          }`}
          href="/booking"
        >
          Services &amp; Booking
        </Link>
        <Link
          className={`hover:text-white transition-colors inline-flex items-center gap-2 ${
            pathname === "/manage" ? "text-white font-medium" : ""
          }`}
          href="/manage"
        >
          <span>Manage Reservation</span>
          {activeCount > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] bg-[#2F9C95]/20 text-[#E0FBFC] border border-[#2F9C95]/45">
              <CalendarCheck2 className="w-3 h-3 text-[#2F9C95]" />
              {activeCount}
            </span>
          )}
        </Link>
        <Link
          className={`hover:text-white transition-colors ${
            pathname === "/admin" ? "text-white font-medium" : ""
          }`}
          href="/admin"
        >
          Staff Admin
        </Link>
      </div>

      <Link
        className="bg-gradient-to-r from-[#904C77] to-[#FC9E4F] hover:brightness-110 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg shadow-[#904C77]/30 hover:scale-105 active:scale-95"
        href="/booking"
      >
        Book Appointment
      </Link>
    </nav>
  );
}
