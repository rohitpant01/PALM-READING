'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function submitQuestionAction(formData: FormData) {
  const orderId = formData.get('orderId') as string;
  const questionNumber = parseInt(formData.get('questionNumber') as string, 10);
  const questionText = formData.get('questionText') as string;

  if (!orderId || !questionNumber || !questionText) {
    return { error: 'Missing required fields' };
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Unauthorized' };
  }

  // Verify the order belongs to the user
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select('id')
    .eq('id', orderId)
    .eq('user_id', user.id)
    .single();

  if (orderError || !order) {
    return { error: 'Order not found or access denied' };
  }

  // Upsert the question
  // First, check if it exists
  const { data: existing } = await supabase
    .from('reading_questions')
    .select('id, answer')
    .eq('order_id', orderId)
    .eq('question_number', questionNumber)
    .single();

  if (existing?.answer) {
    return { error: 'Cannot modify a question that has already been answered' };
  }

  if (existing) {
    // Update
    const { error: updateError } = await supabase
      .from('reading_questions')
      .update({ question_text: questionText })
      .eq('id', existing.id);
      
    if (updateError) return { error: updateError.message };
  } else {
    // Insert
    const { error: insertError } = await supabase
      .from('reading_questions')
      .insert({
        order_id: orderId,
        question_number: questionNumber,
        question_text: questionText
      });
      
    if (insertError) return { error: insertError.message };
  }

  revalidatePath('/dashboard/readings');
  return { success: true };
}
