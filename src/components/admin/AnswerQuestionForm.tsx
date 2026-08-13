'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { answerQuestionAction } from '@/app/actions/admin';
import { Send, CheckCircle2 } from 'lucide-react';

interface AnswerQuestionFormProps {
  questionId: string;
}

export function AnswerQuestionForm({ questionId }: AnswerQuestionFormProps) {
  const [text, setText] = useState('');
  const [isPending, startTransition] = useTransition();
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const formData = new FormData();
    formData.append('questionId', questionId);
    formData.append('answer', text);

    startTransition(async () => {
      const res = await answerQuestionAction(formData);
      if (res?.success) {
        setSuccess(true);
      }
    });
  };

  if (success) {
    return (
      <div className="bg-emerald-500/10 text-emerald-400 p-4 rounded-lg flex items-center gap-2">
        <CheckCircle2 size={18} /> Answer sent to customer successfully!
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your intuitive answer here..."
        className="bg-black/50 border-white/10 text-white min-h-[120px] focus:border-amber-500/50"
      />
      <div className="flex justify-end">
        <Button 
          type="submit" 
          disabled={isPending || !text.trim()} 
          className="bg-amber-600 hover:bg-amber-700 text-white"
        >
          {isPending ? 'Sending...' : (
            <>
              <Send size={16} className="mr-2" />
              Send Answer
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
