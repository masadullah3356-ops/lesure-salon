"use client";

import React, { useMemo } from "react";
import { addDays, format } from "date-fns";
import { Calendar, Clock } from "lucide-react";
import { ExistingAppointment, StaffMember } from "@/lib/types";
import { getAvailableSlotsForStaff } from "@/lib/availability";

interface TimeSlotPickerProps {
  staff: StaffMember;
  totalDurationMinutes: number;
  existingAppointments: ExistingAppointment[];
  selectedDate: string;
  selectedTime: string | null;
  onSelectDate: (date: string) => void;
  onSelectTime: (time: string) => void;
}

export function TimeSlotPicker({
  staff,
  totalDurationMinutes,
  existingAppointments,
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
}: TimeSlotPickerProps) {
  const days = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 14 }, (_, i) => {
      const d = addDays(today, i);
      return {
        iso: format(d, "yyyy-MM-dd"),
        dayName: format(d, "EEE"),
        dayNum: format(d, "d"),
        month: format(d, "MMM"),
      };
    });
  }, []);

  const slots = useMemo(
    () =>
      getAvailableSlotsForStaff(
        staff,
        selectedDate,
        totalDurationMinutes || 30,
        existingAppointments
      ),
    [staff, selectedDate, totalDurationMinutes, existingAppointments]
  );

  const grouped = useMemo(() => {
    const morning = slots.filter((s) => Number(s.split(":")[0]) < 12);
    const afternoon = slots.filter(
      (s) => Number(s.split(":")[0]) >= 12 && Number(s.split(":")[0]) < 17
    );
    const evening = slots.filter((s) => Number(s.split(":")[0]) >= 17);
    return { morning, afternoon, evening };
  }, [slots]);

  return (
    <div className="space-y-6">
      {/* 14-Day Strip */}
      <div>
        <div className="flex items-center gap-2 text-xs font-medium text-white/60 uppercase tracking-wider mb-3">
          <Calendar className="w-3.5 h-3.5 text-[#2F9C95]" />
          <span>Select Date (Next 14 Days)</span>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-2">
          {days.map((d) => {
            const active = selectedDate === d.iso;
            return (
              <button
                key={d.iso}
                type="button"
                onClick={() => onSelectDate(d.iso)}
                className={`shrink-0 w-16 py-3 rounded-2xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                  active
                    ? "bg-[#904C77] border-[#E49AB0]/60 text-white shadow-lg shadow-[#904C77]/35"
                    : "glass-panel border-white/10 text-white/75 hover:border-white/25"
                }`}
              >
                <span className="text-[11px] opacity-75">{d.dayName}</span>
                <span className="text-lg font-semibold leading-tight">{d.dayNum}</span>
                <span className="text-[10px] opacity-60">{d.month}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Slots */}
      <div>
        <div className="flex items-center gap-2 text-xs font-medium text-white/60 uppercase tracking-wider mb-3">
          <Clock className="w-3.5 h-3.5 text-[#2F9C95]" />
          <span>Available Times for {staff.name}</span>
        </div>

        {slots.length === 0 ? (
          <div className="glass-panel rounded-2xl p-6 text-center text-sm text-white/60">
            No available slots on this date for the selected duration. Please try another day.
          </div>
        ) : (
          <div className="space-y-4">
            {(
              [
                ["Morning", grouped.morning],
                ["Afternoon", grouped.afternoon],
                ["Evening", grouped.evening],
              ] as const
            ).map(([label, list]) =>
              list.length > 0 ? (
                <div key={label} className="space-y-2">
                  <div className="text-xs text-white/50 font-medium">{label}</div>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {list.map((time) => {
                      const active = selectedTime === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => onSelectTime(time)}
                          className={`py-2.5 px-3 rounded-xl text-sm font-medium border transition-all cursor-pointer ${
                            active
                              ? "bg-[#2F9C95] border-[#E0FBFC]/50 text-white shadow-md shadow-[#2F9C95]/30"
                              : "glass-panel border-white/10 text-white/80 hover:border-white/30"
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null
            )}
          </div>
        )}
      </div>
    </div>
  );
}
