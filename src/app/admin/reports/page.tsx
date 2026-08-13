import { createClient } from '@/lib/supabase/server';
import { FileText } from 'lucide-react';
import { FulfillReportForm } from '@/components/admin/FulfillReportForm';

export const metadata = {
  title: 'Numerology Reports Fulfillment | Admin Dashboard',
};

export default async function AdminReportsPage() {
  const supabase = await createClient();

  const { data: reports, error } = await supabase
    .from('numerology_reports')
    .select(`
      id,
      customer_name,
      date_of_birth,
      created_at,
      orders!inner (
        order_number,
        customer_email
      )
    `)
    .neq('status', 'report_ready')
    .neq('status', 'completed')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching reports:', error);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <FileText className="text-amber-500" /> Pending Reports
        </h1>
        <p className="text-gray-400 mt-1">Upload and fulfill Numerology Reports for your customers.</p>
      </div>

      {!reports || reports.length === 0 ? (
        <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10 border-dashed">
          <p className="text-emerald-400 text-lg">🎉 All caught up!</p>
          <p className="text-gray-500 mt-2">No pending numerology reports.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {reports.map((report: any) => (
            <div key={report.id} className="bg-black/40 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex justify-between items-start mb-4 border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-semibold text-white">Order {report.orders.order_number}</h3>
                  <p className="text-sm text-gray-400">{report.orders.customer_email}</p>
                </div>
                <span className="text-xs font-medium text-amber-500 bg-amber-500/10 px-2 py-1 rounded">
                  Pending
                </span>
              </div>

              <div className="space-y-2 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-500 text-sm">Target Name:</span>
                  <span className="text-white font-medium">{report.customer_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 text-sm">Date of Birth:</span>
                  <span className="text-white font-medium">{new Date(report.date_of_birth).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-sm font-medium text-gray-400 mb-2">Attach PDF URL:</p>
                <p className="text-xs text-gray-500 mb-4">Paste the link to the generated report PDF file. This will mark the report as ready for the customer.</p>
                <FulfillReportForm reportId={report.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
