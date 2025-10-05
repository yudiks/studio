import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ListOrdered, Puzzle, BrainCircuit } from 'lucide-react';
import { Quests } from "@/types";
import MultipleChoiceQuest from "./quests/multiple-choice-quest";
import SequencingQuest from "./quests/sequencing-quest";
import MatchingQuest from "./quests/matching-quest";
import PredictionQuest from "./quests/prediction-quest";
import { FileQuestion } from "lucide-react";

interface QuestZoneProps {
    quests: Quests;
    storySoFar: string;
}

export default function QuestZone({ quests, storySoFar }: QuestZoneProps) {
  return (
    <Tabs defaultValue="multiple-choice" className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
        <TabsTrigger value="multiple-choice" className="flex gap-2">
          <FileQuestion className="size-4" /> Multiple Choice
        </TabsTrigger>
        <TabsTrigger value="sequencing" className="flex gap-2">
          <ListOrdered className="size-4" /> Sequencing
        </TabsTrigger>
        <TabsTrigger value="matching" className="flex gap-2">
          <Puzzle className="size-4" /> Matching
        </TabsTrigger>
        <TabsTrigger value="prediction" className="flex gap-2">
          <BrainCircuit className="size-4" /> Predict
        </TabsTrigger>
      </TabsList>
      <TabsContent value="multiple-choice">
        <MultipleChoiceQuest questions={quests.multipleChoice} />
      </TabsContent>
      <TabsContent value="sequencing">
        <SequencingQuest items={quests.sequencing} />
      </TabsContent>
      <TabsContent value="matching">
        <MatchingQuest pairs={quests.matching} />
      </TabsContent>
      <TabsContent value="prediction">
        <PredictionQuest storySoFar={storySoFar} />
      </TabsContent>
    </Tabs>
  )
}
