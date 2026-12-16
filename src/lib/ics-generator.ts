import { ExistingAppointment, ServiceItem, StaffMember } from "./types";

export function generateIcsFile(
  appointment: ExistingAppointment,
  services: ServiceItem[],
  staff: StaffMember
): void {
  const serviceNames = services.map((s) => s.name).join(", ");
  const [year, month, day] = appointment.date.split("-").map(Number);
  const [startHour, startMin] = appointment.startTime.split(":").map(Number);
  const [endHour, endMin] = appointment.endTime.split(":").map(Number);

  const startDate = new Date(Date.UTC(year, month - 1, day, startHour, startMin));
  const endDate = new Date(Date.UTC(year, month - 1, day, endHour, endMin));

  const formatDate = (d: Date) =>
    d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//LESURE//Luxury Booking Engine//EN",
    "BEGIN:VEVENT",
    `UID:lesure-${appointment.bookingReference}@lesuresalon.com`,
    `DTSTAMP:${formatDate(new Date())}`,
    `DTSTART:${formatDate(startDate)}`,
    `DTEND:${formatDate(endDate)}`,
    `SUMMARY:LESURE Sanctuary — ${serviceNames}`,
    `DESCRIPTION:Specialist: ${staff.name} (${staff.role}). Services: ${serviceNames}. Total: PKR ${appointment.totalPrice.toLocaleString()}. Ref: ${appointment.bookingReference}`,
    `LOCATION:LESURE Flagship Sanctuary`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `LESURE-${appointment.bookingReference}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}
