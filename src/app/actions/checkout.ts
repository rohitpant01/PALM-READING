"use server";

import { createClient } from "@/lib/supabase/server";

export async function processCheckoutAction(formData: FormData) {
  try {
    const supabase = await createClient();
    
    const serviceId = formData.get("serviceId") as string;
    const variantId = formData.get("variantId") as string;
    const slotId = formData.get("slotId") as string | null;
    
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const notes = formData.get("notes") as string;
    const dob = formData.get("dob") as string | null; // For numerology
    
    // 1. Fetch variant and service details
    const { data: variant, error: variantError } = await supabase
      .from("service_variants")
      .select("*, service:services(*)")
      .eq("id", variantId)
      .single();
      
    if (variantError || !variant) throw new Error("Invalid service variant");

    // Start a transaction-like sequence (using RPC ideally, but for now we'll do sequential)
    // To ensure consistency, we should create an order first
    const orderNumber = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        order_number: orderNumber,
        subtotal: variant.current_price,
        total: variant.current_price,
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        notes: notes,
        status: "paid", // Simulating payment success
      })
      .select()
      .single();
      
    if (orderError) throw orderError;

    // 2. Create Order Item
    await supabase.from("order_items").insert({
      order_id: order.id,
      service_id: serviceId,
      variant_id: variantId,
      service_name_snapshot: variant.service.name,
      variant_name_snapshot: variant.name,
      unit_price: variant.current_price,
      compare_at_price: variant.compare_at_price,
      total_price: variant.current_price,
    });

    // 3. Handle Numerology details if applicable
    if (variant.service.service_type === "numerology" && dob) {
      await supabase.from("numerology_reports").insert({
        order_id: order.id,
        customer_name: name,
        date_of_birth: dob,
      });
    }

    // 4. Create Booking
    let startAt = null;
    let endAt = null;
    
    if (slotId) {
      const { data: slot } = await supabase
        .from("booking_slots")
        .select("*")
        .eq("id", slotId)
        .single();
        
      if (slot) {
        startAt = slot.start_at;
        endAt = slot.end_at;
      }
    }

    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .insert({
        order_id: order.id,
        service_id: serviceId,
        variant_id: variantId,
        slot_id: slotId,
        booking_date: startAt ? new Date(startAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        start_at: startAt,
        end_at: endAt,
        status: "confirmed",
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        notes: notes,
      })
      .select()
      .single();
      
    if (bookingError) throw bookingError;

    // 5. Update slot to booked
    if (slotId) {
      await supabase
        .from("booking_slots")
        .update({ status: "booked", booking_id: booking.id })
        .eq("id", slotId);
    }
    
    // 6. Record Payment (Mock)
    await supabase.from("payments").insert({
      order_id: order.id,
      provider: "mock",
      provider_payment_id: `MOCK-${Date.now()}`,
      amount: variant.current_price,
      status: "paid",
      paid_at: new Date().toISOString(),
    });

    return { success: true, orderId: order.id, orderNumber: order.order_number };

  } catch (error: any) {
    console.error("Checkout error:", error);
    return { success: false, error: error.message || "An error occurred during checkout" };
  }
}
