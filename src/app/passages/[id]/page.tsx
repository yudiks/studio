import { notFound } from 'next/navigation';
import AppLayout from '@/components/app-layout';
import { passages } from '@/lib/data';
import StoryReader from '@/components/story-reader';
import QuestZone from '@/components/quest-zone';
import ExplorersJournal from '@/components/explorers-journal';
import { Card, CardContent } from '@/components/ui/card';
import { Passage } from '@/types';

interface PassagePageProps {
  params: {
    id: string;
  };
}

function getPassage(id: string): Passage | undefined {
  return passages.find((p) => p.id === id);
}

export default function PassagePage({ params }: PassagePageProps) {
  const passage = getPassage(params.id);

  if (!passage) {
    notFound();
  }

  const storySoFar = passage.content.join('\\n\\n');

  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <header className="py-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
            {passage.title}
          </h1>
        </header>

        <section id="story">
          <StoryReader passage={passage} />
        </section>

        <section id="quests">
          <h2 className="text-3xl font-bold mb-4">Comprehension Quest</h2>
          <QuestZone quests={passage.quests} storySoFar={storySoFar} />
        </section>

        <section id="journal">
          <h2 className="text-3xl font-bold mb-4">My Explorer's Journal</h2>
          <Card>
            <CardContent className="p-6">
              <ExplorersJournal passageTitle={passage.title} />
            </CardContent>
          </Card>
        </section>
      </div>
    </AppLayout>
  );
}

// This function generates the static paths for each passage
export async function generateStaticParams() {
  return passages.map((passage) => ({
    id: passage.id,
  }));
}
