import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  Calendar, 
  MessageSquare, 
  FileText,
  LogOut,
  Users,
  Package
} from 'lucide-react';
import { signOutAction } from '@/app/actions/auth';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Admin Dashboard | Mystic Journeys',
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Check if user is admin
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!profile || profile.role !== 'admin') {
    redirect('/dashboard'); // Not an admin, redirect to customer dashboard
  }

  const navItems = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Orders', href: '/admin/orders', icon: Package },
    { name: 'Users', href: '/admin/users', icon: Users },
    { name: 'Bookings', href: '/admin/bookings', icon: Calendar },
    { name: 'Tarot Chat', href: '/admin/readings', icon: MessageSquare },
    { name: 'Numerology Reports', href: '/admin/reports', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-black/40 border-r border-white/5 flex flex-col shrink-0">
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-8 rounded bg-red-500/20 border border-red-500/50 flex items-center justify-center text-red-500 font-bold">
              A
            </div>
            <div>
              <p className="font-bold text-white tracking-wide">ADMIN PORTAL</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <item.icon size={18} className="text-red-400" />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <form action={signOutAction}>
            <Button
              variant="ghost"
              className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-950/30"
              type="submit"
            >
              <LogOut size={18} className="mr-3" />
              Sign Out
            </Button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
