import Link from 'next/link';
import Image from 'next/image';
import { passages } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/components/app-layout';

export default function PassagesPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <header className="py-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
            Choose Your Adventure
          </h1>
          <p className="text-center text-muted-foreground mt-2">Select a passage to begin your comprehension quest.</p>
        </header>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {passages.map((passage) => (
            <Link key={passage.id} href={`/passages/${passage.id}`} legacyBehavior>
              <a className="block rounded-lg overflow-hidden group transition-all hover:scale-[1.02] hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background">
                <Card className="h-full flex flex-col">
                  <CardHeader className="p-0">
                    <div className="relative aspect-[16/9] w-full">
                      <Image
                        src={passage.imageUrl}
                        alt={passage.title}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                        data-ai-hint={passage.imageHint}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-grow p-4">
                    <Badge variant="secondary" className="w-fit mb-2">{passage.category}</Badge>
                    <CardTitle className="text-xl mb-2 flex-grow">{passage.title}</CardTitle>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                        {passage.content[0]}
                    </p>
                  </CardContent>
                </Card>
              </a>
            </Link>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
