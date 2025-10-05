
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const janeGoodallImage = PlaceHolderImages.find(img => img.id === 'jane-goodall-1');

const content = [
    "Dr. Jane Goodall is a world-renowned primatologist, anthropologist, and conservationist, celebrated for her groundbreaking 60-year study of wild chimpanzees in Gombe Stream National Park, Tanzania. Beginning her research in 1960 with little more than a notebook, a pair of binoculars, and an unyielding passion, she immersed herself in their world. At the time, it was unheard of for a young woman with no university degree to conduct such field research, but her incredible patience and insightful observations won her the support of the famous paleoanthropologist Louis Leakey, who believed she had the right temperament for the job.",
    "Goodall's methods were unconventional and, at first, controversial. Instead of treating the chimpanzees as anonymous research subjects, she gained their trust over many months, giving them names like David Greybeard and Goliath instead of assigning them numbers. She described their vivid personalities, complex social relationships, and emotional lives, which included joy, sorrow, and family bonds. This empathetic approach was initially criticized by the rigid scientific community of the day but is now widely accepted as essential for studying animal behavior. It allowed her to make intimate observations that no one else had ever witnessed.",
    "Her patient research yielded astonishing discoveries that transformed our understanding of primates and, by extension, our own species. She was the first to observe chimpanzees making and using tools—stripping leaves from twigs to 'fish' for termites in their mounds. This single observation shattered the long-held belief that tool-making was a behavior exclusive to humans, forcing science to redefine what it meant to be human. She also documented their complex social structures, their capacity for compassion and altruism, and, disturbingly, their participation in brutal, coordinated attacks on other chimp groups, which could be described as primitive warfare.",
    "Her work challenged the prevailing scientific belief that humans were completely separate and unique from the rest of the animal kingdom, demonstrating just how much we share with our closest living relatives. After decades in the field, Dr. Goodall transitioned from scientist to activist. Today, she is a global icon for conservation, spending nearly 300 days a year traveling and speaking about the threats facing chimpanzees, such as habitat loss and illegal trafficking. She advocates for the protection of all species and their habitats through the Jane Goodall Institute and its youth program, Roots & Shoots, which empowers young people around the world to make a positive difference for people, animals, and the environment."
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
      { id: 'ev1', question: "Find the sentence that states who sponsored her initial research.", correctSentenceIndex: 2 },
      { id: 'ev2', question: "Find the sentence that lists some of her key observations about chimp society.", correctSentenceIndex: 7 },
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
