"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { Search, Calendar, Clock, Download, XCircle, RefreshCw, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { TimeSlotPicker } from "@/components/booking/TimeSlotPicker";
import { useBookingStore, SERVICES, STAFF_MEMBERS } from "@/hooks/use-booking-store";
import { ExistingAppointment } from "@/lib/types";
import { generateIcsFile } from "@/lib/ics-generator";
import { useToast } from "@/components/ui/toast";

export default function ManageBookingPage() {
  const {
    appointments,
    hydrated,
    cancelAppointment,
    rescheduleAppointment,
    findAppointment,
  } = useBookingStore();
  const { showToast } = useToast();

  const [query, setQuery] = useState("");
  const [rescheduleTarget, setRescheduleTarget] = useState<ExistingAppointment | null>(null);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState<string | null>(null);

  const displayedAppointments = useMemo(() => {
    if (!hydrated || !query.trim()) return [];
    const q = query.trim().toLowerCase();
    return appointments.filter(
      (a) =>
        a.bookingReference.toLowerCase() === q ||
        a.clientPhone.toLowerCase() === q
    );
  }, [hydrated, query, appointments]);

  const handleCancel = (ref: string) => {
    if (cancelAppointment(ref)) {
      showToast(`Appointment ${ref} cancelled.`, "info");
    }
  };

  const handleConfirmReschedule = () => {
    if (!rescheduleTarget || !newTime) return;
    const updated = rescheduleAppointment(
      rescheduleTarget.bookingReference,
      newDate,
      newTime
    );
    if (updated) {
      showToast(
        `Rescheduled ${updated.bookingReference} to ${updated.date} at ${updated.startTime}.`,
        "success"
      );
      setRescheduleTarget(null);
      setNewTime(null);
    }
  };

  const rescheduleStaff = rescheduleTarget
    ? STAFF_MEMBERS.find((s) => s.id === rescheduleTarget.staffId) ?? null
    : null;

  return (
    <main className="min-h-screen bg-[#131018] text-white">
      <Navbar />

      <div className="max-w-4xl mx-auto pt-28 pb-20 px-4 sm:px-6 space-y-8">
        <div className="space-y-2">
          <span className="text-xs font-medium uppercase tracking-widest text-[#E0FBFC]">
            LEISURE Concierge Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Manage Your Reservations
          </h1>
          <p className="text-white/60 text-sm sm:text-base">
            Enter your exact booking reference code (e.g. BK-1001) or phone number to view your reservation.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter exact reference (BK-1001) or phone..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl glass-panel border border-white/15 text-white placeholder:text-white/35 focus:outline-none focus:border-[#2F9C95] transition-colors text-sm"
          />
        </div>

        {/* Results */}
        <div className="space-y-4">
          {!query.trim() ? (
            <div className="glass-panel rounded-3xl p-10 text-center space-y-4">
              <p className="text-white/60 text-sm">
                For client privacy, reservations are hidden until you enter your booking reference or phone number above.
              </p>
            </div>
          ) : displayedAppointments.length === 0 ? (
            <div className="glass-panel rounded-3xl p-10 text-center space-y-4">
              <p className="text-white/60">No matching reservations found.</p>
              <Link href="/booking">
                <Button>
                  Book New Appointment <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          ) : (
            displayedAppointments.map((appt) => {
              const staff = STAFF_MEMBERS.find((s) => s.id === appt.staffId);
              const apServices = SERVICES.filter((s) => appt.serviceIds.includes(s.id));
              const isCancelled = appt.status === "cancelled";

              return (
                <div
                  key={appt.id}
                  className={`glass-panel rounded-3xl p-6 border transition-all space-y-4 ${
                    isCancelled ? "border-red-500/20 opacity-70" : "border-white/15"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#904C77]/25 text-[#E49AB0] border border-[#904C77]/40">
                        {appt.bookingReference}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                          isCancelled
                            ? "bg-red-500/15 text-red-300 border border-red-500/30"
                            : "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                        }`}
                      >
                        {appt.status}
                      </span>
                    </div>
                    <span className="text-lg font-bold text-white">PKR {appt.totalPrice.toLocaleString()}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-white/80">
                      <Calendar className="w-4 h-4 text-[#2F9C95]" />
                      <span>{appt.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/80">
                      <Clock className="w-4 h-4 text-[#2F9C95]" />
                      <span>
                        {appt.startTime} – {appt.endTime}
                      </span>
                    </div>
                    <div className="text-white/80">
                      Specialist: <span className="font-medium text-white">{staff?.name ?? "Assigned"}</span>
                    </div>
                  </div>

                  <div className="text-xs text-white/60">
                    Services: {apServices.map((s) => s.name).join(", ")}
                  </div>

                  {!isCancelled && (
                    <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/10">
                      {staff && (
                        <Button
                          type="button"
                          variant="glass"
                          size="sm"
                          onClick={() => generateIcsFile(appt, apServices, staff)}
                        >
                          <Download className="w-3.5 h-3.5" /> .ICS
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="glass"
                        size="sm"
                        onClick={() => {
                          setRescheduleTarget(appt);
                          setNewDate(appt.date);
                          setNewTime(null);
                        }}
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Reschedule
                      </Button>
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() => handleCancel(appt.bookingReference)}
                      >
                        <XCircle className="w-3.5 h-3.5" /> Cancel
                      </Button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Reschedule Modal */}
      <Modal
        open={Boolean(rescheduleTarget)}
        onClose={() => setRescheduleTarget(null)}
        title={`Reschedule ${rescheduleTarget?.bookingReference ?? ""}`}
      >
        {rescheduleTarget && rescheduleStaff && (
          <div className="space-y-5">
            <TimeSlotPicker
              staff={rescheduleStaff}
              totalDurationMinutes={rescheduleTarget.totalDurationMinutes}
              existingAppointments={appointments.filter(
                (a) => a.id !== rescheduleTarget.id
              )}
              selectedDate={newDate}
              selectedTime={newTime}
              onSelectDate={(d) => {
                setNewDate(d);
                setNewTime(null);
              }}
              onSelectTime={setNewTime}
            />
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setRescheduleTarget(null)}
              >
                Close
              </Button>
              <Button
                type="button"
                disabled={!newTime}
                onClick={handleConfirmReschedule}
              >
                Confirm New Time
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
