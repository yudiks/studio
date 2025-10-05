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
  character: string;
  description: string;
};

export type EvidenceQuestion = {
  id: string;
  question: string;
  correctSentenceIndex: number;
};

export type Quests = {
  multipleChoice: MultipleChoiceQuestion[];
  sequencing: SequencingItem[];
  matching: MatchingPair[];
  evidence: EvidenceQuestion[];
};

export type StoryData = {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
  content: string[];
  sentences: string[];
  quests: Quests;
};
