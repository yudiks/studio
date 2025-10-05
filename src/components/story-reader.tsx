'use client';

import type { StoryData } from '@/types';
import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, CheckCircle, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface StoryReaderProps {
  story: StoryData;
}

export default function StoryReader({ story }: StoryReaderProps) {
  const [activeEvidenceQuestionIndex, setActiveEvidenceQuestionIndex] = useState<number | null>(null);
  const [selectedSentenceIndex, setSelectedSentenceIndex] = useState<number | null>(null);
  const { toast } = useToast();

  const activeQuestion = activeEvidenceQuestionIndex !== null ? story.quests.evidence[activeEvidenceQuestionIndex] : null;

  const handleSentenceClick = (index: number) => {
    if (activeQuestion) {
      setSelectedSentenceIndex(index);
    }
  };

  const checkAnswer = () => {
    if (activeQuestion && selectedSentenceIndex !== null) {
      if (selectedSentenceIndex === activeQuestion.correctSentenceIndex) {
        toast({
          title: 'Correct!',
          description: 'You found the evidence!',
          variant: 'default',
        });
        // Move to the next question or finish
        if(activeEvidenceQuestionIndex !== null && activeEvidenceQuestionIndex < story.quests.evidence.length - 1) {
            setActiveEvidenceQuestionIndex(activeEvidenceQuestionIndex + 1);
        } else {
            setActiveEvidenceQuestionIndex(null);
        }
        setSelectedSentenceIndex(null);
      } else {
        toast({
          title: 'Not quite!',
          description: 'That sentence is not the correct evidence. Try again!',
          variant: 'destructive',
        });
      }
    }
  };

  return (
    <Card>
      <CardHeader>
        {story.imageUrl && (
          <div className="relative aspect-[2/1] w-full overflow-hidden rounded-lg">
            <Image
              src={story.imageUrl}
              alt={story.title}
              fill
              className="object-cover"
              data-ai-hint={story.imageHint}
            />
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="prose prose-lg dark:prose-invert max-w-none text-foreground leading-relaxed">
          {story.sentences.map((sentence, index) => (
            <span
              key={index}
              onClick={() => handleSentenceClick(index)}
              className={cn(
                'transition-colors duration-200',
                activeQuestion && 'cursor-pointer hover:bg-primary/20',
                selectedSentenceIndex === index && 'bg-primary/30 rounded'
              )}
            >
              {sentence}{' '}
            </span>
          ))}
        </div>

        {activeQuestion && (
          <Card className="bg-accent/30 border-accent">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-2 font-semibold">
                <Lightbulb className="size-5 text-accent" />
                <p>Find the Evidence!</p>
              </div>
              <p className="pl-7">{activeQuestion.question}</p>
              <div className="pl-7 pt-2">
                 <Button onClick={checkAnswer} disabled={selectedSentenceIndex === null}>Check My Answer</Button>
              </div>
            </CardContent>
          </Card>
        )}
        
        {!activeQuestion && (
            <div className='flex flex-wrap gap-2'>
                {story.quests.evidence.map((q, index) => (
                    <Button key={q.id} variant="outline" onClick={() => { setActiveEvidenceQuestionIndex(index); setSelectedSentenceIndex(null); }}>
                        <Lightbulb className="mr-2"/>
                        Start Evidence Quest {index + 1}
                    </Button>
                ))}
            </div>
        )}

      </CardContent>
    </Card>
  );
}
