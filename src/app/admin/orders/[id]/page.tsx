import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Package, 
  Clock, 
  MapPin, 
  CreditCard,
  AlertCircle
} from 'lucide-react';
import { format } from 'date-fns';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { OrderStatusUpdater } from '@/components/admin/OrderStatusUpdater';

import { DeleteOrderButton } from '@/components/admin/DeleteOrderButton';

export const metadata = {
  title: 'Order Details | Admin Portal',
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

export default async function AdminOrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!profile || profile.role !== 'admin') redirect('/dashboard');

  const { id } = await params;

  // Fetch order details
  const { data: order, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        id,
        service_name_snapshot,
        variant_name_snapshot,
        quantity,
        unit_price,
        total_price
      )
    `)
    .eq('id', id)
    .single();

  if (error || !order) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Order Not Found</h2>
        <p className="text-gray-400 mb-6">The requested order does not exist.</p>
        <Link href="/admin/orders">
          <Button variant="outline" className="border-white/10">Back to Orders</Button>
        </Link>
      </div>
    );
  }

  const isPhysical = !!order.shipping_address_line1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/orders">
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-3">
              Order {order.order_number}
              <span className={`text-xs px-2.5 py-1 rounded-full border ${statusColors[order.status] || 'bg-gray-500/10 text-gray-400 border-gray-500/20'}`}>
                {statusLabels[order.status] || order.status}
              </span>
            </h1>
            <p className="text-sm text-gray-400 flex items-center gap-1 mt-1">
              <Clock size={14} />
              Placed on {format(new Date(order.created_at), 'MMMM d, yyyy h:mm a')}
            </p>
          </div>
        </div>
        
        {/* Actions Group */}
        <div className="flex items-center gap-4">
          <div className="bg-black/40 p-3 border border-white/10 rounded-xl flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-xs text-gray-400 mb-1">Status</span>
              <OrderStatusUpdater orderId={order.id} currentStatus={order.status} />
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <DeleteOrderButton orderId={order.id} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-black/40 border border-white/10 rounded-xl overflow-hidden">
            <div className="p-5 border-b border-white/5">
              <h2 className="text-lg font-medium text-white flex items-center gap-2">
                <Package size={18} className="text-amber-500" />
                Order Items
              </h2>
            </div>
            <div className="divide-y divide-white/5">
              {order.order_items.map((item: any) => (
                <div key={item.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-medium text-white">{item.service_name_snapshot}</h3>
                    <p className="text-sm text-gray-400 mt-1">Variant: {item.variant_name_snapshot}</p>
                    <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-amber-500">{formatCurrency(item.total_price)}</p>
                    {item.quantity > 1 && (
                      <p className="text-xs text-gray-500">{formatCurrency(item.unit_price)} each</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-black/40 border border-white/10 rounded-xl p-6">
            <h2 className="text-lg font-medium text-white mb-4">Customer Notes</h2>
            {order.notes ? (
              <p className="text-gray-300 text-sm whitespace-pre-wrap">{order.notes}</p>
            ) : (
              <p className="text-gray-500 text-sm italic">No notes provided.</p>
            )}
          </div>
        </div>

        {/* Right Column: Summary & Details */}
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-black/40 border border-white/10 rounded-xl p-6">
            <h2 className="text-lg font-medium text-white mb-4">Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-300">
                <span>Subtotal</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Discount</span>
                <span>-{formatCurrency(order.discount)}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="pt-3 mt-3 border-t border-white/10 flex justify-between items-center">
                <span className="font-medium text-white">Total</span>
                <span className="text-lg font-bold text-amber-500">{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Customer & Shipping Details */}
          <div className="bg-black/40 border border-white/10 rounded-xl p-6 space-y-6">
            <div>
              <h3 className="text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                <CreditCard size={14} className="text-gray-400" />
                Contact Information
              </h3>
              <p className="text-sm text-white font-medium">{order.customer_name}</p>
              <p className="text-sm text-gray-400">{order.customer_email}</p>
              <p className="text-sm text-gray-400">{order.customer_phone || "No phone provided"}</p>
            </div>

            {isPhysical ? (
              <div>
                <h3 className="text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                  <MapPin size={14} className="text-gray-400" />
                  Shipping Address
                </h3>
                <p className="text-sm text-white">{order.shipping_address_line1}</p>
                {order.shipping_address_line2 && <p className="text-sm text-white">{order.shipping_address_line2}</p>}
                <p className="text-sm text-white">
                  {order.shipping_city}, {order.shipping_state} {order.shipping_postal_code}
                </p>
                <p className="text-sm text-white">{order.shipping_country}</p>
              </div>
            ) : (
              <div>
                <h3 className="text-sm font-medium text-gray-300 mb-2 flex items-center gap-2">
                  <Package size={14} className="text-gray-400" />
                  Fulfillment Type
                </h3>
                <p className="text-sm text-white">Digital Delivery / Service</p>
                <p className="text-xs text-gray-500 mt-1">No physical shipping required.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
