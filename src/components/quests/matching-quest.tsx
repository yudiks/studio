'use client';

import type { MatchingPair } from '@/types';
import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Shuffle } from 'lucide-react';

interface MatchingQuestProps {
  pairs: MatchingPair[];
}

const shuffleArray = (array: any[]) => [...array].sort(() => Math.random() - 0.5);

export default function MatchingQuest({ pairs }: MatchingQuestProps) {
  const [selectedChar, setSelectedChar] = useState<MatchingPair | null>(null);
  const [selectedDesc, setSelectedDesc] = useState<MatchingPair | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const { toast } = useToast();

  const [shuffledChars, setShuffledChars] = useState<MatchingPair[]>([]);
  const [shuffledDescs, setShuffledDescs] = useState<MatchingPair[]>([]);
  
  useEffect(() => {
    setShuffledChars(shuffleArray(pairs));
    setShuffledDescs(shuffleArray(pairs));
  }, [pairs]);

  useEffect(() => {
    if (selectedChar && selectedDesc) {
      if (selectedChar.id === selectedDesc.id) {
        setMatchedPairs((prev) => [...prev, selectedChar.id]);
        toast({
          title: 'It\'s a Match!',
          description: `You correctly matched ${selectedChar.character}.`,
        });
      } else {
        toast({
          title: 'Not a Match',
          description: 'Try again!',
          variant: 'destructive',
        });
      }
      setSelectedChar(null);
      setSelectedDesc(null);
    }
  }, [selectedChar, selectedDesc, toast]);
  
  const resetGame = () => {
    setMatchedPairs([]);
    setSelectedChar(null);
    setSelectedDesc(null);
    setShuffledChars(shuffleArray(pairs));
    setShuffledDescs(shuffleArray(pairs));
  }
  
  const allMatched = matchedPairs.length === pairs.length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Match the Pairs</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">
          Match each character to their correct description.
        </p>
        
        {allMatched ? (
          <div className="text-center p-8 bg-green-500/10 rounded-lg">
            <h3 className="text-xl font-bold text-green-700 dark:text-green-400">Congratulations!</h3>
            <p className="text-muted-foreground mt-2">You've matched everyone correctly.</p>
            <Button onClick={resetGame} className="mt-4">Play Again</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Characters Column */}
            <div className="space-y-2">
              <h3 className="font-semibold text-center">Characters</h3>
              {shuffledChars.map((pair) => (
                <Button
                  key={`char-${pair.id}`}
                  variant="outline"
                  className={cn(
                    'w-full justify-start p-4 h-auto text-left',
                    selectedChar?.id === pair.id && 'ring-2 ring-primary',
                    matchedPairs.includes(pair.id) && 'bg-green-500/20 border-green-500 hover:bg-green-500/20 opacity-50'
                  )}
                  onClick={() => !matchedPairs.includes(pair.id) && setSelectedChar(pair)}
                  disabled={matchedPairs.includes(pair.id)}
                >
                  {pair.character}
                </Button>
              ))}
            </div>
            {/* Descriptions Column */}
            <div className="space-y-2">
              <h3 className="font-semibold text-center">Descriptions</h3>
              {shuffledDescs.map((pair) => (
                <Button
                  key={`desc-${pair.id}`}
                  variant="outline"
                  className={cn(
                    'w-full justify-start p-4 h-auto text-left whitespace-normal',
                    selectedDesc?.id === pair.id && 'ring-2 ring-primary',
                    matchedPairs.includes(pair.id) && 'bg-green-500/20 border-green-500 hover:bg-green-500/20 opacity-50'
                  )}
                  onClick={() => !matchedPairs.includes(pair.id) && setSelectedDesc(pair)}
                  disabled={matchedPairs.includes(pair.id)}
                >
                  {pair.description}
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
