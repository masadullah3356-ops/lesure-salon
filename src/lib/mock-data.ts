import { ServiceItem, StaffMember, ExistingAppointment } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    id: "serv-1",
    category: "Hair Architecture",
    name: "Couture Precision Cut & Styling",
    description: "Immaculate structure consulting, precision scissor or textured fade styling, and Dyson blow-finish.",
    durationMinutes: 45,
    bufferMinutes: 15,
    price: 12500,
    popular: true,
    badge: "Signature"
  },
  {
    id: "serv-2",
    category: "Grooming & Shaves",
    name: "Royal Hot Lather Straight-Razor Shave",
    description: "Traditional Turkish-style eucalyptus steam towels, warm lather ritual, and surgical precision blade finish.",
    durationMinutes: 35,
    bufferMinutes: 10,
    price: 8500,
    popular: true
  },
  {
    id: "serv-3",
    category: "Skin & Facials",
    name: "Hydra-Glow Glass Skin Facial",
    description: "Vortex-fusion deep exfoliation, painless acid resurfacing, custom antioxidant serum infusion, and LED light therapy.",
    durationMinutes: 60,
    bufferMinutes: 15,
    price: 18000,
    popular: true,
    badge: "Bestseller"
  },
  {
    id: "serv-4",
    category: "Hair Architecture",
    name: "Dimensional Balayage & Gloss Tone",
    description: "Hand-painted sun-kissed lightening, root smudge, bespoke gloss toning, and luxury blowdry.",
    durationMinutes: 150,
    bufferMinutes: 30,
    price: 45000,
  },
  {
    id: "serv-5",
    category: "Spa & Wellness",
    name: "Botanical Aromatherapy Head & Shoulder Ritual",
    description: "Deep pressure point tension release using organic cold-pressed oils and warm herbal compresses.",
    durationMinutes: 45,
    bufferMinutes: 15,
    price: 10000,
  },
  {
    id: "serv-6",
    category: "Signature Packages",
    name: "The LEISURE Flagship Ritual",
    description: "Precision Hair Cut + Hot Razor Shave + Hydra-Glow Facial + Aromatherapy Spa Massage. The absolute ultimate reset.",
    durationMinutes: 150,
    bufferMinutes: 30,
    price: 42000,
    badge: "VIP Package"
  }
];

export const STAFF_MEMBERS: StaffMember[] = [
  {
    id: "staff-1",
    name: "Julian Vance",
    role: "Master Creative Director",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    rating: 4.98,
    reviewCount: 342,
    specialties: ["Precision Architecture", "Razor Shaving", "Styling"],
    serviceIds: ["serv-1", "serv-2", "serv-3", "serv-6"],
    shiftStart: "09:00",
    shiftEnd: "20:00",
    workingDays: [1, 2, 3, 4, 5, 6],
    breakWindows: [{ start: "13:30", end: "14:15" }],
    status: "active"
  },
  {
    id: "staff-2",
    name: "Elena Rostova",
    role: "Senior Color & Esthetics Specialist",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
    rating: 4.99,
    reviewCount: 512,
    specialties: ["Balayage", "HydraFacial", "Color Correction"],
    serviceIds: ["serv-3", "serv-4", "serv-5", "serv-6"],
    shiftStart: "10:00",
    shiftEnd: "19:00",
    workingDays: [2, 3, 4, 5, 6],
    breakWindows: [{ start: "13:30", end: "14:30" }],
    status: "active"
  },
  {
    id: "staff-3",
    name: "Marcus Sterling",
    role: "Senior Grooming Stylist",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    rating: 4.92,
    reviewCount: 218,
    specialties: ["Modern Fades", "Beard Sculpting", "Scalp Rituals"],
    serviceIds: ["serv-1", "serv-2", "serv-5"],
    shiftStart: "10:00",
    shiftEnd: "21:00",
    workingDays: [0, 2, 3, 4, 5],
    breakWindows: [{ start: "14:00", end: "14:45" }],
    status: "active"
  }
];

export const INITIAL_APPOINTMENTS: ExistingAppointment[] = [
  {
    id: "appt-1",
    bookingReference: "BK-1001",
    staffId: "staff-1",
    serviceIds: ["serv-1"],
    date: new Date().toISOString().split("T")[0],
    startTime: "11:00",
    endTime: "11:45",
    totalDurationMinutes: 45,
    totalPrice: 12500,
    clientName: "Shahzad Ahmed",
    clientPhone: "+92 300 1234567",
    clientEmail: "shahzad@example.com",
    notes: "First time visit, prefer low taper fade.",
    status: "confirmed",
    createdAt: new Date().toISOString()
  }
];
