'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

// Reusable function to verify admin
async function verifyAdmin(supabase: any) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  return profile?.role === 'admin';
}

export async function updateBookingStatusAction(formData: FormData) {
  const bookingId = formData.get('bookingId') as string;
  const status = formData.get('status') as string;

  if (!bookingId || !status) return { error: 'Missing fields' };

  const supabase = await createClient();
  const isAdmin = await verifyAdmin(supabase);
  if (!isAdmin) return { error: 'Unauthorized' };

  const { error } = await supabase
    .from('bookings')
    .update({ status })
    .eq('id', bookingId);

  if (error) return { error: error.message };

  revalidatePath('/admin/bookings');
  return { success: true };
}

export async function answerQuestionAction(formData: FormData) {
  const questionId = formData.get('questionId') as string;
  const answer = formData.get('answer') as string;

  if (!questionId || !answer) return { error: 'Missing fields' };

  const supabase = await createClient();
  const isAdmin = await verifyAdmin(supabase);
  if (!isAdmin) return { error: 'Unauthorized' };

  const { error } = await supabase
    .from('reading_questions')
    .update({ 
      answer,
      answered_at: new Date().toISOString()
    })
    .eq('id', questionId);

  if (error) return { error: error.message };

  revalidatePath('/admin/readings');
  return { success: true };
}

export async function fulfillReportAction(formData: FormData) {
  const reportId = formData.get('reportId') as string;
  const reportUrl = formData.get('reportUrl') as string;

  if (!reportId || !reportUrl) return { error: 'Missing fields' };

  const supabase = await createClient();
  const isAdmin = await verifyAdmin(supabase);
  if (!isAdmin) return { error: 'Unauthorized' };

  const { error } = await supabase
    .from('numerology_reports')
    .update({ 
      report_file_url: reportUrl,
      status: 'report_ready'
    })
    .eq('id', reportId);

  if (error) return { error: error.message };

  revalidatePath('/admin/reports');
  return { success: true };
}
