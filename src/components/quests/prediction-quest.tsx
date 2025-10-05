'use client';

import { useState } from 'react';
import { predictNextChapterAction } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

interface PredictionQuestProps {
  storySoFar: string;
}

const formSchema = z.object({
  prediction: z.string().min(10, {
    message: "Prediction must be at least 10 characters.",
  }),
});

export default function PredictionQuest({ storySoFar }: PredictionQuestProps) {
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prediction: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setFeedback(null);
    try {
      const result = await predictNextChapterAction({
        storySoFar: storySoFar,
        studentPrediction: values.prediction,
      });
      setFeedback(result.feedback);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Could not get feedback. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Predict the Next Chapter</CardTitle>
        <CardDescription>
          Based on what you've read, what do you think will happen next?
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="prediction"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Prediction</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="I think Finn will find..."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Getting Feedback...
                </>
              ) : (
                'Get Feedback from AI'
              )}
            </Button>
          </form>
        </Form>
        {feedback && (
          <Card className="mt-6 bg-accent/20 border-accent">
            <CardHeader>
                <CardTitle className='flex items-center gap-2'><Sparkles className="text-accent"/> AI Feedback</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm whitespace-pre-wrap">{feedback}</p>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
