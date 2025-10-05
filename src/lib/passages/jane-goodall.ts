import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const janeGoodallImage = PlaceHolderImages.find(img => img.id === 'jane-goodall-1');

const content = [
    "Dr. Jane Goodall is a world-renowned primatologist and anthropologist, famous for her groundbreaking 60-year study of wild chimpanzees in Gombe Stream National Park, Tanzania. Beginning her research in 1960 with little more than a notebook and binoculars, she immersed herself in their world, observing them with patience and empathy. At the time, it was unheard of for a young woman with no scientific degree to conduct such research, but her passion and determination won her the support of the famous paleoanthropologist Louis Leakey.",
    "Goodall's methods were unconventional. Instead of just observing from a distance, she gained the trust of the chimpanzee community, giving them names instead of numbers and describing their vivid personalities and emotions. This approach was initially criticized by the scientific community but is now widely accepted. It allowed her to make intimate observations that no one else had.",
    "Her discoveries transformed our understanding of primates and our own species. She was the first to observe chimpanzees making and using tools—stripping leaves from twigs to 'fish' for termites—a behavior previously thought to be exclusive to humans. She also documented their complex social structures, their capacity for compassion and brutality, and even their participation in what could be described as primitive warfare.",
    "Her work challenged the long-held belief that humans were completely separate and unique from the rest of the animal kingdom, showing just how much we share with our closest living relatives. Today, Dr. Goodall is a global icon for conservation. She spends nearly 300 days a year traveling, speaking about the threats facing chimpanzees and advocating for the protection of their habitats through the Jane Goodall Institute and its youth program, Roots & Shoots, which empowers young people to make a difference in their communities."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const janeGoodall: Passage = {
  id: 'jane-goodall',
  title: 'Jane Goodall and the Chimpanzees',
  category: 'Biography',
  imageUrl: janeGoodallImage?.imageUrl || '',
  imageHint: janeGoodallImage?.imageHint || 'chimpanzee africa',
  content,
  sentences,
  keywords: [
    { word: 'primatologist', definition: 'A person who studies primates.', synonyms: ['zoologist', 'biologist'], color: 'blue' },
    { word: 'anthropologist', definition: 'A person who studies human societies and cultures and their development.', synonyms: ['sociologist', 'archaeologist'], color: 'green' },
    { word: 'immersed', definition: 'Involved deeply in a particular activity or interest.', synonyms: ['absorbed', 'engrossed', 'occupied'], color: 'purple' },
    { word: 'paleoanthropologist', definition: 'A person who studies the origins and predecessors of the present human species, using fossils and other remains.', synonyms: ['archaeologist', 'historian'], color: 'blue' },
    { word: 'advocating', definition: 'Publicly recommending or supporting.', synonyms: ['supporting', 'promoting', 'championing'], color: 'green' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "Where did Jane Goodall conduct her famous chimpanzee research?", options: ["The Amazon Rainforest", "Gombe Stream National Park, Tanzania", "The forests of India", "Madagascar"], correctAnswer: "Gombe Stream National Park, Tanzania" },
      { id: 'mc2', question: "What groundbreaking behavior did she first observe in chimpanzees?", options: ["Using language", "Farming", "Making and using tools", "Building houses"], correctAnswer: "Making and using tools" },
      { id: 'mc3', question: "What did Goodall's work challenge?", options: ["The idea that chimpanzees are smart", "The belief that humans were unique from other animals", "The importance of conservation", "The methods of Louis Leakey"], correctAnswer: "The belief that humans were unique from other animals" },
    ],
    sequencing: [
      { id: 'seq1', event: 'Jane Goodall begins her research in Gombe in 1960.' },
      { id: 'seq2', event: 'She gains the trust of the wild chimpanzees.' },
      { id: 'seq3', event: 'She observes chimpanzees making and using tools.' },
      { id: 'seq4', event: 'She becomes a global advocate for conservation.' },
    ],
    matching: [
      { id: 'match1', item1: 'Gombe', item2: 'The national park where she conducted her research.' },
      { id: 'match2', item1: 'Tool Use', item2: 'A key discovery that challenged beliefs about human uniqueness.' },
      { id: 'match3', item1: 'Roots & Shoots', item2: 'Her program to empower young people to help the environment.' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that states who sponsored her initial research.", correctSentenceIndex: 1 },
      { id: 'ev2', question: "Find the sentence that lists some of her key observations about chimp society.", correctSentenceIndex: 4 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "Dr. Jane Goodall is a world-renowned ______.", correctAnswer: 'primatologist' },
      { id: 'fib2', question: "She began her research in ______ in Gombe Stream National Park.", correctAnswer: '1960' },
      { id: 'fib3', question: "Her passion won her the support of the famous ______ Louis Leakey.", correctAnswer: 'paleoanthropologist' },
      { id: 'fib4', question: "She was the first to observe chimpanzees making and using ______.", correctAnswer: 'tools' },
      { id: 'fib5', question: "Today, Dr. Goodall is a global icon for ______.", correctAnswer: 'conservation' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'What was considered unusual about Jane Goodall when she began her research?' },
      { id: 'sa2', question: 'In what ways did Jane Goodall\'s discoveries change how we see humans and animals?' },
    ]
  },
};
