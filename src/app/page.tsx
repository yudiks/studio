import AppLayout from '@/components/app-layout';
import { storyData } from '@/lib/data';
import StoryReader from '@/components/story-reader';
import QuestZone from '@/components/quest-zone';
import ExplorersJournal from '@/components/explorers-journal';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <header className="py-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
            {storyData.title}
          </h1>
        </header>

        <section id="story">
          <StoryReader story={storyData} />
        </section>

        <section id="quests">
          <h2 className="text-3xl font-bold mb-4">Comprehension Quest</h2>
          <QuestZone quests={storyData.quests} storySoFar={storyData.content.join('\n\n')} />
        </section>

        <section id="journal">
          <h2 className="text-3xl font-bold mb-4">My Explorer's Journal</h2>
          <Card>
            <CardContent className="p-6">
              <ExplorersJournal />
            </CardContent>
          </Card>
        </section>
      </div>
    </AppLayout>
  );
}
