'use client';

import { useState, useEffect } from 'react';
import { passages } from '@/lib/data';
import { Passage } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, BookOpen, Coffee } from 'lucide-react';
import Link from 'next/link';
import { useScheduleStore } from '@/hooks/use-schedule-store';
import { getWeek, startOfWeek, addDays, format, isSunday, isToday } from 'date-fns';
import { cn } from '@/lib/utils';

// Simple pseudo-random number generator for consistent shuffling based on a seed
const mulberry32 = (a: number) => {
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}

const shuffleArray = <T,>(array: T[], seed: number): T[] => {
  const newArr = [...array];
  const random = mulberry32(seed);
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

export default function WeeklySchedule() {
  const { completedPassages, toggleCompletion } = useScheduleStore();
  const [weekSchedule, setWeekSchedule] = useState<{ day: string; date: string, passage: Passage | null; isToday: boolean }[]>([]);

  useEffect(() => {
    const now = new Date();
    const weekNumber = getWeek(now);
    const year = now.getFullYear();
    const seed = year * 100 + weekNumber;

    const shuffledPassages = shuffleArray(passages, seed);

    const start = startOfWeek(now, { weekStartsOn: 1 }); // Monday
    const schedule = Array.from({ length: 7 }).map((_, i) => {
      const dayDate = addDays(start, i);
      return {
        day: format(dayDate, 'EEEE'),
        date: format(dayDate, 'MMM do'),
        passage: !isSunday(dayDate) ? shuffledPassages[i % shuffledPassages.length] : null,
        isToday: isToday(dayDate),
      };
    });

    setWeekSchedule(schedule);
  }, []);

  if (weekSchedule.length === 0) {
    return <div>Loading schedule...</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {weekSchedule.map(({ day, date, passage, isToday }, index) => {
        const isCompleted = passage ? completedPassages[passage.id] : false;
        
        return (
          <Card key={index} className={cn("flex flex-col", isToday ? 'border-primary ring-2 ring-primary' : '', isCompleted ? 'bg-muted/50' : '')}>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                    <CardTitle>{day}</CardTitle>
                    <CardDescription>{date}</CardDescription>
                </div>
                {isToday && <span className="text-xs font-bold text-primary">TODAY</span>}
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              {passage ? (
                <div className='space-y-2'>
                  <h4 className="font-semibold">{passage.title}</h4>
                  <p className="text-sm text-muted-foreground">{passage.category}</p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                  <Coffee className="size-8 mb-2" />
                  <p className="font-semibold">Holiday!</p>
                  <p className="text-sm">Enjoy your day off.</p>
                </div>
              )}
            </CardContent>
            {passage && (
              <CardFooter className="flex flex-col sm:flex-row gap-2">
                <Button asChild variant="outline" className="w-full">
                  <Link href={`/passages/${passage.id}`}>
                    <BookOpen className="mr-2" /> Read
                  </Link>
                </Button>
                <Button onClick={() => toggleCompletion(passage.id)} variant={isCompleted ? 'secondary' : 'default'} className="w-full">
                  <CheckCircle2 className="mr-2" /> {isCompleted ? 'Mark Incomplete' : 'Mark as Done'}
                </Button>
              </CardFooter>
            )}
          </Card>
        );
      })}
    </div>
  );
}
