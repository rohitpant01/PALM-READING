import { createClient } from '@/lib/supabase/server';
import { MessageSquare } from 'lucide-react';
import { AnswerQuestionForm } from '@/components/admin/AnswerQuestionForm';

export const metadata = {
  title: 'Tarot Chat Fulfillment | Admin Dashboard',
};

export default async function AdminReadingsPage() {
  const supabase = await createClient();

  const { data: questions, error } = await supabase
    .from('reading_questions')
    .select(`
      id,
      question_number,
      question_text,
      created_at,
      orders!inner (
        order_number,
        customer_name,
        customer_email
      )
    `)
    .is('answer', null)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching questions:', error);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <MessageSquare className="text-amber-500" /> Unanswered Questions
        </h1>
        <p className="text-gray-400 mt-1">Provide answers to pending Tarot Chat questions.</p>
      </div>

      {!questions || questions.length === 0 ? (
        <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10 border-dashed">
          <p className="text-emerald-400 text-lg">🎉 You are all caught up!</p>
          <p className="text-gray-500 mt-2">No pending questions to answer.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {questions.map((q: any) => (
            <div key={q.id} className="bg-black/40 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row justify-between gap-4 border-b border-white/10 pb-4 mb-4">
                <div>
                  <h3 className="font-semibold text-white">Order {q.orders.order_number}</h3>
                  <p className="text-sm text-gray-400">
                    {q.orders.customer_name} ({q.orders.customer_email})
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-medium bg-amber-500/10 text-amber-500 px-2 py-1 rounded border border-amber-500/20">
                    Question {q.question_number}
                  </span>
                  <p className="text-xs text-gray-500 mt-2">
                    Submitted: {new Date(q.created_at).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-2">Customer asks:</p>
                  <p className="text-white text-lg bg-white/5 p-4 rounded-lg italic">
                    "{q.question_text}"
                  </p>
                </div>

                <div>
                  <p className="text-sm font-medium text-amber-500/80 mb-2">Your Answer:</p>
                  <AnswerQuestionForm questionId={q.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
