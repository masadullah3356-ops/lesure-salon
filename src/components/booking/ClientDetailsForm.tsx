"use client";

import React from "react";
import { User, Phone, Mail, MessageSquare, Sparkles } from "lucide-react";

const PREFERENCE_CHIPS = [
  "Quiet Session",
  "Espresso / Matcha",
  "Warm Eucalyptus Towel",
  "Sensitive Skin",
  "First Time Visit",
];

interface ClientDetailsFormProps {
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  notes: string;
  preferences: string[];
  onChange: (field: "clientName" | "clientPhone" | "clientEmail" | "notes", value: string) => void;
  onTogglePreference: (pref: string) => void;
}

export function ClientDetailsForm({
  clientName,
  clientPhone,
  clientEmail,
  notes,
  preferences,
  onChange,
  onTogglePreference,
}: ClientDetailsFormProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-medium text-white/70 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#2f63ff]" /> Full Name *
          </label>
          <input
            type="text"
            required
            value={clientName}
            onChange={(e) => onChange("clientName", e.target.value)}
            placeholder="e.g. Tariq Al-Mansoor"
            className="w-full px-4 py-3 rounded-2xl glass-panel border border-white/15 text-white placeholder:text-white/35 focus:outline-none focus:border-[#2f63ff] transition-colors text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-white/70 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#2f63ff]" /> Mobile Number *
          </label>
          <input
            type="tel"
            required
            value={clientPhone}
            onChange={(e) => onChange("clientPhone", e.target.value)}
            placeholder="+966 50 000 0000"
            className="w-full px-4 py-3 rounded-2xl glass-panel border border-white/15 text-white placeholder:text-white/35 focus:outline-none focus:border-[#2f63ff] transition-colors text-sm"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium text-white/70 flex items-center gap-1.5">
          <Mail className="w-3.5 h-3.5 text-[#2f63ff]" /> Email Address (Optional)
        </label>
        <input
          type="email"
          value={clientEmail}
          onChange={(e) => onChange("clientEmail", e.target.value)}
          placeholder="you@example.com"
          className="w-full px-4 py-3 rounded-2xl glass-panel border border-white/15 text-white placeholder:text-white/35 focus:outline-none focus:border-[#2f63ff] transition-colors text-sm"
        />
      </div>

      <div className="space-y-2.5">
        <label className="text-xs font-medium text-white/70 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#2f63ff]" /> Sanctuary Preferences
        </label>
        <div className="flex flex-wrap gap-2">
          {PREFERENCE_CHIPS.map((chip) => {
            const active = preferences.includes(chip);
            return (
              <button
                key={chip}
                type="button"
                onClick={() => onTogglePreference(chip)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                  active
                    ? "bg-[#0a45ff] border-[#2f63ff] text-white shadow-md shadow-[#0a45ff]/25"
                    : "glass-panel border-white/10 text-white/70 hover:text-white hover:border-white/25"
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium text-white/70 flex items-center gap-1.5">
          <MessageSquare className="w-3.5 h-3.5 text-[#2f63ff]" /> Notes for Your Specialist
        </label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => onChange("notes", e.target.value)}
          placeholder="Any styling preferences, allergies, or arrival notes..."
          className="w-full px-4 py-3 rounded-2xl glass-panel border border-white/15 text-white placeholder:text-white/35 focus:outline-none focus:border-[#2f63ff] transition-colors text-sm resize-none"
        />
      </div>
    </div>
  );
}
