import AppLayout from '@/components/app-layout';
import SpellingQuest from '@/components/spelling-quest';
import { passages } from '@/lib/data';
import { Keyword } from '@/types';

function getAllKeywords() {
  const allKeywords: Keyword[] = [];
  const seenWords = new Set<string>();

  passages.forEach(passage => {
    passage.keywords.forEach(keyword => {
      if (!seenWords.has(keyword.word.toLowerCase())) {
        allKeywords.push(keyword);
        seenWords.add(keyword.word.toLowerCase());
      }
    });
  });

  return allKeywords;
}

export default function SpellingPage() {
  const keywords = getAllKeywords();

  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <header className="py-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
            Spelling Quest
          </h1>
          <p className="text-center text-muted-foreground mt-2">Test your spelling skills with words from the passages.</p>
        </header>

        <section>
          <SpellingQuest keywords={keywords} />
        </section>
      </div>
    </AppLayout>
  );
}
