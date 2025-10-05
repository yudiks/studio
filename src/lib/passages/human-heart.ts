import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const humanHeartImage = PlaceHolderImages.find(img => img.id === 'human-heart-1');

const content = [
    "The human heart is an incredible organ, a powerful muscle that works tirelessly every second of our lives to pump blood throughout the body. Located near the center of the chest, it's roughly the size of a fist. The heart has four hollow chambers: two atria at the top and two ventricles at the bottom. These chambers work together as a sophisticated, two-part pump.",
    "The right side of the heart has an important job. It receives deoxygenated blood—blood that has already delivered its oxygen to the body's cells and is carrying back waste products like carbon dioxide. The right ventricle then pumps this blood to the lungs. In the lungs, the carbon dioxide is released and a fresh supply of oxygen is picked up.",
    "Now the blood is oxygen-rich and bright red. It travels from the lungs to the left side of the heart. The left atrium receives this blood and passes it to the left ventricle, which is the strongest chamber of the heart. The left ventricle then pumps the oxygen-rich blood out to the rest of the body through a network of arteries, delivering the oxygen and nutrients that every cell needs to survive.",
    "This continuous circuit is known as circulation. A system of one-way valves between the chambers ensures that blood flows in only one direction, preventing it from flowing backward. This makes the heart an incredibly efficient machine, beating about 100,000 times a day and pumping thousands of gallons of blood, all without us ever having to think about it."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const humanHeart: Passage = {
  id: 'the-human-heart',
  title: 'The Human Heart',
  category: 'Science',
  imageUrl: humanHeartImage?.imageUrl || '',
  imageHint: humanHeartImage?.imageHint || 'anatomical heart',
  content,
  sentences,
  keywords: [
    { word: 'tirelessly', definition: 'With great effort or energy.', synonyms: ['indefatigably', 'relentlessly', 'unceasingly'], color: 'blue' },
    { word: 'chambers', definition: 'A large room used for formal or public events; an enclosed space or cavity.', synonyms: ['cavities', 'compartments', 'hollows'], color: 'green' },
    { word: 'deoxygenated', definition: 'Having had oxygen removed.', synonyms: ['oxygen-poor'], color: 'purple' },
    { word: 'circuit', definition: 'A complete and closed path around which a circulating electric current can flow.', synonyms: ['loop', 'lap', 'cycle'], color: 'blue' },
    { word: 'efficient', definition: 'Achieving maximum productivity with minimum wasted effort or expense.', synonyms: ['effective', 'productive', 'organized'], color: 'green' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "How many chambers does the human heart have?", options: ["One", "Two", "Four", "Six"], correctAnswer: "Four" },
      { id: 'mc2', question: "What does the right side of the heart do?", options: ["Pumps oxygen-rich blood to the body", "Pumps deoxygenated blood to the lungs", "Receives blood from the lungs", "Creates new blood cells"], correctAnswer: "Pumps deoxygenated blood to the lungs" },
      { id: 'mc3', question: "About how many times does the heart beat per day?", options: ["1,000", "10,000", "100,000", "1,000,000"], correctAnswer: "100,000" },
    ],
    sequencing: [
      { id: 'seq1', event: 'The right side of the heart receives deoxygenated blood from the body.' },
      { id: 'seq2', event: 'It pumps this blood to the lungs to get oxygen.' },
      { id: 'seq3', event: 'The left side of the heart receives oxygen-rich blood from the lungs.' },
      { id: 'seq4', event: 'It pumps this blood out to the rest of the body.' },
    ],
    matching: [
      { id: 'match1', item1: 'Atria', item2: 'The two upper chambers of the heart.' },
      { id: 'match2', item1: 'Ventricles', item2: 'The two lower, more powerful chambers.' },
      { id: 'match3', item1: 'Valves', item2: 'Ensure blood flows in only one direction.' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that names the four chambers.", correctSentenceIndex: 2 },
      { id: 'ev2', question: "Find the sentence that explains what heart valves do.", correctSentenceIndex: 6 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "The human heart is a powerful ______ that works tirelessly.", correctAnswer: 'muscle' },
      { id: 'fib2', question: "The heart has four ______: two atria and two ventricles.", correctAnswer: 'chambers' },
      { id: 'fib3', question: "The right side of the heart receives ______ blood from the body.", correctAnswer: 'deoxygenated' },
      { id: 'fib4', question: "The left side pumps oxygen-rich blood to the rest of the ______.", correctAnswer: 'body' },
      { id: 'fib5', question: "______ between the chambers ensure that blood flows in only one direction.", correctAnswer: 'Valves' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'What is the main job of the human heart?' },
      { id: 'sa2', question: 'What is the difference between the blood on the right side and left side of the heart?' },
    ]
  },
};
