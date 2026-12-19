"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { format, parseISO } from "date-fns";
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
  Lock,
  LogOut,
  Phone,
  Mail,
  MessageSquare,
  X,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Button } from "@/components/ui/button";
import { useBookingStore, SERVICES, STAFF_MEMBERS } from "@/hooks/use-booking-store";
import { ExistingAppointment } from "@/lib/types";
import { useToast } from "@/components/ui/toast";

const ADMIN_PASS = "Leisure@$2030";
const AUTH_KEY = "leisure_admin_unlocked_v1";
const EASE = [0.22, 1, 0.36, 1] as const;

type CategoryTab = "All" | "Men" | "Women" | "Bride" | "Groom";

function format12h(time24: string): string {
  const [hStr, mStr] = time24.split(":");
  const h = Number(hStr);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${suffix}`;
}

function formatApptDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), "EEE, MMM d, yyyy");
  } catch {
    return dateStr;
  }
}

function formatCreatedAt(iso: string): string {
  try {
    return format(new Date(iso), "MMM d, yyyy · h:mm a");
  } catch {
    return iso;
  }
}

function inferWorldCategory(appt: ExistingAppointment): Exclude<CategoryTab, "All"> {
  const apServices = SERVICES.filter((s) => appt.serviceIds.includes(s.id));
  const text = apServices.map((s) => `${s.name} ${s.category}`).join(" ").toLowerCase();
  if (text.includes("bridal") || text.includes("bride")) return "Bride";
  if (text.includes("groom") || text.includes("shave") || text.includes("razor")) return "Groom";
  if (text.includes("balayage") || text.includes("hydra") || text.includes("blowout")) return "Women";
  return "Men";
}

export default function AdminPage() {
  const prefersReduced = useReducedMotion();
  const { appointments, hydrated, cancelAppointment } = useBookingStore();
  const { showToast } = useToast();

  const [unlocked, setUnlocked] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<"appointments" | "services">("appointments");
  const [categoryTab, setCategoryTab] = useState<CategoryTab>("All");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "confirmed" | "cancelled">("all");
  const [selectedAppt, setSelectedAppt] = useState<ExistingAppointment | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(AUTH_KEY) === "true") {
        setUnlocked(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASS) {
      setUnlocked(true);
      setAuthError("");
      try {
        sessionStorage.setItem(AUTH_KEY, "true");
      } catch {
        // ignore
      }
      showToast("Admin Hub unlocked.", "success");
    } else {
      setAuthError("Incorrect password. Please try again.");
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setPasswordInput("");
    try {
      sessionStorage.removeItem(AUTH_KEY);
    } catch {
      // ignore
    }
  };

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
      if (categoryTab !== "All" && inferWorldCategory(a) !== categoryTab) return false;
      if (!q) return true;
      return (
        a.bookingReference.toLowerCase().includes(q) ||
        a.clientName.toLowerCase().includes(q) ||
        a.clientPhone.toLowerCase().includes(q) ||
        (a.clientEmail ?? "").toLowerCase().includes(q)
      );
    });
  }, [hydrated, appointments, search, statusFilter, categoryTab]);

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
      if (selectedAppt?.bookingReference === ref) {
        setSelectedAppt((prev) => (prev ? { ...prev, status: "cancelled" } : null));
      }
    }
  };

  if (!unlocked) {
    return (
      <main className="min-h-screen bg-[#131018] text-white flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4 pt-24 pb-12">
          <motion.form
            onSubmit={handleUnlock}
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: EASE }}
            style={{ willChange: "transform, opacity" }}
            className="w-full max-w-md glass-panel rounded-3xl p-8 border border-white/15 shadow-2xl space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#904C77] to-[#2F9C95] flex items-center justify-center shadow-lg shadow-[#904C77]/30">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-[#E0FBFC]">
                  LEISURE Staff Only
                </div>
                <h1 className="text-xl font-semibold text-white">Admin Hub Access</h1>
              </div>
            </div>

            <p className="text-sm text-white/65">
              Enter the staff password to view private client bookings, contact details, and full schedules.
            </p>

            <div className="space-y-2">
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setAuthError("");
                }}
                placeholder="Enter Admin Password"
                autoFocus
                className="w-full px-4 py-3 rounded-2xl glass-panel border border-white/15 text-white placeholder:text-white/35 focus:outline-none focus:border-[#2F9C95] transition-colors text-sm"
              />
              {authError && <p className="text-xs text-red-400">{authError}</p>}
            </div>

            <Button type="submit" className="w-full" size="lg">
              <ShieldCheck className="w-4 h-4" /> Unlock Admin Hub
            </Button>
          </motion.form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#131018] text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto pt-28 pb-20 px-4 sm:px-6 space-y-8">
        {/* Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="space-y-1.5">
            <span className="text-xs font-medium uppercase tracking-widest text-[#E0FBFC]">
              LEISURE Staff Portal
            </span>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Staff Admin Hub
            </h1>
            <p className="text-white/60 text-sm">
              Full private client booking details, timestamps, and service catalog.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 p-1 rounded-full glass-panel border border-white/10">
              {(["appointments", "services"] as const).map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative px-4 py-2 rounded-full text-xs font-semibold capitalize transition-colors cursor-pointer ${
                      active ? "text-white" : "text-white/65 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="admin-main-tab"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full"
                        style={{
                          backgroundColor: tab === "appointments" ? "#904C77" : "#2F9C95",
                        }}
                      />
                    )}
                    <span className="relative z-10">
                      {tab === "appointments"
                        ? `Appointments (${stats.totalAppointments})`
                        : `Services (${stats.servicesCount})`}
                    </span>
                  </button>
                );
              })}
            </div>

            <Button type="button" variant="glass" size="sm" onClick={handleLock}>
              <LogOut className="w-3.5 h-3.5" /> Lock
            </Button>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Confirmed Bookings",
              value: stats.confirmedCount,
              icon: <Calendar className="w-3.5 h-3.5 text-[#2F9C95]" />,
            },
            {
              label: "Confirmed Revenue",
              value: `PKR ${stats.revenue.toLocaleString()}`,
              icon: <Banknote className="w-3.5 h-3.5 text-[#FC9E4F]" />,
            },
            {
              label: "Active Services",
              value: stats.servicesCount,
              icon: <Sparkles className="w-3.5 h-3.5 text-[#E49AB0]" />,
            },
            {
              label: "Specialists",
              value: stats.staffCount,
              icon: <Users className="w-3.5 h-3.5 text-[#E0FBFC]" />,
            },
          ].map((kpi, idx) => (
            <motion.div
              key={kpi.label}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE }}
              style={{ willChange: "transform, opacity" }}
              className="glass-panel rounded-2xl p-5 border border-white/10 space-y-2 hover:border-white/25 transition-colors"
            >
              <div className="text-xs text-white/55 flex items-center gap-1.5">
                {kpi.icon} {kpi.label}
              </div>
              <div className="text-2xl font-bold text-white">{kpi.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Category Tabs + Search */}
        <div className="space-y-4">
          {activeTab === "appointments" && (
            <div className="flex flex-wrap gap-2">
              {(["All", "Men", "Women", "Bride", "Groom"] as const).map((cat) => {
                const active = categoryTab === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryTab(cat)}
                    className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active ? "text-white" : "glass-panel text-white/65 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="admin-cat-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#2F9C95]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  activeTab === "appointments"
                    ? "Search by ref, client name, phone, or email..."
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
        </div>

        {/* Tab Content */}
        {activeTab === "appointments" ? (
          <div className="space-y-3">
            {filteredAppointments.length === 0 ? (
              <div className="glass-panel rounded-3xl p-10 text-center text-white/60 text-sm">
                No appointments match your filter.
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {filteredAppointments.map((appt, idx) => {
                  const staff = STAFF_MEMBERS.find((s) => s.id === appt.staffId);
                  const apServices = SERVICES.filter((s) => appt.serviceIds.includes(s.id));
                  const isCancelled = appt.status === "cancelled";
                  const worldCat = inferWorldCategory(appt);

                  return (
                    <motion.div
                      key={appt.id}
                      layout
                      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.3, delay: idx * 0.04, ease: EASE }}
                      whileHover={prefersReduced ? undefined : { y: -2 }}
                      onClick={() => setSelectedAppt(appt)}
                      style={{ willChange: "transform, opacity" }}
                      className={`glass-panel rounded-2xl p-5 border transition-colors cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-white/30 ${
                        isCancelled ? "border-red-500/20 opacity-70" : "border-white/12"
                      }`}
                    >
                      <div className="space-y-2.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#904C77]/25 text-[#E49AB0] border border-[#904C77]/40">
                            {appt.bookingReference}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#2F9C95]/20 text-[#E0FBFC] border border-[#2F9C95]/35">
                            {worldCat}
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
                          <span className="text-base font-semibold text-white">
                            {appt.clientName}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-white/75">
                          <span className="inline-flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-[#E49AB0]" /> {appt.clientPhone}
                          </span>
                          {appt.clientEmail && (
                            <span className="inline-flex items-center gap-1.5">
                              <Mail className="w-3.5 h-3.5 text-[#E49AB0]" /> {appt.clientEmail}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#2F9C95]" />{" "}
                            {formatApptDate(appt.date)}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#2F9C95]" />{" "}
                            {format12h(appt.startTime)} – {format12h(appt.endTime)}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-white/60">
                          <span>
                            Specialist:{" "}
                            <strong className="text-white">{staff?.name ?? "Unassigned"}</strong>
                          </span>
                          <span>
                            Services: {apServices.map((s) => s.name).join(", ")}
                          </span>
                          <span>Booked: {formatCreatedAt(appt.createdAt)}</span>
                        </div>

                        {appt.notes && (
                          <div className="text-xs text-[#FC9E4F] flex items-center gap-1.5">
                            <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                            <span>Note: {appt.notes}</span>
                          </div>
                        )}
                      </div>

                      <div
                        className="flex items-center justify-between lg:flex-col lg:items-end gap-2 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="text-right">
                          <div className="text-lg font-bold text-white">
                            PKR {appt.totalPrice.toLocaleString()}
                          </div>
                          <div className="text-[11px] text-[#E0FBFC]/70">Pay at Salon</div>
                        </div>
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
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredServices.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04, ease: EASE }}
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
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Animated Slide-Over Detail Drawer */}
      <AnimatePresence>
        {selectedAppt && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAppt(null)}
              className="absolute inset-0 bg-[#131018]/75 backdrop-blur-sm"
            />
            <motion.div
              initial={prefersReduced ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: EASE }}
              style={{ willChange: "transform" }}
              className="relative z-10 w-full max-w-md glass-panel border-l border-white/15 p-6 sm:p-8 overflow-y-auto space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#904C77]/25 text-[#E49AB0] border border-[#904C77]/40">
                  {selectedAppt.bookingReference}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedAppt(null)}
                  className="p-2 rounded-full hover:bg-white/10 text-white/70 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1">
                <h2 className="text-2xl font-semibold text-white">
                  {selectedAppt.clientName}
                </h2>
                <p className="text-sm text-white/60">
                  Booked {formatCreatedAt(selectedAppt.createdAt)}
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="text-xs text-white/50">Contact</div>
                  <div className="text-white">{selectedAppt.clientPhone}</div>
                  {selectedAppt.clientEmail && (
                    <div className="text-white/75">{selectedAppt.clientEmail}</div>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="text-xs text-white/50">Schedule</div>
                  <div className="text-white font-medium">
                    {formatApptDate(selectedAppt.date)}
                  </div>
                  <div className="text-white/80">
                    {format12h(selectedAppt.startTime)} – {format12h(selectedAppt.endTime)} (
                    {selectedAppt.totalDurationMinutes} min)
                  </div>
                </div>

                {selectedAppt.notes && (
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                    <div className="text-xs text-white/50">Client Notes</div>
                    <div className="text-[#FC9E4F]">{selectedAppt.notes}</div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-sm text-white/60">Total</span>
                <span className="text-xl font-bold text-white">
                  PKR {selectedAppt.totalPrice.toLocaleString()}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
