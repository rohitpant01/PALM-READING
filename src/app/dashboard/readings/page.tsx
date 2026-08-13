import { createClient } from '@/lib/supabase/server';
import { MessageSquare, AlertCircle } from 'lucide-react';
import { QuestionForm } from '@/components/dashboard/QuestionForm';

export const metadata = {
  title: 'My Readings | Dashboard',
};

export default async function ReadingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  // We need to find all orders where the user bought a Chat service.
  // order_items joins with services to filter by service_type = 'Chat'
  // order_items -> orders -> user_id
  const { data: chatOrders, error } = await supabase
    .from('orders')
    .select(`
      id,
      order_number,
      created_at,
      status,
      order_items!inner (
        quantity,
        variant_name_snapshot,
        services!inner (
          service_type
        )
      ),
      reading_questions (
        id,
        question_number,
        question_text,
        answer,
        answered_at
      )
    `)
    .eq('user_id', user.id)
    .eq('order_items.services.service_type', 'Chat')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching chat orders:', error);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <MessageSquare className="text-amber-500" /> My Readings
        </h1>
        <p className="text-gray-400 mt-1">Submit your questions for Tarot Chat readings and view answers.</p>
      </div>

      {!chatOrders || chatOrders.length === 0 ? (
        <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10 border-dashed">
          <p className="text-gray-400">You don't have any Tarot Chat readings yet.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {chatOrders.map((order: any) => {
            // Determine how many questions they are allowed to ask based on variant name snapshot or quantity
            // e.g. "3 Questions" -> 3. "10 Questions" -> 10.
            // If they bought quantity=1 of "3 Questions", they get 3.
            // We'll parse it simply: if variant name has a number, use it. Else fallback to quantity.
            const variantName = order.order_items[0].variant_name_snapshot;
            const match = variantName.match(/(\d+)\s*Question/i);
            const totalQuestionsAllowed = match ? parseInt(match[1], 10) : order.order_items[0].quantity;

            const questions = order.reading_questions || [];

            return (
              <div key={order.id} className="bg-black/40 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex justify-between items-start border-b border-white/10 pb-4 mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">Order {order.order_number}</h3>
                    <p className="text-sm text-gray-400 mt-1">
                      {variantName} • {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="px-3 py-1 bg-amber-500/10 text-amber-500 rounded-full text-xs font-medium border border-amber-500/20">
                    {order.status}
                  </div>
                </div>

                <div className="space-y-6">
                  {Array.from({ length: totalQuestionsAllowed }).map((_, index) => {
                    const qNumber = index + 1;
                    const existingQ = questions.find((q: any) => q.question_number === qNumber);

                    return (
                      <div key={qNumber} className="bg-white/5 border border-white/10 rounded-xl p-5">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-medium text-amber-500">Question {qNumber}</h4>
                          {existingQ?.answer ? (
                            <span className="text-xs font-medium text-emerald-400 flex items-center gap-1 bg-emerald-400/10 px-2 py-1 rounded">
                              Answered
                            </span>
                          ) : existingQ ? (
                            <span className="text-xs font-medium text-blue-400 flex items-center gap-1 bg-blue-400/10 px-2 py-1 rounded">
                              Submitted
                            </span>
                          ) : (
                            <span className="text-xs font-medium text-gray-400 flex items-center gap-1 bg-gray-400/10 px-2 py-1 rounded">
                              Not Submitted
                            </span>
                          )}
                        </div>

                        {existingQ?.answer ? (
                          <div className="space-y-4">
                            <div>
                              <p className="text-sm text-gray-500 mb-1">Your Question:</p>
                              <p className="text-gray-300 italic">"{existingQ.question_text}"</p>
                            </div>
                            <div className="bg-amber-500/5 p-4 rounded-lg border border-amber-500/20">
                              <p className="text-sm text-amber-500/70 mb-1 font-medium">Answer from Expert:</p>
                              <p className="text-white whitespace-pre-wrap">{existingQ.answer}</p>
                            </div>
                          </div>
                        ) : (
                          <QuestionForm 
                            orderId={order.id} 
                            questionNumber={qNumber} 
                            initialText={existingQ?.question_text || ''} 
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
