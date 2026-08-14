"use server";

import { createClient } from "@/lib/supabase/server";

export async function processCartCheckoutAction(formData: FormData) {
  try {
    const supabase = await createClient();
    
    const cartItemsStr = formData.get("cartItems") as string;
    if (!cartItemsStr) throw new Error("Cart is empty");
    
    const items = JSON.parse(cartItemsStr);
    if (!Array.isArray(items) || items.length === 0) throw new Error("Cart is empty");

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const notes = formData.get("notes") as string;
    const dob = formData.get("dob") as string | null;
    
    // Address fields
    const addressLine1 = formData.get("addressLine1") as string | null;
    const addressLine2 = formData.get("addressLine2") as string | null;
    const city = formData.get("city") as string | null;
    const state = formData.get("state") as string | null;
    const postalCode = formData.get("postalCode") as string | null;
    const country = formData.get("country") as string | null;

    // Calculate total
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderNumber = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Get current user if logged in
    const { data: { user } } = await supabase.auth.getUser();

    // 1. Create Order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        user_id: user?.id,
        order_number: orderNumber,
        subtotal: total,
        total: total,
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        notes: notes,
        status: "payment_pending",
        shipping_address_line1: addressLine1,
        shipping_address_line2: addressLine2,
        shipping_city: city,
        shipping_state: state,
        shipping_postal_code: postalCode,
        shipping_country: country || 'India',
      })
      .select()
      .single();
      
    if (orderError) throw orderError;

    // 2. Process each item
    for (const item of items) {
      if (item.type === "service") {
        await supabase.from("order_items").insert({
          order_id: order.id,
          service_id: item.itemId,
          variant_id: item.variantId,
          service_name_snapshot: item.name,
          variant_name_snapshot: item.variantName,
          unit_price: item.price,
          compare_at_price: item.compareAtPrice,
          total_price: item.price * item.quantity,
          quantity: item.quantity
        });

        if (item.slotId) {
          const { data: slot } = await supabase
            .from("booking_slots")
            .select("*")
            .eq("id", item.slotId)
            .single();
            
          let startAt = null, endAt = null;
          if (slot) {
            startAt = slot.start_at;
            endAt = slot.end_at;
          }

          const { data: booking } = await supabase
            .from("bookings")
            .insert({
              user_id: user?.id,
              order_id: order.id,
              service_id: item.itemId,
              variant_id: item.variantId,
              slot_id: item.slotId,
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
            
          if (booking) {
            await supabase
              .from("booking_slots")
              .update({ status: "booked", booking_id: booking.id })
              .eq("id", item.slotId);
          }
        }

      } else if (item.type === "product") {
        await supabase.from("order_items").insert({
          order_id: order.id,
          product_id: item.itemId,
          product_variant_id: item.variantId,
          service_name_snapshot: item.name,
          variant_name_snapshot: item.variantName,
          unit_price: item.price,
          compare_at_price: item.compareAtPrice,
          total_price: item.price * item.quantity,
          quantity: item.quantity
        });
      }
    }

    // 3. Handle Numerology details if applicable
    const hasNumerology = items.some((item: any) => item.name.toLowerCase().includes("numerology"));
    if (hasNumerology && dob) {
      await supabase.from("numerology_reports").insert({
        user_id: user?.id,
        order_id: order.id,
        customer_name: name,
        date_of_birth: dob,
      });
    }
    
    // 4. Record Payment (Mock COD/Pay Later)
    await supabase.from("payments").insert({
      user_id: user?.id,
      order_id: order.id,
      provider: "cod",
      provider_payment_id: `COD-${Date.now()}`,
      amount: total,
      status: "pending",
    });

    return { success: true, orderId: order.id, orderNumber: order.order_number };

  } catch (error: any) {
    console.error("Cart Checkout error:", error);
    return { success: false, error: error.message || "An error occurred during checkout" };
  }
}
