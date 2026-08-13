'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { fulfillReportAction } from '@/app/actions/admin';
import { Upload, CheckCircle2 } from 'lucide-react';

interface FulfillReportFormProps {
  reportId: string;
}

export function FulfillReportForm({ reportId }: FulfillReportFormProps) {
  const [url, setUrl] = useState('');
  const [isPending, startTransition] = useTransition();
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    const formData = new FormData();
    formData.append('reportId', reportId);
    formData.append('reportUrl', url);

    startTransition(async () => {
      const res = await fulfillReportAction(formData);
      if (res?.success) {
        setSuccess(true);
      }
    });
  };

  if (success) {
    return (
      <div className="bg-emerald-500/10 text-emerald-400 p-4 rounded-lg flex items-center gap-2">
        <CheckCircle2 size={18} /> Report marked as ready!
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://your-storage-bucket.com/report.pdf"
        required
        className="bg-black/50 border-white/10 text-white focus:border-amber-500/50"
      />
      <div className="flex justify-end">
        <Button 
          type="submit" 
          disabled={isPending || !url.trim()} 
          className="bg-amber-600 hover:bg-amber-700 text-white"
        >
          {isPending ? 'Saving...' : (
            <>
              <Upload size={16} className="mr-2" />
              Mark as Ready
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
