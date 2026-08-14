"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteOrderAction } from "@/app/actions/adminOrders";

export function DeleteOrderButton({ orderId }: { orderId: string }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this order? This action cannot be undone.")) {
      return;
    }

    setIsDeleting(true);
    
    const result = await deleteOrderAction(orderId);
    
    if (result.success) {
      router.push("/admin/orders");
    } else {
      alert(result.error || "Failed to delete order");
      setIsDeleting(false);
    }
  };

  return (
    <Button 
      variant="destructive" 
      size="sm" 
      onClick={handleDelete}
      disabled={isDeleting}
      className="gap-2"
    >
      <Trash2 size={16} />
      {isDeleting ? "Deleting..." : "Delete Order"}
    </Button>
  );
}
