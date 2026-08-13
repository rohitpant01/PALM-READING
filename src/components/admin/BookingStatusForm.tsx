'use client';

import { useTransition } from 'react';
import { updateBookingStatusAction } from '@/app/actions/admin';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function BookingStatusForm({ bookingId, currentStatus }: { bookingId: string, currentStatus: string }) {
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (newStatus: string) => {
    if (newStatus === currentStatus) return;

    startTransition(async () => {
      const formData = new FormData();
      formData.append('bookingId', bookingId);
      formData.append('status', newStatus);
      await updateBookingStatusAction(formData);
    });
  };

  return (
    <Select defaultValue={currentStatus} onValueChange={handleStatusChange} disabled={isPending}>
      <SelectTrigger className="w-[140px] bg-black/50 border-white/10 text-white h-8 text-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="bg-[#111115] border-white/10 text-white">
        <SelectItem value="pending">Pending</SelectItem>
        <SelectItem value="confirmed">Confirmed</SelectItem>
        <SelectItem value="completed">Completed</SelectItem>
        <SelectItem value="cancelled">Cancelled</SelectItem>
        <SelectItem value="no_show">No Show</SelectItem>
      </SelectContent>
    </Select>
  );
}
