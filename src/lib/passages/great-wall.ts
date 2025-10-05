import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const greatWallImage = PlaceHolderImages.find(img => img.id === 'great-wall-1');

const content = [
    "The Great Wall of China is not a single, continuous wall but a vast network of fortifications stretching over 13,000 miles across northern China. Built over centuries by various Chinese dynasties, its primary purpose was to protect the Chinese Empire from invasions by nomadic groups from the Eurasian Steppe. The earliest sections of the wall date back as far as the 7th century BCE.",
    "The most famous and best-preserved sections of the wall were built by the Ming Dynasty (1368–1644). Construction of the Ming wall was a massive undertaking, involving millions of soldiers, peasants, and prisoners. The materials used varied depending on the region, from compacted earth and wood in the plains to brick and cut stone in the mountains. It is considered one of the most impressive architectural feats in human history.",
    "The wall was more than just a physical barrier. It was an integrated military defense system. It featured watchtowers for observing the enemy, barracks for troops, and signaling stations for communication. Soldiers used smoke signals by day and fire by night to rapidly transmit messages about enemy movements along the wall's length. This allowed for quick deployment of reinforcements to threatened areas.",
    "While it was not always successful in preventing invasions—invaders sometimes bribed guards or simply went around the wall—it served as a powerful symbol of Chinese strength and a psychological deterrent. It also controlled trade and immigration along the Silk Road. Today, the Great Wall stands as a UNESCO World Heritage site and a testament to the incredible perseverance and ingenuity of ancient China, attracting millions of tourists each year."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const greatWall: Passage = {
  id: 'great-wall-of-china',
  title: 'The Great Wall of China',
  category: 'History',
  imageUrl: greatWallImage?.imageUrl || '',
  imageHint: greatWallImage?.imageHint || 'great wall',
  content,
  sentences,
  keywords: [
    { word: 'fortifications', definition: 'A defensive wall or other reinforcement built to strengthen a place against attack.', synonyms: ['defenses', 'ramparts', 'bulwarks'], color: 'blue' },
    { word: 'dynasties', definition: 'A line of hereditary rulers of a country.', synonyms: ['empires', 'regimes', 'houses'], color: 'green' },
    { word: 'nomadic', definition: 'Living the life of a nomad; wandering.', synonyms: ['roving', 'migratory', 'wandering'], color: 'purple' },
    { word: 'architectural', definition: 'Relating to the art or practice of designing and constructing buildings.', synonyms: ['structural', 'constructional', 'design'], color: 'blue' },
    { word: 'deterrent', definition: 'A thing that discourages or is intended to discourage someone from doing something.', synonyms: ['disincentive', 'discouragement', 'hindrance'], color: 'green' },
    { word: 'ingenuity', definition: 'The quality of being clever, original, and inventive.', synonyms: ['creativity', 'inventiveness', 'cleverness'], color: 'purple' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "What was the main purpose of the Great Wall?", options: ["To keep animals in", "To serve as a road", "To protect against invasions", "For decoration"], correctAnswer: "To protect against invasions" },
      { id: 'mc2', question: "Which dynasty built the most famous parts of the wall?", options: ["Han Dynasty", "Ming Dynasty", "Qin Dynasty", "Tang Dynasty"], correctAnswer: "Ming Dynasty" },
      { id: 'mc3', question: "How long is the Great Wall of China?", options: ["1,300 miles", "3,000 miles", "13,000 miles", "30,000 miles"], correctAnswer: "13,000 miles" },
    ],
    sequencing: [
      { id: 'seq1', event: 'Various Chinese dynasties build fortifications.' },
      { id: 'seq2', event: 'The Ming Dynasty builds the most well-known sections.' },
      { id: 'seq3', event: 'The wall is used for military defense and communication.' },
      { id: 'seq4', event: 'The Great Wall becomes a UNESCO World Heritage site.' },
    ],
    matching: [
      { id: 'match1', item1: 'Ming Dynasty', item2: 'Built the most famous sections of the wall.' },
      { id: 'match2', item1: 'Watchtowers', item2: 'Used for signaling and defense.' },
      { id: 'match3', item1: 'Nomadic groups', item2: 'The primary invaders the wall was built to stop.' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that explains the wall's main purpose.", correctSentenceIndex: 1 },
      { id: 'ev2', question: "Find the sentence that explains how soldiers communicated along the wall.", correctSentenceIndex: 4 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "The Great Wall of China is a vast network of ______.", correctAnswer: 'fortifications' },
      { id: 'fib2', question: "Its primary purpose was to protect the Chinese Empire from ______.", correctAnswer: 'invasions' },
      { id: 'fib3', question: "The wall featured watchtowers, barracks, and ______ stations.", correctAnswer: 'signaling' },
      { id: 'fib4', question: "The wall served as a powerful symbol of Chinese ______.", correctAnswer: 'strength' },
      { id: 'fib5', question: "Today, it stands as a ______ World Heritage site.", correctAnswer: 'UNESCO' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'Besides being a physical barrier, what other purpose did the Great Wall serve?' },
      { id: 'sa2', question: 'Who was involved in the construction of the wall?' },
    ]
  },
};
