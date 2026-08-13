import { addMinutes, format, getDay, isBefore, isSameDay, parseISO, startOfDay } from "date-fns";
import { createClient } from "@/lib/supabase/server";

export type Slot = {
  startAt: Date;
  endAt: Date;
  status: "available" | "held" | "booked" | "blocked";
};

/**
 * Generates available slots for a given service on a specific date.
 */
export async function getAvailableSlots(serviceId: string, dateStr: string, variantDurationMinutes?: number): Promise<Slot[]> {
  const supabase = await createClient();
  const targetDate = parseISO(dateStr);
  const dayOfWeek = getDay(targetDate); // 0 (Sun) to 6 (Sat)
  
  // 1. Fetch rules for this service on this day of the week
  const { data: fetchedRules, error: rulesError } = await supabase
    .from("availability_rules")
    .select("*")
    .eq("service_id", serviceId)
    .eq("day_of_week", dayOfWeek)
    .eq("is_active", true);

  let rules = fetchedRules;

  if (rulesError || !rules || rules.length === 0) {
    // Fallback if no rules exist in the DB (for development/demo purposes)
    rules = [{
      service_id: serviceId,
      day_of_week: dayOfWeek,
      start_time: "08:00:00",
      end_time: "18:00:00",
      slot_duration_minutes: 30,
      is_active: true
    }];
  }

  // 2. Fetch exceptions for this specific date
  const formattedDate = format(targetDate, "yyyy-MM-dd");
  const { data: exceptions } = await supabase
    .from("availability_exceptions")
    .select("*")
    .eq("service_id", serviceId)
    .eq("exception_date", formattedDate);

  // If there's an exception saying NOT available, return empty
  const isBlockedByException = exceptions?.some(e => !e.is_available);
  if (isBlockedByException) {
    return [];
  }

  // 3. Generate theoretical slots based on rules
  const theoreticalSlots: Slot[] = [];
  for (const rule of rules) {
    // rule.start_time is like "10:00:00"
    const [startHour, startMinute] = rule.start_time.split(':').map(Number);
    const [endHour, endMinute] = rule.end_time.split(':').map(Number);
    
    let currentStartTime = new Date(targetDate);
    currentStartTime.setHours(startHour, startMinute, 0, 0);
    
    const endTime = new Date(targetDate);
    endTime.setHours(endHour, endMinute, 0, 0);

    const duration = variantDurationMinutes || rule.slot_duration_minutes;

    while (isBefore(addMinutes(currentStartTime, duration), endTime) || addMinutes(currentStartTime, duration).getTime() === endTime.getTime()) {
      const slotEnd = addMinutes(currentStartTime, duration);
      
      // Don't generate slots in the past
      if (isBefore(currentStartTime, new Date())) {
        currentStartTime = addMinutes(currentStartTime, duration + 10);
        continue;
      }

      theoreticalSlots.push({
        startAt: new Date(currentStartTime),
        endAt: new Date(slotEnd),
        status: "available",
      });
      
      currentStartTime = addMinutes(currentStartTime, duration + 10);
    }
  }

  // 4. Fetch ALL existing booking slots for this date across ALL services
  //    (the reader can only do one session at a time)
  const startOfDayUtc = startOfDay(targetDate).toISOString();
  const nextDay = addMinutes(startOfDay(targetDate), 24 * 60).toISOString();

  const { data: existingSlots } = await supabase
    .from("booking_slots")
    .select("start_at, end_at, status")
    .gte("start_at", startOfDayUtc)
    .lt("start_at", nextDay)
    .in("status", ["held", "booked"]);

  // Also check the bookings table for confirmed bookings across all services
  const { data: existingBookings } = await supabase
    .from("bookings")
    .select("start_at, end_at, status")
    .gte("start_at", startOfDayUtc)
    .lt("start_at", nextDay)
    .in("status", ["confirmed", "pending"]);

  // Combine both sources of booked times
  const allBookedTimes = [
    ...(existingSlots || []),
    ...(existingBookings || []),
  ];

  // 5. Merge existing slots with theoretical slots
  if (allBookedTimes.length > 0) {
    for (const slot of theoreticalSlots) {
      // Find if this slot overlaps with any existing booking from ANY service
      const existing = allBookedTimes.find(e => {
        const eStart = new Date(e.start_at).getTime();
        const eEnd = new Date(e.end_at).getTime();
        return slot.startAt.getTime() < eEnd && slot.endAt.getTime() > eStart;
      });
      
      if (existing) {
        slot.status = existing.status as Slot["status"];
      }
    }
  }

  return theoreticalSlots;
}
