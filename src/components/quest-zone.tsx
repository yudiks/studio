import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ListOrdered, Puzzle, BrainCircuit, Type, MessageSquare, FileQuestion, Edit3 } from 'lucide-react';
import { Quests } from "@/types";
import MultipleChoiceQuest from "./quests/multiple-choice-quest";
import SequencingQuest from "./quests/sequencing-quest";
import MatchingQuest from "./quests/matching-quest";
import PredictionQuest from "./quests/prediction-quest";
import FillInTheBlankQuest from "./quests/fill-in-the-blank-quest";
import ShortAnswerQuest from "./quests/short-answer-quest";


interface QuestZoneProps {
    quests: Quests;
    storySoFar: string;
}

export default function QuestZone({ quests, storySoFar }: QuestZoneProps) {
  const hasMultipleChoice = quests.multipleChoice && quests.multipleChoice.length > 0;
  const hasSequencing = quests.sequencing && quests.sequencing.length > 0;
  const hasMatching = quests.matching && quests.matching.length > 0;
  const hasPrediction = storySoFar && storySoFar.length > 0;
  const hasFillInTheBlank = quests.fillInTheBlank && quests.fillInTheBlank.length > 0;
  const hasShortAnswer = quests.shortAnswer && quests.shortAnswer.length > 0;

  const tabs = [
    { value: 'multiple-choice', label: 'Multiple Choice', icon: FileQuestion, condition: hasMultipleChoice },
    { value: 'fill-in-the-blank', label: 'Fill in the Blank', icon: Edit3, condition: hasFillInTheBlank },
    { value: 'short-answer', label: 'Short Answer', icon: MessageSquare, condition: hasShortAnswer },
    { value: 'sequencing', label: 'Sequencing', icon: ListOrdered, condition: hasSequencing },
    { value: 'matching', label: 'Matching', icon: Puzzle, condition: hasMatching },
    { value: 'prediction', label: 'Predict', icon: BrainCircuit, condition: hasPrediction },
  ].filter(tab => tab.condition);

  if (tabs.length === 0) {
    return null;
  }

  const defaultTab = tabs[0].value;

  return (
    <Tabs defaultValue={defaultTab} className="w-full">
      <TabsList className={`grid w-full h-auto grid-cols-${tabs.length}`}>
        {tabs.map(tab => (
            <TabsTrigger key={tab.value} value={tab.value} className="flex gap-2">
                <tab.icon className="size-4" /> {tab.label}
            </TabsTrigger>
        ))}
      </TabsList>
      
      {hasMultipleChoice && (
        <TabsContent value="multiple-choice">
          <MultipleChoiceQuest questions={quests.multipleChoice} />
        </TabsContent>
      )}
      {hasFillInTheBlank && (
        <TabsContent value="fill-in-the-blank">
          <FillInTheBlankQuest questions={quests.fillInTheBlank} />
        </TabsContent>
      )}
      {hasShortAnswer && (
        <TabsContent value="short-answer">
          <ShortAnswerQuest questions={quests.shortAnswer} />
        </TabsContent>
      )}
      {hasSequencing && (
        <TabsContent value="sequencing">
          <SequencingQuest items={quests.sequencing} />
        </TabsContent>
      )}
      {hasMatching && (
        <TabsContent value="matching">
          <MatchingQuest pairs={quests.matching} />
        </TabsContent>
      )}
      {hasPrediction && (
        <TabsContent value="prediction">
          <PredictionQuest storySoFar={storySoFar} />
        </TabsContent>
      )}
    </Tabs>
  )
}
