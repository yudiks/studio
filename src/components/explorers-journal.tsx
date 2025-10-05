'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Star, Camera, Book, Send, Loader2, List, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from '@/hooks/use-toast';
import { summarizeStoryAction } from '@/app/actions';
import { useJournalStore } from '@/hooks/use-journal-store';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from './ui/badge';

interface ExplorersJournalProps {
  passageTitle: string;
}

export default function ExplorersJournal({ passageTitle }: ExplorersJournalProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { words, removeWord } = useJournalStore();

  const handleSummarize = async () => {
    if (summary.trim().length < 10) {
      toast({
        title: "Summary too short",
        description: "Please write a bit more for your summary.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    try {
      const result = await summarizeStoryAction({ storyText: summary });
      toast({
        title: "AI Summary Check",
        description: `Here's a condensed version of your summary: "${result.summary}"`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not process summary with AI. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Tabs defaultValue="my-words" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="my-words">
          <List className="mr-2 size-4" /> My Words
        </TabsTrigger>
        <TabsTrigger value="summary">
          <Book className="mr-2 size-4" /> Write Summary
        </TabsTrigger>
        <TabsTrigger value="draw">
          <Camera className="mr-2 size-4" /> Draw a Picture
        </TabsTrigger>
        <TabsTrigger value="rate">
          <Star className="mr-2 size-4" /> Rate this Passage
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="my-words" className="mt-4">
        <Accordion type="multiple" className="w-full">
          {words.length > 0 ? (
            words.map((keyword) => (
              <AccordionItem value={keyword.word} key={keyword.word} className='border-b'>
                 <div className="flex items-center w-full">
                    <AccordionTrigger className='flex-1 pr-2'>
                        <span className='capitalize'>{keyword.word}</span>
                    </AccordionTrigger>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 shrink-0"
                        onClick={(e) => {
                            e.stopPropagation();
                            removeWord(keyword.word)
                            toast({
                                title: "Word Removed",
                                description: `"${keyword.word}" has been removed from your list.`
                            })
                        }}
                        >
                        <Trash2 className="size-4" />
                    </Button>
                </div>
                <AccordionContent className='space-y-2'>
                  <p><strong className="font-semibold">Definition:</strong> {keyword.definition}</p>
                  <div>
                    <strong className="font-semibold">Synonyms:</strong> 
                    <div className="flex flex-wrap gap-2 mt-1">
                      {keyword.synonyms.map(s => <Badge variant="secondary" key={s}>{s}</Badge>)}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))
          ) : (
            <div className="text-center p-6 text-muted-foreground">
              <p>You haven't saved any words yet.</p>
              <p className="text-sm">Click on an underlined word in the passage to add it here!</p>
            </div>
          )}
        </Accordion>
      </TabsContent>

      <TabsContent value="summary" className="mt-4">
        <div className="space-y-4">
          <Textarea
            placeholder={`Write a brief summary of "${passageTitle}" in your own words...`}
            className="min-h-[150px]"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />
          <Button onClick={handleSummarize} disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="mr-2 size-4" /> Submit Summary
              </>
            )}
          </Button>
        </div>
      </TabsContent>

      <TabsContent value="draw" className="mt-4">
        <div className="flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-lg text-center bg-muted/50">
          <Camera className="size-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold">Drawing Canvas</h3>
          <p className="text-muted-foreground text-sm">This feature is coming soon! For now, imagine your favorite scene.</p>
        </div>
      </TabsContent>

      <TabsContent value="rate" className="mt-4">
        <div className="flex flex-col items-center justify-center p-10 border rounded-lg bg-muted/50">
          <h3 className="text-lg font-semibold mb-4">How did you like this passage?</h3>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={cn(
                  'size-10 cursor-pointer transition-colors',
                  (hoverRating || rating) >= star ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'
                )}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
              />
            ))}
          </div>
          {rating > 0 && <p className="mt-4 text-sm text-muted-foreground">You rated this passage {rating} out of 5 stars. Thanks!</p>}
        </div>
      </TabsContent>
    </Tabs>
  );
}
