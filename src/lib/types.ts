export type ServiceCategory =
  | "Hair Architecture"
  | "Grooming & Shaves"
  | "Skin & Facials"
  | "Spa & Wellness"
  | "Signature Packages";

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  name: string;
  description: string;
  durationMinutes: number;
  bufferMinutes: number;
  price: number; // Denominated in PKR
  popular?: boolean;
  badge?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  rating: number;
  reviewCount: number;
  specialties: string[];
  serviceIds: string[];
  shiftStart: string;
  shiftEnd: string;
  workingDays: number[];
  breakWindows: { start: string; end: string }[];
  status: "active" | "on_leave" | "off_duty";
}

export interface ExistingAppointment {
  id: string;
  bookingReference: string;
  staffId: string;
  serviceIds: string[];
  date: string;
  startTime: string;
  endTime: string;
  totalDurationMinutes: number;
  totalPrice: number; // PKR
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  notes?: string;
  preferences?: string[];
  status: "confirmed" | "pending" | "cancelled" | "completed";
  createdAt: string;
}
