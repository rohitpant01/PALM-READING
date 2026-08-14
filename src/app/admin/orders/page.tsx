import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Package, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Manage Orders | Admin Portal',
};

const statusColors: Record<string, string> = {
  payment_pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  processing: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  packed: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  shipped: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  delivered: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  completed: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  failed: "bg-red-500/10 text-red-500 border-red-500/20",
  paid: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
};

const statusLabels: Record<string, string> = {
  payment_pending: "Payment Pending",
  processing: "Processing",
  packed: "Packed",
  shipped: "Shipped",
  delivered: "Delivered",
  completed: "Completed",
  failed: "Failed",
  paid: "Paid",
};

export default async function AdminOrdersPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!profile || profile.role !== 'admin') redirect('/dashboard');

  // Fetch all orders
  const { data: orders } = await supabase
    .from('orders')
    .select(`
      id,
      order_number,
      total,
      status,
      customer_name,
      customer_email,
      created_at,
      order_items ( id )
    `)
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Order Management</h1>
          <p className="text-gray-400">View and manage all customer orders.</p>
        </div>
      </div>

      <div className="bg-black/40 border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-sm font-medium text-gray-400">
                <th className="p-4 font-medium">Order Number</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Customer</th>
                <th className="p-4 font-medium">Total</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {orders?.map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-4">
                    <span className="text-white font-medium">{order.order_number}</span>
                    <p className="text-xs text-gray-500 mt-1">{order.order_items.length} items</p>
                  </td>
                  <td className="p-4">
                    <span className="text-gray-300 text-sm">
                      {format(new Date(order.created_at), 'MMM d, yyyy')}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-gray-300 text-sm block">{order.customer_name}</span>
                    <span className="text-gray-500 text-xs block">{order.customer_email}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-amber-500 font-medium">{formatCurrency(order.total)}</span>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full border ${statusColors[order.status] || 'bg-gray-500/10 text-gray-400 border-gray-500/20'}`}>
                      {statusLabels[order.status] || order.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <Link href={`/admin/orders/${order.id}`}>
                      <Button variant="ghost" size="sm" className="text-amber-500 hover:text-amber-400 hover:bg-amber-500/10">
                        Manage
                        <ExternalLink size={14} className="ml-2" />
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
              {!orders || orders.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    No orders found.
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
