'use client';

import type { FillInTheBlankQuestion } from '@/types';
import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Check, ArrowRight } from 'lucide-react';

interface FillInTheBlankQuestProps {
  questions: FillInTheBlankQuestion[];
}

export default function FillInTheBlankQuest({ questions }: FillInTheBlankQuestProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [submittedAnswers, setSubmittedAnswers] = useState<Record<number, { answer: string; isCorrect: boolean }>>({});
  const { toast } = useToast();

  const currentQuestion = questions[currentQuestionIndex];
  
  const { before, after } = useMemo(() => {
    const parts = currentQuestion.question.split('______');
    return { before: parts[0], after: parts[1] || '' };
  }, [currentQuestion]);

  const isSubmitted = submittedAnswers[currentQuestionIndex] !== undefined;
  const result = submittedAnswers[currentQuestionIndex];

  const handleSubmit = () => {
    if (!userAnswer.trim()) {
      toast({
        title: 'No Answer Provided',
        description: 'Please type your answer in the blank.',
        variant: 'destructive',
      });
      return;
    }

    const isCorrect = userAnswer.trim().toLowerCase() === currentQuestion.correctAnswer.toLowerCase();
    
    setSubmittedAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: { answer: userAnswer, isCorrect }
    }));

    toast({
      title: isCorrect ? 'Correct!' : 'Incorrect',
      description: isCorrect ? 'You filled in the blank correctly.' : `The correct answer was: ${currentQuestion.correctAnswer}`,
      variant: isCorrect ? 'default' : 'destructive',
    });
  };

  const handleNext = () => {
    setUserAnswer('');
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
        toast({
            title: 'Quest Complete!',
            description: 'You have finished all the fill-in-the-blank questions.',
        });
        setCurrentQuestionIndex(0); // Restart
        setSubmittedAnswers({});
    }
  };

  const handleAnswerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isSubmitted) {
      setUserAnswer(e.target.value);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Question {currentQuestionIndex + 1}/{questions.length}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-lg font-semibold mb-6 flex flex-wrap items-center gap-2">
          <span>{before}</span>
          <Input
            type="text"
            value={isSubmitted ? result.answer : userAnswer}
            onChange={handleAnswerChange}
            placeholder="your answer"
            disabled={isSubmitted}
            className={`w-48 inline-block text-center text-lg font-semibold
              ${isSubmitted && result.isCorrect ? 'border-green-500 ring-green-500 text-green-700 dark:text-green-400' : ''}
              ${isSubmitted && !result.isCorrect ? 'border-red-500 ring-red-500 text-red-700 dark:text-red-400' : ''}
            `}
          />
          <span>{after}</span>
        </div>
        
        {isSubmitted && !result.isCorrect && (
            <p className="text-center text-destructive mb-4">Correct answer: <strong>{currentQuestion.correctAnswer}</strong></p>
        )}

        <div className="mt-6">
          {isSubmitted ? (
            <Button onClick={handleNext} className="w-full">
              {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish & Restart'}
              <ArrowRight className="ml-2" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="w-full">
              <Check className="mr-2" />
              Check Answer
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
