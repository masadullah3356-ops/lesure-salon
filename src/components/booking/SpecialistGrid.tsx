"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Star, Check, Sparkles } from "lucide-react";
import { StaffMember } from "@/lib/types";
import { STAFF_MEMBERS } from "@/lib/mock-data";

interface SpecialistGridProps {
  selectedServiceIds: string[];
  selectedStaffId: string | null;
  onSelectStaff: (staffId: string) => void;
}

export function SpecialistGrid({
  selectedServiceIds,
  selectedStaffId,
  onSelectStaff,
}: SpecialistGridProps) {
  const eligibleStaff = useMemo(() => {
    return STAFF_MEMBERS.filter((s) => {
      if (selectedServiceIds.length === 0) return true;
      return selectedServiceIds.some((id) => s.serviceIds.includes(id));
    });
  }, [selectedServiceIds]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {eligibleStaff.map((staff: StaffMember) => {
        const selected = selectedStaffId === staff.id;
        return (
          <motion.button
            key={staff.id}
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelectStaff(staff.id)}
            className={`text-left p-5 rounded-3xl border transition-all cursor-pointer flex items-start gap-4 ${
              selected
                ? "bg-[#904C77]/15 border-[#E49AB0]/60 shadow-xl shadow-[#904C77]/20"
                : "glass-panel border-white/10 hover:border-white/25"
            }`}
          >
            <div className="relative shrink-0">
              <img
                src={staff.avatarUrl}
                alt={staff.name}
                className="w-16 h-16 rounded-2xl object-cover border border-white/15"
              />
              {selected && (
                <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#2F9C95] text-white flex items-center justify-center shadow-md">
                  <Check className="w-3.5 h-3.5" />
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-semibold text-white truncate">{staff.name}</h4>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-300 shrink-0">
                  <Star className="w-3.5 h-3.5 fill-amber-300" /> {staff.rating}
                  <span className="text-white/40">({staff.reviewCount})</span>
                </span>
              </div>
              <p className="text-xs text-white/60 mt-0.5 mb-2.5">{staff.role}</p>
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {staff.specialties.slice(0, 3).map((sp) => (
                  <span
                    key={sp}
                    className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/75"
                  >
                    {sp}
                  </span>
                ))}
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300">
                <Sparkles className="w-3 h-3" />
                <span>
                  Shift {staff.shiftStart} – {staff.shiftEnd}
                </span>
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
