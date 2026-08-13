'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { submitQuestionAction } from '@/app/actions/readings';
import { Send, CheckCircle2 } from 'lucide-react';

interface QuestionFormProps {
  orderId: string;
  questionNumber: number;
  initialText: string;
}

export function QuestionForm({ orderId, questionNumber, initialText }: QuestionFormProps) {
  const [text, setText] = useState(initialText);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setError(null);
    setSuccess(false);

    const formData = new FormData();
    formData.append('orderId', orderId);
    formData.append('questionNumber', questionNumber.toString());
    formData.append('questionText', text);

    startTransition(async () => {
      const res = await submitQuestionAction(formData);
      if (res?.error) {
        setError(res.error);
      } else if (res?.success) {
        setSuccess(true);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {error && (
        <div className="text-red-400 text-sm bg-red-500/10 p-2 rounded">
          {error}
        </div>
      )}
      {success && (
        <div className="text-emerald-400 text-sm bg-emerald-500/10 p-2 rounded flex items-center gap-2">
          <CheckCircle2 size={16} /> Question submitted successfully. You can still edit it before it is answered.
        </div>
      )}
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter your question here..."
        className="bg-black/50 border-white/10 text-white min-h-[100px] focus:border-amber-500/50"
      />
      <div className="flex justify-end">
        <Button 
          type="submit" 
          disabled={isPending || !text.trim()} 
          className="bg-amber-600 hover:bg-amber-700 text-white"
        >
          {isPending ? 'Saving...' : (
            <>
              <Send size={16} className="mr-2" />
              {initialText ? 'Update Question' : 'Submit Question'}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
