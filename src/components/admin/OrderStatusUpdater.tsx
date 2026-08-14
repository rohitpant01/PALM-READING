"use client";

import { useState, useTransition } from "react";
import { updateOrderStatusAction } from "@/app/actions/adminOrders";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

const allStatuses = [
  { id: "payment_pending", label: "Payment Pending" },
  { id: "paid", label: "Paid" },
  { id: "processing", label: "Processing" },
  { id: "packed", label: "Packed" },
  { id: "shipped", label: "Shipped" },
  { id: "delivered", label: "Delivered" },
  { id: "completed", label: "Completed" },
  { id: "failed", label: "Failed" },
];

export function OrderStatusUpdater({ orderId, currentStatus }: { orderId: string, currentStatus: string }) {
  const [status, setStatus] = useState(currentStatus);
  const [isPending, startTransition] = useTransition();

  const handleUpdate = () => {
    if (status === currentStatus) return;
    
    startTransition(async () => {
      const result = await updateOrderStatusAction(orderId, status);
      if (result.success) {
        alert("Order status updated successfully.");
      } else {
        alert(result.error || "Failed to update status.");
        setStatus(currentStatus); // revert
      }
    });
  };

  return (
    <div className="flex items-center gap-3">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        disabled={isPending}
        className="bg-black border border-white/10 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:border-amber-500 transition-colors"
      >
        {allStatuses.map((s) => (
          <option key={s.id} value={s.id}>{s.label}</option>
        ))}
      </select>
      <Button 
        onClick={handleUpdate} 
        disabled={isPending || status === currentStatus}
        className="bg-amber-600 hover:bg-amber-700 text-white"
      >
        {isPending ? <Loader2 size={16} className="animate-spin" /> : "Update Status"}
      </Button>
    </div>
  );
}
