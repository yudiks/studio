export type MultipleChoiceQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
};

export type SequencingItem = {
  id: string;
  event: string;
};

export type MatchingPair = {
  id: string;
  item1: string;
  item2: string;
};

export type EvidenceQuestion = {
  id: string;
  question: string;
  correctSentenceIndex: number;
};

export type FillInTheBlankQuestion = {
  id: string;
  question: string;
  correctAnswer: string;
};

export type ShortAnswerQuestion = {
  id: string;
  question: string;
};

export type Keyword = {
  word: string;
  definition: string;
  synonyms: string[];
  color: 'blue' | 'green' | 'purple';
};

export type Quests = {
  multipleChoice: MultipleChoiceQuestion[];
  sequencing: SequencingItem[];
  matching: MatchingPair[];
  evidence: EvidenceQuestion[];
  fillInTheBlank: FillInTheBlankQuestion[];
  shortAnswer: ShortAnswerQuestion[];
};

export type Passage = {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  imageHint: string;
  content: string[];
  sentences: string[];
  quests: Quests;
  keywords: Keyword[];
};
