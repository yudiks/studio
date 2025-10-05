'use client';

import type { Passage, Keyword } from '@/types';
import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, Volume2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useJournalStore } from '@/hooks/use-journal-store';
import { defineWordAction, textToSpeechAction } from '@/app/actions';

interface StoryReaderProps {
  passage: Passage;
}

const KeywordSpan: React.FC<{
  part: string;
  keyword: Keyword;
  onClick: () => void;
}> = ({ part, keyword, onClick }) => {
  const underlineColors = {
    blue: 'decoration-blue-500',
    green: 'decoration-green-500',
    purple: 'decoration-purple-500',
  };
  return (
    <span
      onClick={onClick}
      className={cn(
        'underline decoration-2 underline-offset-2 cursor-pointer transition-colors hover:bg-primary/20',
        underlineColors[keyword.color]
      )}
    >
      {part}
    </span>
  );
};

const keywordColors: ('blue' | 'green' | 'purple')[] = ['blue', 'green', 'purple'];

export default function StoryReader({ passage }: StoryReaderProps) {
  const [activeEvidenceQuestionIndex, setActiveEvidenceQuestionIndex] = useState<number | null>(null);
  const [selectedSentenceIndex, setSelectedSentenceIndex] = useState<number | null>(null);
  const { toast } = useToast();
  const { words, addWord } = useJournalStore();

  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isDefiningWord, setIsDefiningWord] = useState(false);

  const activeQuestion = activeEvidenceQuestionIndex !== null ? passage.quests.evidence[activeEvidenceQuestionIndex] : null;

  const handleSentenceClick = (index: number) => {
    if (activeQuestion) {
      setSelectedSentenceIndex(index);
    }
  };

  const handleReadAloud = async () => {
    if (audioUrl) {
      const audio = document.getElementById('passage-audio') as HTMLAudioElement;
      if (audio) {
        audio.play();
      }
      return;
    }

    setIsGeneratingAudio(true);
    try {
      const fullText = passage.content.join(' ');
      const result = await textToSpeechAction({ text: fullText });
      setAudioUrl(result.audio);
      // The audio will auto-play once the state is set and the element is rendered.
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

  const checkAnswer = () => {
    if (activeQuestion && selectedSentenceIndex !== null) {
      if (selectedSentenceIndex === activeQuestion.correctSentenceIndex) {
        toast({
          title: 'Correct!',
          description: 'You found the evidence!',
          variant: 'default',
        });
        if(activeEvidenceQuestionIndex !== null && activeEvidenceQuestionIndex < passage.quests.evidence.length - 1) {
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

  const handleKeywordClick = (keyword: Keyword) => {
    addWord(keyword);
    toast({
      title: 'Word Added!',
      description: `"${keyword.word}" has been added to your Explorer's Journal.`,
    });
  };

  const handleDoubleClick = async (event: React.MouseEvent<HTMLDivElement>) => {
    if (isDefiningWord) return;

    const selection = window.getSelection();
    const word = selection?.toString().trim().toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g,"");

    if (word && word.length > 2) {
      if (words.some(k => k.word.toLowerCase() === word)) {
        toast({
          title: 'Already in Journal',
          description: `The word "${word}" is already in your "My Words" list.`,
        });
        return;
      }
      
      setIsDefiningWord(true);
      const toastId = toast({
        title: 'Looking up word...',
        description: `Asking the AI for the definition of "${word}".`,
      }).id;
      
      try {
        const result = await defineWordAction({ word });
        const newKeyword: Keyword = {
          word,
          definition: result.definition,
          synonyms: result.synonyms,
          color: keywordColors[words.length % keywordColors.length],
        };
        addWord(newKeyword);
        toast({
            id: toastId,
            title: 'Word Added!',
            description: `"${word}" has been added to your Explorer's Journal.`,
        });
      } catch (error) {
        toast({
            id: toastId,
            title: "Couldn't define word",
            description: `The AI couldn't define "${word}". Please try another word.`,
            variant: "destructive",
        });
      } finally {
        setIsDefiningWord(false);
      }
    }
  };

  const renderContentWithKeywords = (text: string) => {
    let remainingText = text;
    const parts: (string | React.ReactNode)[] = [];
    let keyIndex = 0;

    const sortedKeywords = [...passage.keywords].sort((a, b) => text.indexOf(a.word) - text.indexOf(b.word));

    for (const keyword of sortedKeywords) {
        const index = remainingText.toLowerCase().indexOf(keyword.word.toLowerCase());
        if (index === -1) continue;

        const before = remainingText.substring(0, index);
        const match = remainingText.substring(index, index + keyword.word.length);
        
        if (before) parts.push(before);
        parts.push(
            <KeywordSpan 
                key={`${keyword.word}-${keyIndex++}`}
                part={match} 
                keyword={keyword} 
                onClick={() => handleKeywordClick(keyword)}
            />
        );
        remainingText = remainingText.substring(index + keyword.word.length);
    }
    if(remainingText) parts.push(remainingText);

    return parts;
  };

  return (
    <Card>
      <CardHeader>
        {passage.imageUrl && (
          <div className="relative aspect-[2/1] w-full overflow-hidden rounded-lg">
            <Image
              src={passage.imageUrl}
              alt={passage.title}
              fill
              className="object-cover"
              data-ai-hint={passage.imageHint}
            />
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-end">
            <Button onClick={handleReadAloud} disabled={isGeneratingAudio} variant="outline">
              {isGeneratingAudio ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Volume2 className="mr-2" />
              )}
              Read Aloud
            </Button>
        </div>

        {audioUrl && (
          <div className="mt-4">
             <audio id="passage-audio" controls autoPlay className="w-full">
              <source src={audioUrl} type="audio/wav" />
              Your browser does not support the audio element.
            </audio>
          </div>
        )}

        <div 
          className="prose prose-lg dark:prose-invert max-w-none text-foreground leading-relaxed"
          onDoubleClick={handleDoubleClick}
        >
          <div
            className={cn('absolute inset-0 bg-background/50 z-10', {
              'hidden': !isDefiningWord,
            })}
          ></div>
          {passage.sentences.map((sentence, index) => (
            <span
              key={index}
              onClick={() => handleSentenceClick(index)}
              className={cn(
                'transition-colors duration-200',
                activeQuestion && 'cursor-pointer hover:bg-primary/20',
                selectedSentenceIndex === index && 'bg-primary/30 rounded'
              )}
            >
              {renderContentWithKeywords(sentence)}{' '}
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
                {passage.quests.evidence.map((q, index) => (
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
