import { createClient } from '@/lib/supabase/server';
import { format } from 'date-fns';
import { CalendarClock, CheckCircle, Clock, XCircle } from 'lucide-react';
import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';

export const metadata = {
  title: 'Dashboard - Bookings | Palm Reading',
};

export default async function DashboardOverviewPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  // Fetch bookings with related service and variant info
  const { data: bookings, error } = await supabase
    .from('bookings')
    .select(`
      id,
      booking_date,
      start_at,
      end_at,
      status,
      services ( name, service_type ),
      service_variants ( name )
    `)
    .eq('user_id', user.id)
    .order('start_at', { ascending: false });

  if (error) {
    console.error('Error fetching bookings:', error);
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><CheckCircle size={12} /> Confirmed</span>;
      case 'pending':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20"><Clock size={12} /> Pending</span>;
      case 'cancelled':
      case 'no_show':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20"><XCircle size={12} /> {status === 'no_show' ? 'No Show' : 'Cancelled'}</span>;
      case 'completed':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20"><CheckCircle size={12} /> Completed</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-500/10 text-gray-400 border border-gray-500/20">{status}</span>;
    }
  };

  const upcomingBookings = bookings?.filter(b => b.status === 'confirmed' || b.status === 'pending') || [];
  const pastBookings = bookings?.filter(b => b.status === 'completed' || b.status === 'cancelled' || b.status === 'no_show') || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Overview</h1>
        <p className="text-gray-400 mt-1">Manage your appointments and access your reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-black/40 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-500/10 rounded-lg text-amber-500">
              <CalendarClock size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-400">Upcoming Sessions</p>
              <p className="text-2xl font-bold text-white">{upcomingBookings.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-white border-b border-white/10 pb-2">Your Bookings</h2>
        
        {!bookings || bookings.length === 0 ? (
          <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10 border-dashed">
            <p className="text-gray-400 mb-4">You have no bookings yet.</p>
            <Link href="/services" className={buttonVariants({ className: "bg-amber-600 hover:bg-amber-700 text-white" })}>
              Book a Service
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-black/40 border border-white/10 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:bg-white/5">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-medium text-white text-lg">
                      {(booking.services as any)?.name}
                    </h3>
                    {getStatusBadge(booking.status)}
                  </div>
                  <p className="text-sm text-gray-400">
                    {(booking.service_variants as any)?.name} • {(booking.services as any)?.service_type}
                  </p>
                  
                  {booking.start_at && (
                    <p className="text-sm text-gray-300 mt-2 flex items-center gap-2">
                      <Clock size={14} className="text-amber-500" />
                      {format(new Date(booking.start_at), 'EEEE, MMMM d, yyyy • h:mm a')}
                    </p>
                  )}
                </div>
                
                <div className="flex gap-2">
                  {(booking.services as any)?.service_type === 'Chat' && (
                    <Link href="/dashboard/readings" className={buttonVariants({ variant: "outline", className: "border-amber-500/50 text-amber-400 hover:bg-amber-500/10 hover:text-amber-300" })}>
                      View Questions
                    </Link>
                  )}
                  {(booking.services as any)?.service_type === 'Report' && (
                    <Link href="/dashboard/reports" className={buttonVariants({ variant: "outline", className: "border-amber-500/50 text-amber-400 hover:bg-amber-500/10 hover:text-amber-300" })}>
                      View Report
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
