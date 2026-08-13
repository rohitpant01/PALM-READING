"use server";

import { getAvailableSlots } from "@/lib/booking/slot-generator";
import { createClient } from "@/lib/supabase/server";

export async function getSlotsAction(serviceId: string, dateStr: string, variantDurationMinutes?: number) {
  try {
    const slots = await getAvailableSlots(serviceId, dateStr, variantDurationMinutes);
    return { success: true, slots };
  } catch (error: any) {
    console.error("Error generating slots:", error);
    return { success: false, error: error.message || "Failed to get slots" };
  }
}

export async function holdSlotAction(
  serviceId: string,
  variantId: string,
  startAt: string,
  endAt: string
) {
  try {
    const supabase = await createClient();

    // Insert a held slot if one does not already exist
    // Constraint `idx_unique_service_slot` protects against race conditions
    const { data: slot, error } = await supabase
      .from("booking_slots")
      .insert({
        service_id: serviceId,
        variant_id: variantId,
        start_at: startAt,
        end_at: endAt,
        status: "held",
      })
      .select()
      .single();

    if (error) {
      if (error.code === '23505') { // Unique violation
        return { success: false, error: "This slot is no longer available. Please select another." };
      }
      throw error;
    }

    return { success: true, slotId: slot.id };
  } catch (error: any) {
    console.error("Error holding slot:", error);
    return { success: false, error: error.message || "Failed to hold slot" };
  }
}
