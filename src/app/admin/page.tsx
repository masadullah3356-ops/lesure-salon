"use client";

import React, { useMemo, useState } from "react";
import {
  Calendar,
  Clock,
  Users,
  Sparkles,
  Search,
  CheckCircle2,
  XCircle,
  Banknote,
  Scissors,
} from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Button } from "@/components/ui/button";
import { useBookingStore, SERVICES, STAFF_MEMBERS } from "@/hooks/use-booking-store";
import { useToast } from "@/components/ui/toast";

export default function AdminPage() {
  const { appointments, hydrated, cancelAppointment } = useBookingStore();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<"appointments" | "services">("appointments");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "confirmed" | "cancelled">("all");

  const stats = useMemo(() => {
    const confirmed = appointments.filter((a) => a.status === "confirmed");
    const revenue = confirmed.reduce((sum, a) => sum + a.totalPrice, 0);
    return {
      totalAppointments: appointments.length,
      confirmedCount: confirmed.length,
      revenue,
      servicesCount: SERVICES.length,
      staffCount: STAFF_MEMBERS.length,
    };
  }, [appointments]);

  const filteredAppointments = useMemo(() => {
    if (!hydrated) return [];
    const q = search.trim().toLowerCase();
    return appointments.filter((a) => {
      if (statusFilter !== "all" && a.status !== statusFilter) return false;
      if (!q) return true;
      return (
        a.bookingReference.toLowerCase().includes(q) ||
        a.clientName.toLowerCase().includes(q) ||
        a.clientPhone.toLowerCase().includes(q)
      );
    });
  }, [hydrated, appointments, search, statusFilter]);

  const filteredServices = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SERVICES;
    return SERVICES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
  }, [search]);

  const handleCancel = (ref: string) => {
    if (cancelAppointment(ref)) {
      showToast(`Appointment ${ref} marked as cancelled.`, "info");
    }
  };

  return (
    <main className="min-h-screen bg-[#131018] text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto pt-28 pb-20 px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-medium uppercase tracking-widest text-[#E0FBFC]">
              LEISURE Staff Portal
            </span>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Staff Admin Dashboard
            </h1>
            <p className="text-white/60 text-sm">
              View all client appointments, specialist assignments, and the complete service catalog.
            </p>
          </div>

          <div className="flex items-center gap-2 p-1 rounded-full glass-panel border border-white/10 w-fit">
            <button
              type="button"
              onClick={() => setActiveTab("appointments")}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "appointments"
                  ? "bg-[#904C77] text-white shadow-md shadow-[#904C77]/30"
                  : "text-white/65 hover:text-white"
              }`}
            >
              Appointments ({stats.totalAppointments})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("services")}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "services"
                  ? "bg-[#2F9C95] text-white shadow-md shadow-[#2F9C95]/30"
                  : "text-white/65 hover:text-white"
              }`}
            >
              Services ({stats.servicesCount})
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-2">
            <div className="text-xs text-white/55 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#2F9C95]" /> Confirmed Bookings
            </div>
            <div className="text-2xl font-bold text-white">{stats.confirmedCount}</div>
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-2">
            <div className="text-xs text-white/55 flex items-center gap-1.5">
              <Banknote className="w-3.5 h-3.5 text-[#FC9E4F]" /> Confirmed Revenue
            </div>
            <div className="text-2xl font-bold text-white">
              PKR {stats.revenue.toLocaleString()}
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-2">
            <div className="text-xs text-white/55 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E49AB0]" /> Active Services
            </div>
            <div className="text-2xl font-bold text-white">{stats.servicesCount}</div>
          </div>

          <div className="glass-panel rounded-2xl p-5 border border-white/10 space-y-2">
            <div className="text-xs text-white/55 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#E0FBFC]" /> Specialists
            </div>
            <div className="text-2xl font-bold text-white">{stats.staffCount}</div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                activeTab === "appointments"
                  ? "Search appointments by ref, client name, or phone..."
                  : "Search services by name or category..."
              }
              className="w-full pl-11 pr-4 py-3 rounded-2xl glass-panel border border-white/15 text-white placeholder:text-white/35 focus:outline-none focus:border-[#2F9C95] transition-colors text-sm"
            />
          </div>

          {activeTab === "appointments" && (
            <div className="flex items-center gap-2">
              {(["all", "confirmed", "cancelled"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-medium capitalize border transition-all cursor-pointer ${
                    statusFilter === st
                      ? "bg-[#904C77] border-[#E49AB0]/50 text-white"
                      : "glass-panel border-white/10 text-white/65 hover:text-white"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tab Content */}
        {activeTab === "appointments" ? (
          <div className="space-y-3">
            {filteredAppointments.length === 0 ? (
              <div className="glass-panel rounded-3xl p-10 text-center text-white/60 text-sm">
                No appointments match your filter.
              </div>
            ) : (
              filteredAppointments.map((appt) => {
                const staff = STAFF_MEMBERS.find((s) => s.id === appt.staffId);
                const apServices = SERVICES.filter((s) => appt.serviceIds.includes(s.id));
                const isCancelled = appt.status === "cancelled";

                return (
                  <div
                    key={appt.id}
                    className={`glass-panel rounded-2xl p-5 border transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                      isCancelled ? "border-red-500/20 opacity-65" : "border-white/12"
                    }`}
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#904C77]/25 text-[#E49AB0] border border-[#904C77]/40">
                          {appt.bookingReference}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                            isCancelled
                              ? "bg-red-500/15 text-red-300 border border-red-500/30"
                              : "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                          }`}
                        >
                          {isCancelled ? (
                            <XCircle className="w-3 h-3" />
                          ) : (
                            <CheckCircle2 className="w-3 h-3" />
                          )}
                          {appt.status}
                        </span>
                        <span className="text-sm font-semibold text-white">
                          {appt.clientName}
                        </span>
                        <span className="text-xs text-white/50">{appt.clientPhone}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-white/75">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#2F9C95]" /> {appt.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#2F9C95]" /> {appt.startTime} – {appt.endTime} ({appt.totalDurationMinutes} min)
                        </span>
                        <span>
                          Specialist:{" "}
                          <strong className="text-white">{staff?.name ?? "Unassigned"}</strong>
                        </span>
                      </div>

                      <div className="text-xs text-white/60">
                        Services: {apServices.map((s) => s.name).join(", ")}
                      </div>
                    </div>

                    <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
                      <span className="text-lg font-bold text-white">
                        PKR {appt.totalPrice.toLocaleString()}
                      </span>
                      {!isCancelled && (
                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          onClick={() => handleCancel(appt.bookingReference)}
                        >
                          <XCircle className="w-3.5 h-3.5" /> Cancel
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="glass-panel rounded-2xl p-5 border border-white/12 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#E0FBFC]">
                      {service.category}
                    </span>
                    {service.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#904C77]/25 text-[#E49AB0] border border-[#904C77]/40">
                        {service.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-[#2F9C95] shrink-0" />
                    {service.name}
                  </h3>
                  <p className="text-xs text-white/65 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-sm">
                  <span className="text-xs text-white/55">
                    {service.durationMinutes} min (+{service.bufferMinutes}m buffer)
                  </span>
                  <span className="font-bold text-white">
                    PKR {service.price.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
