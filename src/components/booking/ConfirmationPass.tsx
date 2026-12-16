"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { Calendar, Clock, Download, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import { ExistingAppointment, ServiceItem, StaffMember } from "@/lib/types";
import { generateIcsFile } from "@/lib/ics-generator";
import { Button } from "@/components/ui/button";

interface ConfirmationPassProps {
  appointment: ExistingAppointment;
  services: ServiceItem[];
  staff: StaffMember;
  onBookAnother: () => void;
}

export function ConfirmationPass({
  appointment,
  services,
  staff,
  onBookAnother,
}: ConfirmationPassProps) {
  useEffect(() => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#904C77", "#2F9C95", "#E49AB0", "#FC9E4F", "#E0FBFC"],
    });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-2xl mx-auto"
    >
      <div className="glass-panel rounded-3xl overflow-hidden border border-[#904C77]/45 shadow-2xl shadow-[#904C77]/20">
        {/* Top Pass Header */}
        <div className="bg-gradient-to-r from-[#904C77] to-[#2F9C95] p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-white/85">
              <CheckCircle2 className="w-4 h-4" /> Confirmed Sanctuary Pass
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {appointment.bookingReference}
            </h2>
          </div>
          <div className="text-left sm:text-right">
            <div className="text-xs text-white/75">Total Investment</div>
            <div className="text-2xl font-bold">PKR {appointment.totalPrice.toLocaleString()}</div>
          </div>
        </div>

        {/* Pass Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <div className="text-xs text-white/50 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#2F9C95]" /> Date
              </div>
              <div className="text-base font-semibold text-white">{appointment.date}</div>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
              <div className="text-xs text-white/50 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#2F9C95]" /> Time Window
              </div>
              <div className="text-base font-semibold text-white">
                {appointment.startTime} – {appointment.endTime} ({appointment.totalDurationMinutes} min)
              </div>
            </div>
          </div>

          {/* Specialist */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
            <img
              src={staff.avatarUrl}
              alt={staff.name}
              className="w-12 h-12 rounded-xl object-cover border border-white/15"
            />
            <div>
              <div className="text-xs text-white/50">Your Specialist</div>
              <div className="font-semibold text-white">{staff.name}</div>
              <div className="text-xs text-white/60">{staff.role}</div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-white/50 uppercase tracking-wider">
              Selected Rituals
            </div>
            <div className="space-y-2">
              {services.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between text-sm py-2 border-b border-white/10 last:border-0"
                >
                  <span className="text-white flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#FC9E4F]" /> {s.name}
                  </span>
                  <span className="text-white/70">PKR {s.price.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              type="button"
              onClick={() => generateIcsFile(appointment, services, staff)}
              size="lg"
            >
              <Download className="w-4 h-4" /> Add to Calendar (.ICS)
            </Button>
            <Link href="/manage">
              <Button type="button" variant="glass" size="lg">
                Manage Booking <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Button type="button" variant="ghost" onClick={onBookAnother}>
              Book Another
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
