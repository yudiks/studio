'use client';

import type { MultipleChoiceQuestion } from '@/types';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, XCircle } from 'lucide-react';

interface MultipleChoiceQuestProps {
  questions: MultipleChoiceQuestion[];
}

export default function MultipleChoiceQuest({ questions }: MultipleChoiceQuestProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const { toast } = useToast();

  const currentQuestion = questions[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  const handleSubmit = () => {
    if (!selectedAnswer) {
      toast({
        title: 'No Answer Selected',
        description: 'Please select an answer before submitting.',
        variant: 'destructive',
      });
      return;
    }
    setShowResult(true);
    toast({
        title: isCorrect ? 'Correct!' : 'Incorrect',
        description: isCorrect ? 'Great job!' : `The correct answer was: ${currentQuestion.correctAnswer}`,
        variant: isCorrect ? 'default' : 'destructive',
    })
  };

  const handleNext = () => {
    setShowResult(false);
    setSelectedAnswer(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      toast({
        title: 'Quiz Complete!',
        description: 'You have finished all the multiple choice questions.',
      });
      setCurrentQuestionIndex(0); // Restart quiz
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Question {currentQuestionIndex + 1}/{questions.length}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-lg font-semibold">{currentQuestion.question}</p>
        <RadioGroup
          value={selectedAnswer || ''}
          onValueChange={setSelectedAnswer}
          disabled={showResult}
        >
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrectOption = currentQuestion.correctAnswer === option;
            return (
              <div
                key={index}
                className={`flex items-center space-x-2 p-3 rounded-lg border transition-colors ${
                  showResult && isCorrectOption ? 'bg-green-500/20 border-green-500' : ''
                } ${
                  showResult && isSelected && !isCorrectOption ? 'bg-red-500/20 border-red-500' : ''
                }`}
              >
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">{option}</Label>
                {showResult && isSelected && isCorrect && <CheckCircle className="text-green-500" />}
                {showResult && isSelected && !isCorrect && <XCircle className="text-red-500" />}
              </div>
            );
          })}
        </RadioGroup>
        <div className="mt-6">
          {showResult ? (
            <Button onClick={handleNext} className="w-full">
              {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="w-full">Submit</Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
