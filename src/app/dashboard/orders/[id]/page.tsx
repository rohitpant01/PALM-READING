import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Package, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  Truck, 
  CreditCard,
  AlertCircle
} from 'lucide-react';
import { format } from 'date-fns';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Order Details | Mystic Journeys',
};

// Define status timeline order
const fulfillmentStages = [
  { id: 'payment_pending', label: 'Order Placed', description: 'We have received your order.' },
  { id: 'processing', label: 'Processing', description: 'Your order is being processed.' },
  { id: 'packed', label: 'Packed', description: 'Items are packed and ready for dispatch.' },
  { id: 'shipped', label: 'Shipped', description: 'Your order is on the way.' },
  { id: 'delivered', label: 'Delivered', description: 'Order has been delivered.' },
];

export default async function OrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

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
    .eq('user_id', user.id)
    .single();

  if (error || !order) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Order Not Found</h2>
        <p className="text-gray-400 mb-6">We couldn't find the order you're looking for.</p>
        <Link href="/dashboard/orders">
          <Button variant="outline" className="border-white/10">Back to Orders</Button>
        </Link>
      </div>
    );
  }

  // Determine current stage index
  const currentStageIndex = fulfillmentStages.findIndex(s => s.id === order.status);
  
  // If status is completed/paid, it's fully done (for services without shipping)
  const isCompleted = order.status === 'completed' || order.status === 'paid' || order.status === 'delivered';
  
  // Is it a physical order? (Check if shipping address exists)
  const isPhysical = !!order.shipping_address_line1;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/orders">
          <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
            <ArrowLeft size={20} />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            Order {order.order_number}
          </h1>
          <p className="text-sm text-gray-400 flex items-center gap-1 mt-1">
            <Clock size={14} />
            Placed on {format(new Date(order.created_at), 'MMMM d, yyyy h:mm a')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Tracking & Items */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Tracking Timeline (Only for physical items or generally tracked items) */}
          {isPhysical && (
            <div className="bg-black/40 border border-white/10 rounded-xl p-6">
              <h2 className="text-lg font-medium text-white mb-6 flex items-center gap-2">
                <Truck size={18} className="text-amber-500" />
                Tracking Status
              </h2>
              
              <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-white/10"></div>
                
                <div className="space-y-8 relative">
                  {fulfillmentStages.map((stage, index) => {
                    const isPast = currentStageIndex >= index;
                    const isCurrent = currentStageIndex === index;
                    
                    return (
                      <div key={stage.id} className="flex gap-4">
                        <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 
                          ${isPast ? 'bg-amber-500 text-black' : 'bg-[#12121A] border-2 border-white/10 text-gray-500'}
                          ${isCurrent ? 'ring-4 ring-amber-500/20' : ''}
                        `}>
                          {isPast ? <CheckCircle2 size={16} /> : <div className="w-2 h-2 rounded-full bg-current"></div>}
                        </div>
                        <div className="pt-1">
                          <p className={`font-medium ${isPast ? 'text-white' : 'text-gray-500'}`}>
                            {stage.label}
                          </p>
                          <p className="text-sm text-gray-400 mt-1">
                            {stage.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Items */}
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
              <p className="text-sm text-white">{order.customer_name}</p>
              <p className="text-sm text-gray-400">{order.customer_email}</p>
              <p className="text-sm text-gray-400">{order.customer_phone}</p>
            </div>

            {isPhysical && (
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
