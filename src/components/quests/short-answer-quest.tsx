'use client';

import type { ShortAnswerQuestion } from '@/types';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from '../ui/badge';

interface ShortAnswerQuestProps {
  questions: ShortAnswerQuestion[];
}

interface Submission {
  answer: string;
}

export default function ShortAnswerQuest({ questions }: ShortAnswerQuestProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submissions, setSubmissions] = useState<Record<string, Submission>>({});

  const handleAnswerChange = (id: string, value: string) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (id: string) => {
    if (answers[id] && answers[id].trim()) {
      setSubmissions(prev => ({ ...prev, [id]: { answer: answers[id] } }));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Short Answer Questions</CardTitle>
        <CardDescription>
          Read the questions carefully and write your answers in complete sentences.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" className="w-full space-y-4">
          {questions.map((q) => (
            <AccordionItem value={q.id} key={q.id} className="border rounded-lg">
              <AccordionTrigger className="p-4 hover:no-underline">
                <div className="flex justify-between w-full items-center pr-2">
                    <span>{q.question}</span>
                    {submissions[q.id] && <Badge variant="default">Answered</Badge>}
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 pt-0">
                {submissions[q.id] ? (
                  <div className="space-y-4">
                    <p className="font-semibold">Your Answer:</p>
                    <p className="text-muted-foreground p-3 bg-muted rounded-md">{submissions[q.id].answer}</p>
                    <Button variant="outline" onClick={() => {
                        const newSubmissions = {...submissions};
                        delete newSubmissions[q.id];
                        setSubmissions(newSubmissions);
                    }}>
                        Edit Answer
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Textarea
                      placeholder="Type your answer here..."
                      value={answers[q.id] || ''}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                      className="min-h-[100px]"
                    />
                    <Button onClick={() => handleSubmit(q.id)} disabled={!answers[q.id] || answers[q.id].trim().length < 10}>
                      <Send className="mr-2" />
                      Submit Answer
                    </Button>
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
