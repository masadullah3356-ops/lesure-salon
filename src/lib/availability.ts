import { ExistingAppointment, StaffMember } from "./types";

export function timeToMinutes(timeStr: string): number {
  const [hours, mins] = timeStr.split(":").map(Number);
  return hours * 60 + mins;
}

export function minutesToTime(totalMins: number): string {
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

export function getAvailableSlotsForStaff(
  staff: StaffMember,
  date: string,
  totalDurationMinutes: number,
  existingAppointments: ExistingAppointment[]
): string[] {
  const [y, m, d] = date.split("-").map(Number);
  const dayOfWeek = new Date(y, m - 1, d).getDay();
  if (!staff.workingDays.includes(dayOfWeek) || staff.status !== "active") {
    return [];
  }

  const shiftStartMin = timeToMinutes(staff.shiftStart);
  const shiftEndMin = timeToMinutes(staff.shiftEnd);
  const interval = 15;
  const slots: string[] = [];

  const staffAppts = existingAppointments.filter(
    (a) => a.staffId === staff.id && a.date === date && a.status === "confirmed"
  );

  for (
    let currentStart = shiftStartMin;
    currentStart + totalDurationMinutes <= shiftEndMin;
    currentStart += interval
  ) {
    const currentEnd = currentStart + totalDurationMinutes;

    const overlapsBreak = staff.breakWindows.some((b) => {
      const bStart = timeToMinutes(b.start);
      const bEnd = timeToMinutes(b.end);
      return currentStart < bEnd && currentEnd > bStart;
    });

    if (overlapsBreak) continue;

    const overlapsAppointment = staffAppts.some((appt) => {
      const apptStart = timeToMinutes(appt.startTime);
      const apptEnd = timeToMinutes(appt.endTime) + 15;
      return currentStart < apptEnd && currentEnd > apptStart;
    });

    if (overlapsAppointment) continue;

    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    if (date === todayStr) {
      const nowMin = now.getHours() * 60 + now.getMinutes();
      if (currentStart <= nowMin + 30) continue;
    }

    slots.push(minutesToTime(currentStart));
  }

  return slots;
}
