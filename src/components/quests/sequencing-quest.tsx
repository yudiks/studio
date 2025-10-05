'use client';

import type { SequencingItem } from '@/types';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, Check, Shuffle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SequencingQuestProps {
  items: SequencingItem[];
}

// Function to shuffle an array
const shuffleArray = (array: SequencingItem[]) => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
};


export default function SequencingQuest({ items }: SequencingQuestProps) {
  const [userSequence, setUserSequence] = useState<SequencingItem[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    setUserSequence(shuffleArray([...items]));
  }, [items]);

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === userSequence.length - 1)
    ) {
      return;
    }

    const newSequence = [...userSequence];
    const itemToMove = newSequence[index];
    const swapIndex = direction === 'up' ? index - 1 : index + 1;
    newSequence[index] = newSequence[swapIndex];
    newSequence[swapIndex] = itemToMove;

    setUserSequence(newSequence);
  };

  const checkSequence = () => {
    const isCorrect = userSequence.every((item, index) => item.id === items[index].id);
    if (isCorrect) {
      toast({
        title: 'Perfect Sequence!',
        description: 'You ordered the events correctly.',
      });
    } else {
      toast({
        title: 'Not Quite Right',
        description: 'Some events are out of order. Try again!',
        variant: 'destructive',
      });
    }
  };
  
  const resetSequence = () => {
      setUserSequence(shuffleArray([...items]));
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order the Events</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">
          Put the story events in the correct chronological order.
        </p>
        <div className="space-y-2">
          {userSequence.map((item, index) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 rounded-lg border bg-card"
            >
              <div className="flex items-center gap-4">
                <span className="font-bold text-primary">{index + 1}</span>
                <p>{item.event}</p>
              </div>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => moveItem(index, 'up')}
                  disabled={index === 0}
                  aria-label={`Move item up`}
                >
                  <ArrowUpDown className="size-4 transform -rotate-90" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => moveItem(index, 'down')}
                  disabled={index === userSequence.length - 1}
                  aria-label={`Move item down`}
                >
                  <ArrowUpDown className="size-4 transform rotate-90" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex gap-2">
          <Button onClick={checkSequence} className="w-full">
            <Check className="mr-2" /> Check Order
          </Button>
          <Button onClick={resetSequence} variant="outline" className="w-full">
            <Shuffle className="mr-2" /> Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
