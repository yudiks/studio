'use client';

import type { MatchingPair } from '@/types';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Shuffle } from 'lucide-react';

interface MatchingQuestProps {
  pairs: MatchingPair[];
}

const shuffleArray = <T,>(array: T[]): T[] => [...array].sort(() => Math.random() - 0.5);

interface Item {
    id: string;
    value: string;
    type: 'item1' | 'item2';
}

export default function MatchingQuest({ pairs }: MatchingQuestProps) {
  const [selectedItem1, setSelectedItem1] = useState<Item | null>(null);
  const [selectedItem2, setSelectedItem2] = useState<Item | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const { toast } = useToast();

  const [shuffledItems1, setShuffledItems1] = useState<Item[]>([]);
  const [shuffledItems2, setShuffledItems2] = useState<Item[]>([]);
  
  useEffect(() => {
    const items1 = pairs.map(p => ({ id: p.id, value: p.item1, type: 'item1' as const }));
    const items2 = pairs.map(p => ({ id: p.id, value: p.item2, type: 'item2' as const }));
    setShuffledItems1(shuffleArray(items1));
    setShuffledItems2(shuffleArray(items2));
  }, [pairs]);

  useEffect(() => {
    if (selectedItem1 && selectedItem2) {
      if (selectedItem1.id === selectedItem2.id) {
        setMatchedPairs((prev) => [...prev, selectedItem1.id]);
        toast({
          title: 'It\'s a Match!',
          description: `You correctly matched the pair.`,
        });
      } else {
        toast({
          title: 'Not a Match',
          description: 'Try again!',
          variant: 'destructive',
        });
      }
      setSelectedItem1(null);
      setSelectedItem2(null);
    }
  }, [selectedItem1, selectedItem2, toast]);
  
  const resetGame = () => {
    setMatchedPairs([]);
    setSelectedItem1(null);
    setSelectedItem2(null);
    const items1 = pairs.map(p => ({ id: p.id, value: p.item1, type: 'item1' as const }));
    const items2 = pairs.map(p => ({ id: p.id, value: p.item2, type: 'item2' as const }));
    setShuffledItems1(shuffleArray(items1));
    setShuffledItems2(shuffleArray(items2));
  }
  
  const allMatched = matchedPairs.length === pairs.length;

  const handleSelect = (item: Item) => {
    if (matchedPairs.includes(item.id)) return;

    if (item.type === 'item1') {
      setSelectedItem1(item);
    } else {
      setSelectedItem2(item);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Match the Pairs</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">
          Match the items from the left column to the correct items on the right.
        </p>
        
        {allMatched ? (
          <div className="text-center p-8 bg-green-500/10 rounded-lg">
            <h3 className="text-xl font-bold text-green-700 dark:text-green-400">Congratulations!</h3>
            <p className="text-muted-foreground mt-2">You've matched all the pairs correctly.</p>
            <Button onClick={resetGame} className="mt-4">Play Again</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              {shuffledItems1.map((item) => (
                <Button
                  key={`item1-${item.id}`}
                  variant="outline"
                  className={cn(
                    'w-full justify-start p-4 h-auto text-left whitespace-normal',
                    selectedItem1?.id === item.id && 'ring-2 ring-primary',
                    matchedPairs.includes(item.id) && 'bg-green-500/20 border-green-500 hover:bg-green-500/20 opacity-50'
                  )}
                  onClick={() => handleSelect(item)}
                  disabled={matchedPairs.includes(item.id)}
                >
                  {item.value}
                </Button>
              ))}
            </div>
            <div className="space-y-2">
              {shuffledItems2.map((item) => (
                <Button
                  key={`item2-${item.id}`}
                  variant="outline"
                  className={cn(
                    'w-full justify-start p-4 h-auto text-left whitespace-normal',
                    selectedItem2?.id === item.id && 'ring-2 ring-primary',
                    matchedPairs.includes(item.id) && 'bg-green-500/20 border-green-500 hover:bg-green-500/20 opacity-50'
                  )}
                  onClick={() => handleSelect(item)}
                  disabled={matchedPairs.includes(item.id)}
                >
                  {item.value}
                </Button>
              ))}
            </div>
          </div>
        )}
        <div className="mt-6">
            <Button onClick={resetGame} variant="outline" className="w-full">
                <Shuffle className="mr-2" /> Reset Game
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
