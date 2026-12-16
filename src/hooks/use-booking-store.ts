"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { ExistingAppointment } from "@/lib/types";
import { INITIAL_APPOINTMENTS, SERVICES, STAFF_MEMBERS } from "@/lib/mock-data";
import { minutesToTime, timeToMinutes } from "@/lib/availability";

const STORAGE_KEY = "atelier_cobalt_appointments_v1";

interface BookingContextValue {
  appointments: ExistingAppointment[];
  hydrated: boolean;
  createAppointment: (params: {
    serviceIds: string[];
    staffId: string;
    date: string;
    startTime: string;
    clientName: string;
    clientPhone: string;
    clientEmail?: string;
    notes?: string;
    preferences?: string[];
  }) => ExistingAppointment;
  cancelAppointment: (bookingReference: string) => boolean;
  rescheduleAppointment: (
    bookingReference: string,
    newDate: string,
    newStartTime: string
  ) => ExistingAppointment | null;
  findAppointment: (query: string) => ExistingAppointment[];
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [appointments, setAppointments] = useState<ExistingAppointment[]>(INITIAL_APPOINTMENTS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ExistingAppointment[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAppointments(parsed);
        }
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_APPOINTMENTS));
      }
    } catch {
      // Fallback to initial appointments
    }
    setHydrated(true);
  }, []);

  const persist = useCallback((next: ExistingAppointment[]) => {
    setAppointments(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const createAppointment = useCallback(
    (params: {
      serviceIds: string[];
      staffId: string;
      date: string;
      startTime: string;
      clientName: string;
      clientPhone: string;
      clientEmail?: string;
      notes?: string;
      preferences?: string[];
    }): ExistingAppointment => {
      const selectedServices = SERVICES.filter((s) => params.serviceIds.includes(s.id));
      const totalDurationMinutes = selectedServices.reduce(
        (acc, s) => acc + s.durationMinutes,
        0
      );
      const totalPrice = selectedServices.reduce((acc, s) => acc + s.price, 0);
      const endTime = minutesToTime(
        timeToMinutes(params.startTime) + totalDurationMinutes
      );

      const refNum = Math.floor(1000 + Math.random() * 9000);
      const newAppt: ExistingAppointment = {
        id: `appt-${Date.now()}`,
        bookingReference: `BK-${refNum}`,
        staffId: params.staffId,
        serviceIds: params.serviceIds,
        date: params.date,
        startTime: params.startTime,
        endTime,
        totalDurationMinutes,
        totalPrice,
        clientName: params.clientName,
        clientPhone: params.clientPhone,
        clientEmail: params.clientEmail,
        notes: params.notes,
        preferences: params.preferences,
        status: "confirmed",
        createdAt: new Date().toISOString(),
      };

      const next = [newAppt, ...appointments];
      persist(next);
      return newAppt;
    },
    [appointments, persist]
  );

  const cancelAppointment = useCallback(
    (bookingReference: string): boolean => {
      const idx = appointments.findIndex(
        (a) => a.bookingReference.toUpperCase() === bookingReference.toUpperCase()
      );
      if (idx === -1) return false;
      const next = appointments.map((a, i) =>
        i === idx ? { ...a, status: "cancelled" as const } : a
      );
      persist(next);
      return true;
    },
    [appointments, persist]
  );

  const rescheduleAppointment = useCallback(
    (
      bookingReference: string,
      newDate: string,
      newStartTime: string
    ): ExistingAppointment | null => {
      const target = appointments.find(
        (a) => a.bookingReference.toUpperCase() === bookingReference.toUpperCase()
      );
      if (!target) return null;

      const newEndTime = minutesToTime(
        timeToMinutes(newStartTime) + target.totalDurationMinutes
      );
      const updated: ExistingAppointment = {
        ...target,
        date: newDate,
        startTime: newStartTime,
        endTime: newEndTime,
        status: "confirmed",
      };
      const next = appointments.map((a) =>
        a.id === target.id ? updated : a
      );
      persist(next);
      return updated;
    },
    [appointments, persist]
  );

  const findAppointment = useCallback(
    (query: string): ExistingAppointment[] => {
      const q = query.trim().toLowerCase();
      if (!q) return [];
      return appointments.filter(
        (a) =>
          a.bookingReference.toLowerCase().includes(q) ||
          a.clientPhone.toLowerCase().includes(q) ||
          a.clientName.toLowerCase().includes(q)
      );
    },
    [appointments]
  );

  return React.createElement(
    BookingContext.Provider,
    {
      value: {
        appointments,
        hydrated,
        createAppointment,
        cancelAppointment,
        rescheduleAppointment,
        findAppointment,
      },
    },
    children
  );
}

export function useBookingStore() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBookingStore must be used within a BookingProvider");
  }
  return ctx;
}

export { SERVICES, STAFF_MEMBERS };
