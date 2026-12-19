"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { Navbar } from "@/components/navigation/Navbar";
import { ServicePicker } from "@/components/booking/ServicePicker";
import { SpecialistGrid } from "@/components/booking/SpecialistGrid";
import { TimeSlotPicker } from "@/components/booking/TimeSlotPicker";
import { ClientDetailsForm } from "@/components/booking/ClientDetailsForm";
import { BookingSummaryBar } from "@/components/booking/BookingSummaryBar";
import { ConfirmationPass } from "@/components/booking/ConfirmationPass";
import { WorldCanvas, type ExperienceWorld } from "@/components/booking/WorldCanvas";
import { SERVICES, STAFF_MEMBERS, useBookingStore } from "@/hooks/use-booking-store";
import { ExistingAppointment } from "@/lib/types";
import { useToast } from "@/components/ui/toast";

const STEPS = [
  { id: 1, title: "Rituals" },
  { id: 2, title: "Specialist" },
  { id: 3, title: "Date & Time" },
  { id: 4, title: "Your Details" },
];

export default function BookingPage() {
  const { appointments, createAppointment } = useBookingStore();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [activeWorld, setActiveWorld] = useState<ExperienceWorld>("men");
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [selectedStaffId, setSelectedStaffId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");

  useEffect(() => {
    setSelectedDate(format(new Date(), "yyyy-MM-dd"));
  }, []);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [preferences, setPreferences] = useState<string[]>([]);
  const [confirmedAppt, setConfirmedAppt] = useState<ExistingAppointment | null>(null);

  const handleToggleService = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setSelectedTime(null);
  };

  const selectedServices = useMemo(
    () => SERVICES.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds]
  );

  const selectedStaff = useMemo(
    () => STAFF_MEMBERS.find((s) => s.id === selectedStaffId) ?? null,
    [selectedStaffId]
  );

  const totalDuration = useMemo(
    () => selectedServices.reduce((acc, s) => acc + s.durationMinutes, 0),
    [selectedServices]
  );

  const canProceed = useMemo(() => {
    if (step === 1) return selectedServiceIds.length > 0;
    if (step === 2) return selectedStaffId !== null;
    if (step === 3) return selectedDate !== "" && selectedTime !== null;
    if (step === 4) return clientName.trim().length >= 2 && clientPhone.trim().length >= 6;
    return false;
  }, [step, selectedServiceIds, selectedStaffId, selectedDate, selectedTime, clientName, clientPhone]);

  const handleNext = () => {
    if (!canProceed) return;
    if (step < 4) {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (!selectedStaffId || !selectedTime) return;
    const appt = createAppointment({
      serviceIds: selectedServiceIds,
      staffId: selectedStaffId,
      date: selectedDate,
      startTime: selectedTime,
      clientName: clientName.trim(),
      clientPhone: clientPhone.trim(),
      clientEmail: clientEmail.trim() || undefined,
      notes: notes.trim() || undefined,
      preferences,
    });
    setConfirmedAppt(appt);
    showToast(`Booking ${appt.bookingReference} confirmed!`, "success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setConfirmedAppt(null);
    setStep(1);
    setSelectedServiceIds([]);
    setSelectedStaffId(null);
    setSelectedTime(null);
    setClientName("");
    setClientPhone("");
    setClientEmail("");
    setNotes("");
    setPreferences([]);
  };

  return (
    <main className="relative bg-[#131018] min-h-screen text-white overflow-x-hidden">
      <WorldCanvas world={activeWorld} />
      <Navbar />
      <div className="relative z-20 pt-28 pb-28 lg:pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {confirmedAppt && selectedStaff ? (
            <ConfirmationPass
              appointment={confirmedAppt}
              services={selectedServices}
              staff={selectedStaff}
              onBookAnother={handleReset}
            />
          ) : (
            <>
              <div className="mb-8 space-y-6">
                <div>
                  <span className="text-xs font-medium uppercase tracking-widest text-[#E0FBFC]">
                    LEISURE Booking Studio
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mt-1">
                    Curate Your Sanctuary Session
                  </h1>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {STEPS.map((s) => {
                    const active = step === s.id;
                    const done = step > s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        disabled={s.id > step}
                        onClick={() => s.id < step && setStep(s.id)}
                        className={`relative flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-medium border transition-colors shrink-0 ${
                          active
                            ? "border-[#E49AB0]/60 text-white"
                            : done
                            ? "bg-white/10 border-white/20 text-white cursor-pointer"
                            : "glass-panel border-white/10 text-white/40 cursor-not-allowed"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="step-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-[#904C77] shadow-md shadow-[#904C77]/30"
                          />
                        )}
                        <span className="relative z-10 w-5 h-5 rounded-full bg-black/25 flex items-center justify-center text-[11px]">
                          {s.id}
                        </span>
                        <span className="relative z-10">{s.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-8"
                    >
                      {step === 1 && (
                        <section className="space-y-3">
                          <h2 className="text-lg font-medium text-white/90">
                            Choose Your Rituals
                          </h2>
                          <ServicePicker
                            activeWorld={activeWorld}
                            onWorldChange={setActiveWorld}
                            selectedServiceIds={selectedServiceIds}
                            onToggleService={handleToggleService}
                          />
                        </section>
                      )}

                      {step === 2 && (
                        <section className="space-y-3">
                          <h2 className="text-lg font-medium text-white/90">
                            Select Your Master Specialist
                          </h2>
                          <SpecialistGrid
                            selectedServiceIds={selectedServiceIds}
                            selectedStaffId={selectedStaffId}
                            onSelectStaff={(id) => {
                              setSelectedStaffId(id);
                              setSelectedTime(null);
                            }}
                          />
                        </section>
                      )}

                      {step === 3 && selectedStaff && (
                        <section className="space-y-3">
                          <h2 className="text-lg font-medium text-white/90">
                            Choose Date &amp; Time
                          </h2>
                          <TimeSlotPicker
                            staff={selectedStaff}
                            totalDurationMinutes={totalDuration}
                            existingAppointments={appointments}
                            selectedDate={selectedDate}
                            selectedTime={selectedTime}
                            onSelectDate={(d) => {
                              setSelectedDate(d);
                              setSelectedTime(null);
                            }}
                            onSelectTime={setSelectedTime}
                          />
                        </section>
                      )}

                      {step === 4 && (
                        <section className="space-y-3">
                          <h2 className="text-lg font-medium text-white/90">
                            Guest Details &amp; Preferences
                          </h2>
                          <ClientDetailsForm
                            clientName={clientName}
                            clientPhone={clientPhone}
                            clientEmail={clientEmail}
                            notes={notes}
                            preferences={preferences}
                            onChange={(field, value) => {
                              if (field === "clientName") setClientName(value);
                              if (field === "clientPhone") setClientPhone(value);
                              if (field === "clientEmail") setClientEmail(value);
                              if (field === "notes") setNotes(value);
                            }}
                            onTogglePreference={(pref) =>
                              setPreferences((prev) =>
                                prev.includes(pref)
                                  ? prev.filter((p) => p !== pref)
                                  : [...prev, pref]
                              )
                            }
                          />
                        </section>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="lg:col-span-4">
                  <BookingSummaryBar
                    selectedServices={selectedServices}
                    selectedStaff={selectedStaff}
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                    step={step}
                    canProceed={canProceed}
                    onNext={handleNext}
                    onBack={() => setStep((s) => Math.max(1, s - 1))}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
