import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Package, ExternalLink, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'My Orders | Mystic Journeys',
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

export default async function UserOrdersPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Fetch orders with their items
  const { data: orders } = await supabase
    .from('orders')
    .select(`
      id,
      order_number,
      total,
      status,
      created_at,
      order_items (
        id,
        service_name_snapshot,
        variant_name_snapshot,
        quantity,
        total_price
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">My Orders</h1>
        <p className="text-gray-400">View and track your purchases.</p>
      </div>

      {!orders || orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white/5 border border-white/10 rounded-xl text-center">
          <Package className="w-12 h-12 text-gray-500 mb-4" />
          <h3 className="text-xl font-medium text-white mb-2">No orders found</h3>
          <p className="text-gray-400 mb-6 max-w-sm">
            You haven't placed any orders yet. Discover our collection of crystals and spiritual services.
          </p>
          <div className="flex gap-4">
            <Link href="/crystals">
              <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                Shop Crystals
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline" className="border-amber-500/20 text-amber-500 hover:bg-amber-500/10">
                Book Reading
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div 
              key={order.id} 
              className="bg-black/40 border border-white/10 rounded-xl overflow-hidden hover:border-amber-500/30 transition-colors"
            >
              <div className="p-5 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded bg-white/5 flex items-center justify-center text-gray-400">
                    <Package size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-white flex items-center gap-2">
                      {order.order_number}
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[order.status] || 'bg-gray-500/10 text-gray-400 border-gray-500/20'}`}>
                        {statusLabels[order.status] || order.status}
                      </span>
                    </h3>
                    <p className="text-sm text-gray-400 flex items-center gap-1 mt-1">
                      <Clock size={14} />
                      {format(new Date(order.created_at), 'MMM d, yyyy h:mm a')}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Total Amount</p>
                    <p className="font-medium text-amber-500">{formatCurrency(order.total)}</p>
                  </div>
                  <Link href={`/dashboard/orders/${order.id}`}>
                    <Button variant="outline" size="sm" className="border-amber-500/20 text-amber-500 hover:bg-amber-500/10">
                      View Details
                      <ExternalLink size={14} className="ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
              
              <div className="p-5 bg-white/[0.02]">
                <p className="text-sm text-gray-300 font-medium mb-3">Items in this order:</p>
                <div className="space-y-2">
                  {order.order_items.map((item: any) => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2 text-gray-400">
                        <span className="text-white">{item.quantity}x</span>
                        {item.service_name_snapshot} ({item.variant_name_snapshot})
                      </div>
                      <span className="text-gray-300">{formatCurrency(item.total_price)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
