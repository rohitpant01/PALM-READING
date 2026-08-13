import { createClient } from '@/lib/supabase/server';
import { format } from 'date-fns';
import { Calendar } from 'lucide-react';
import { BookingStatusForm } from '@/components/admin/BookingStatusForm';

export const metadata = {
  title: 'Manage Bookings | Admin Dashboard',
};

export default async function AdminBookingsPage() {
  const supabase = await createClient();

  const { data: bookings, error } = await supabase
    .from('bookings')
    .select(`
      id,
      customer_name,
      customer_email,
      customer_phone,
      notes,
      booking_date,
      start_at,
      end_at,
      status,
      services ( name ),
      service_variants ( name ),
      orders ( order_number )
    `)
    .order('start_at', { ascending: true, nullsFirst: false });

  if (error) {
    console.error('Error fetching bookings:', error);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <Calendar className="text-amber-500" /> Manage Bookings
        </h1>
        <p className="text-gray-400 mt-1">View and update customer appointments.</p>
      </div>

      <div className="bg-black/40 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="bg-white/5 text-gray-400 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Service</th>
                <th className="px-6 py-4 font-medium">Date & Time</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Order</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {bookings?.map((booking) => (
                <tr key={booking.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 align-top">
                    <p className="font-medium text-white">{booking.customer_name}</p>
                    <p className="text-xs text-gray-500">{booking.customer_email}</p>
                    <p className="text-xs text-gray-500">{booking.customer_phone}</p>
                    {booking.notes && (
                      <p className="text-xs text-amber-500/80 mt-1 line-clamp-1" title={booking.notes}>
                        Note: {booking.notes}
                      </p>
                    )}
                  </td>
                  <td className="px-6 py-4 align-top">
                    <p className="font-medium text-white">{(booking.services as any)?.name}</p>
                    <p className="text-xs text-gray-500">{(booking.service_variants as any)?.name}</p>
                  </td>
                  <td className="px-6 py-4 align-top">
                    {booking.start_at ? (
                      <>
                        <p className="text-white">{format(new Date(booking.start_at), 'MMM d, yyyy')}</p>
                        <p className="text-xs text-amber-500">{format(new Date(booking.start_at), 'h:mm a')}</p>
                      </>
                    ) : (
                      <span className="text-gray-500">Not Scheduled</span>
                    )}
                  </td>
                  <td className="px-6 py-4 align-top">
                    <BookingStatusForm bookingId={booking.id} currentStatus={booking.status} />
                  </td>
                  <td className="px-6 py-4 align-top">
                    <span className="font-mono text-xs text-gray-400">{(booking.orders as any)?.order_number}</span>
                  </td>
                </tr>
              ))}
              {(!bookings || bookings.length === 0) && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
