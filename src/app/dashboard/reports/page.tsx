import { createClient } from '@/lib/supabase/server';
import { FileText, Download, Clock, CheckCircle } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import Link from 'next/link';

export const metadata = {
  title: 'Numerology Reports | Dashboard',
};

export default async function ReportsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  // We fetch numerology reports belonging to this user
  // We can join with orders to verify user_id
  const { data: reports, error } = await supabase
    .from('numerology_reports')
    .select(`
      id,
      customer_name,
      date_of_birth,
      status,
      report_file_url,
      created_at,
      orders!inner (
        order_number,
        user_id
      )
    `)
    .eq('orders.user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching reports:', error);
  }

  const getStatusDisplay = (status: string) => {
    switch(status) {
      case 'report_ready':
      case 'completed':
        return <span className="flex items-center gap-2 text-emerald-400"><CheckCircle size={16} /> Ready for Download</span>;
      case 'processing':
        return <span className="flex items-center gap-2 text-blue-400"><Clock size={16} /> Processing</span>;
      case 'information_received':
        return <span className="flex items-center gap-2 text-amber-400"><Clock size={16} /> Queued</span>;
      default:
        return <span className="flex items-center gap-2 text-gray-400">{status}</span>;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <FileText className="text-amber-500" /> Numerology Reports
        </h1>
        <p className="text-gray-400 mt-1">Access your generated Vedic Numerology reports.</p>
      </div>

      {!reports || reports.length === 0 ? (
        <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10 border-dashed">
          <p className="text-gray-400 mb-4">You haven't requested any Numerology Reports yet.</p>
          <Link href="/services/numerology-report" className={buttonVariants({ className: "bg-amber-600 hover:bg-amber-700 text-white" })}>
            Get a Report
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {reports.map((report: any) => (
            <div key={report.id} className="bg-black/40 border border-white/10 rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4 border-b border-white/10 pb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Numerology Report</h3>
                    <p className="text-sm text-gray-400">Order {report.orders.order_number}</p>
                  </div>
                  <div className="text-xs font-medium bg-white/5 px-2 py-1 rounded text-gray-300 border border-white/10">
                    {new Date(report.created_at).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Name on Report:</span>
                    <span className="text-gray-300 font-medium">{report.customer_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 text-sm">Date of Birth:</span>
                    <span className="text-gray-300 font-medium">{new Date(report.date_of_birth).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/5">
                    <span className="text-gray-500 text-sm">Status:</span>
                    <span className="font-medium">{getStatusDisplay(report.status)}</span>
                  </div>
                </div>
              </div>

              {report.report_file_url ? (
                <a href={report.report_file_url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ className: "w-full bg-emerald-600 hover:bg-emerald-700 text-white" })}>
                  <Download size={16} className="mr-2" />
                  Download PDF Report
                </a>
              ) : (
                <Button disabled variant="outline" className="w-full border-white/10 text-gray-500">
                  <Clock size={16} className="mr-2" />
                  Generating...
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
