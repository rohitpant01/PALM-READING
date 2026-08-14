"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateOrderStatusAction(orderId: string, newStatus: string) {
  try {
    const supabase = await createClient();
    
    // Admin check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Unauthorized");

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (!profile || profile.role !== 'admin') throw new Error("Unauthorized");

    // Update the status
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId);

    if (error) throw error;

    revalidatePath(`/admin/orders/${orderId}`);
    revalidatePath(`/admin/orders`);
    revalidatePath(`/dashboard/orders`);
    revalidatePath(`/dashboard/orders/${orderId}`);

    return { success: true };
  } catch (error: any) {
    console.error("Update order status error:", error);
    return { success: false, error: error.message || "Failed to update order status" };
  }
}

export async function deleteOrderAction(orderId: string) {
  try {
    const supabase = await createClient();
    
    // Admin check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Unauthorized");

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (!profile || profile.role !== 'admin') throw new Error("Unauthorized");

    // First delete associated order items
    const { error: itemsError } = await supabase
      .from('order_items')
      .delete()
      .eq('order_id', orderId);

    if (itemsError) throw itemsError;

    // Delete the order itself
    const { error } = await supabase
      .from('orders')
      .delete()
      .eq('id', orderId);

    if (error) throw error;

    revalidatePath(`/admin/orders`);
    revalidatePath(`/dashboard/orders`);

    return { success: true };
  } catch (error: any) {
    console.error("Delete order error:", error);
    return { success: false, error: error.message || "Failed to delete order" };
  }
}
