import { createClient } from '@/lib/supabase/server';
import { Calendar, MessageSquare, FileText } from 'lucide-react';
import Link from 'next/link';

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  // Get active bookings (pending + confirmed)
  const { count: activeBookings } = await supabase
    .from('bookings')
    .select('*', { count: 'exact', head: true })
    .in('status', ['pending', 'confirmed']);

  // Get unanswered reading questions
  const { count: unansweredQuestions } = await supabase
    .from('reading_questions')
    .select('*', { count: 'exact', head: true })
    .is('answer', null);

  // Get pending numerology reports (status != 'completed' and != 'report_ready')
  const { count: pendingReports } = await supabase
    .from('numerology_reports')
    .select('*', { count: 'exact', head: true })
    .not('status', 'eq', 'report_ready')
    .not('status', 'eq', 'completed');

  const stats = [
    {
      title: 'Active Bookings',
      value: activeBookings || 0,
      icon: Calendar,
      color: 'text-amber-500',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      href: '/admin/bookings',
    },
    {
      title: 'Unanswered Questions',
      value: unansweredQuestions || 0,
      icon: MessageSquare,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      href: '/admin/readings',
    },
    {
      title: 'Pending Reports',
      value: pendingReports || 0,
      icon: FileText,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      href: '/admin/reports',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Admin Overview</h1>
        <p className="text-gray-400 mt-1">Here is what requires your attention today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <div className={`border rounded-2xl p-6 backdrop-blur-sm transition-all hover:bg-white/5 ${stat.border} ${stat.bg}`}>
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${stat.color} bg-black/40`}>
                  <stat.icon size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-300">{stat.title}</p>
                  <p className={`text-3xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
