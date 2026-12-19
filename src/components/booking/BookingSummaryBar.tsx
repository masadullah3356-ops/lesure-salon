"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ArrowRight, ArrowLeft } from "lucide-react";
import { ServiceItem, StaffMember } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface BookingSummaryBarProps {
  selectedServices: ServiceItem[];
  selectedStaff: StaffMember | null;
  selectedDate: string;
  selectedTime: string | null;
  step: number;
  canProceed: boolean;
  onNext: () => void;
  onBack: () => void;
}

function RollingNumber({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const start = display;
    const diff = value - start;
    if (diff === 0) return;
    const duration = 350;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplay(Math.round(start + diff * eased));
      if (elapsed < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export function BookingSummaryBar({
  selectedServices,
  selectedStaff,
  selectedDate,
  selectedTime,
  step,
  canProceed,
  onNext,
  onBack,
}: BookingSummaryBarProps) {
  const totalDuration = selectedServices.reduce((a, s) => a + s.durationMinutes, 0);
  const totalPrice = selectedServices.reduce((a, s) => a + s.price, 0);

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block sticky top-28 glass-panel rounded-3xl p-6 space-y-5 border border-white/15">
        <div>
          <div className="text-xs uppercase tracking-wider text-[#E0FBFC]/70 mb-1">
            Reservation Summary
          </div>
          <h3 className="text-lg font-semibold text-white">Your LEISURE Session</h3>
        </div>

        <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
          {selectedServices.length === 0 ? (
            <p className="text-sm text-white/45">No services selected yet.</p>
          ) : (
            <AnimatePresence initial={false}>
              {selectedServices.map((s) => (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-white/85 truncate pr-2">{s.name}</span>
                  <span className="text-white font-medium shrink-0">
                    PKR {s.price.toLocaleString()}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {selectedStaff && (
          <div className="pt-3 border-t border-white/10 text-sm">
            <div className="text-xs text-white/50">Specialist</div>
            <div className="text-white font-medium">{selectedStaff.name}</div>
          </div>
        )}

        {selectedTime && (
          <div className="pt-3 border-t border-white/10 text-sm">
            <div className="text-xs text-white/50">Schedule</div>
            <div className="text-white font-medium">
              {selectedDate} at {selectedTime}
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <div className="text-xs text-white/60 inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#2F9C95]" />
            <RollingNumber value={totalDuration} suffix=" min" />
          </div>
          <div className="text-xl font-bold text-white">
            <RollingNumber value={totalPrice} prefix="PKR " />
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          {step > 1 && (
            <Button type="button" variant="glass" onClick={onBack} className="flex-1">
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
          )}
          <motion.div
            className="flex-[2]"
            animate={
              canProceed
                ? { scale: [1, 1.02, 1] }
                : { scale: 1 }
            }
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Button
              type="button"
              onClick={onNext}
              disabled={!canProceed}
              className="w-full"
            >
              {step === 4 ? "Confirm Booking" : "Continue"} <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </aside>

      {/* Mobile Bottom Action Sheet */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass-panel border-t border-white/15 px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <div className="text-xs text-white/60">
            {selectedServices.length} service{selectedServices.length === 1 ? "" : "s"} ·{" "}
            <RollingNumber value={totalDuration} suffix=" min" />
          </div>
          <div className="text-base font-bold text-white">
            <RollingNumber value={totalPrice} prefix="PKR " />
          </div>
        </div>
        <div className="flex items-center gap-2">
          {step > 1 && (
            <Button type="button" variant="glass" size="sm" onClick={onBack}>
              Back
            </Button>
          )}
          <Button type="button" size="sm" onClick={onNext} disabled={!canProceed}>
            {step === 4 ? "Confirm" : "Next"} <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </>
  );
}
