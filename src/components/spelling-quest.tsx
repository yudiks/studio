'use client';

import type { Keyword } from '@/types';
import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Check, ArrowRight, Volume2, Loader2, Shuffle } from 'lucide-react';
import { textToSpeechAction } from '@/app/actions';
import { Progress } from './ui/progress';

interface SpellingQuestProps {
  keywords: Keyword[];
}

const shuffleArray = <T,>(array: T[]): T[] => [...array].sort(() => Math.random() - 0.5);

export default function SpellingQuest({ keywords }: SpellingQuestProps) {
  const [questions, setQuestions] = useState<Keyword[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [submittedAnswers, setSubmittedAnswers] = useState<Record<number, { answer: string; isCorrect: boolean }>>({});
  const { toast } = useToast();

  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  useEffect(() => {
    // Select 10 random questions
    setQuestions(shuffleArray(keywords).slice(0, 10));
    setCurrentQuestionIndex(0);
    setSubmittedAnswers({});
    setUserAnswer('');
  }, [keywords]);

  const currentQuestion = useMemo(() => {
    if (questions.length > 0) {
      return questions[currentQuestionIndex];
    }
    return null;
  }, [questions, currentQuestionIndex]);

  const isSubmitted = submittedAnswers[currentQuestionIndex] !== undefined;
  const result = submittedAnswers[currentQuestionIndex];
  const allAnswered = Object.keys(submittedAnswers).length === questions.length;

  useEffect(() => {
    // Pre-fetch audio for the current question
    if (currentQuestion) {
      handleReadAloud(true);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestion]);

  const handleReadAloud = async (silent = false) => {
    if (!currentQuestion) return;

    if (audioUrl) {
      const audio = document.getElementById('spelling-audio') as HTMLAudioElement;
      if (audio) {
        audio.play();
      }
      return;
    }

    setIsGeneratingAudio(true);
    try {
      const textToSpeak = `Spell the word ${currentQuestion.word}. It means: ${currentQuestion.definition}`;
      const result = await textToSpeechAction({ text: textToSpeak });
      setAudioUrl(result.audio);
      if (!silent) {
        // Audio will auto-play once state is set and element is rendered
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Couldn't generate audio",
        description: "There was a problem with the text-to-speech feature. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingAudio(false);
    }
  };
  
  const handleSubmit = () => {
    if (!userAnswer.trim() || !currentQuestion) {
      toast({
        title: 'No Answer Provided',
        description: 'Please type your answer in the blank.',
        variant: 'destructive',
      });
      return;
    }

    const isCorrect = userAnswer.trim().toLowerCase() === currentQuestion.word.toLowerCase();
    
    setSubmittedAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: { answer: userAnswer, isCorrect }
    }));

    toast({
      title: isCorrect ? 'Correct!' : 'Incorrect',
      description: isCorrect ? 'You spelled the word correctly.' : `The correct spelling is: ${currentQuestion.word}`,
      variant: isCorrect ? 'default' : 'destructive',
    });
  };

  const handleNext = () => {
    setUserAnswer('');
    setAudioUrl(null); // Clear audio for next question
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const restartQuiz = () => {
    setQuestions(shuffleArray(keywords).slice(0, 10));
    setCurrentQuestionIndex(0);
    setSubmittedAnswers({});
    setUserAnswer('');
    setAudioUrl(null);
  }

  const handleAnswerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isSubmitted) {
      setUserAnswer(e.target.value);
    }
  };

  if (questions.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p>Loading spelling quest...</p>
        </CardContent>
      </Card>
    )
  }

  const score = Object.values(submittedAnswers).filter(s => s.isCorrect).length;

  if (allAnswered) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Quiz Complete!</CardTitle>
        </CardHeader>
        <CardContent className='text-center space-y-4'>
            <p className='text-lg'>You scored {score} out of {questions.length}!</p>
            <Progress value={(score / questions.length) * 100} className="w-full" />
            <Button onClick={restartQuiz}>
              <Shuffle className="mr-2" />
              Play Again
            </Button>
        </CardContent>
      </Card>
    )
  }
  
  return (
    <Card>
      <CardHeader>
        <div className='flex justify-between items-center'>
            <CardTitle>Question {currentQuestionIndex + 1}/{questions.length}</CardTitle>
            <p>Score: {score}/{currentQuestionIndex}</p>
        </div>
        <Progress value={((currentQuestionIndex) / questions.length) * 100} className="w-full" />
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-4 mb-6">
            <Button onClick={() => handleReadAloud(false)} disabled={isGeneratingAudio}>
              {isGeneratingAudio ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Volume2 className="mr-2" />
              )}
              Say Word & Definition
            </Button>
            {audioUrl && (
              <audio id="spelling-audio" src={audioUrl} autoPlay className="hidden" />
            )}
            <Input
              type="text"
              value={isSubmitted ? result.answer : userAnswer}
              onChange={handleAnswerChange}
              placeholder="Type the word you hear..."
              disabled={isSubmitted}
              className={`w-full max-w-md text-center text-lg font-semibold
                ${isSubmitted && result.isCorrect ? 'border-green-500 ring-green-500 text-green-700 dark:text-green-400' : ''}
                ${isSubmitted && !result.isCorrect ? 'border-red-500 ring-red-500 text-red-700 dark:text-red-400' : ''}
              `}
            />
        </div>
        
        {isSubmitted && !result.isCorrect && (
            <p className="text-center text-destructive mb-4">Correct spelling: <strong>{currentQuestion?.word}</strong></p>
        )}

        <div className="mt-6">
          {isSubmitted ? (
            <Button onClick={handleNext} className="w-full">
              Next Question
              <ArrowRight className="ml-2" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="w-full">
              <Check className="mr-2" />
              Check Spelling
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
