import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const einsteinImage = PlaceHolderImages.find(img => img.id === 'einstein-1');

const content = [
    "Albert Einstein, born in Germany in 1879, is one of the most famous and influential scientists in history. His name has become synonymous with genius. He is best known for his theory of relativity, which fundamentally changed our understanding of space, time, gravity, and the universe. His equation, E=mc², which explains the relationship between energy and mass, is arguably the world's most famous equation.",
    "In 1905, a period often called his 'annus mirabilis' or 'miracle year,' Einstein published four groundbreaking papers that would revolutionize the field of physics. One paper introduced the theory of special relativity. Another explained the photoelectric effect, which describes how light can behave as both a wave and a particle. A third paper explained Brownian motion, providing evidence for the existence of atoms. This incredible output from a young patent clerk stunned the scientific world.",
    "It was his work on the photoelectric effect, not relativity, that earned him the Nobel Prize in Physics in 1921. This discovery was a key step in the development of quantum theory. Later in his career, he expanded on special relativity to create the theory of general relativity, which described gravity as a curvature of spacetime caused by mass and energy.",
    "Einstein's work laid the foundation for modern physics and has had a profound impact on technology, including the development of nuclear energy and the Global Positioning System (GPS), which needs to account for relativistic effects to function accurately. Fleeing Nazi Germany in the 1930s, he spent the rest of his life in the United States, becoming a passionate advocate for peace and civil rights."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const einstein: Passage = {
  id: 'albert-einstein',
  title: 'Albert Einstein: A Brief Bio',
  category: 'Biography',
  imageUrl: einsteinImage?.imageUrl || '',
  imageHint: einsteinImage?.imageHint || 'Albert Einstein',
  content,
  sentences,
  keywords: [
    { word: 'relativity', definition: 'The absence of standards of absolute and universal application.', synonyms: ['interconnection', 'relationship'], color: 'blue' },
    { word: 'fundamentally', definition: 'In a central or primary way.', synonyms: ['basically', 'essentially', 'primarily'], color: 'green' },
    { word: 'groundbreaking', definition: 'Innovative; pioneering.', synonyms: ['revolutionary', 'pioneering', 'innovative'], color: 'purple' },
    { word: 'revolutionize', definition: 'Change (something) radically or fundamentally.', synonyms: ['transform', 'reform', 'overhaul'], color: 'blue' },
    { word: 'profound', definition: 'Very great or intense.', synonyms: ['deep', 'intense', 'keen'], color: 'green' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "What is Einstein's most famous equation?", options: ["F=ma", "a²+b²=c²", "E=mc²", "H₂O"], correctAnswer: "E=mc²" },
      { id: 'mc2', question: "For which discovery did Einstein win the Nobel Prize?", options: ["Theory of Relativity", "The Photoelectric Effect", "Black Holes", "E=mc²"], correctAnswer: "The Photoelectric Effect" },
      { id: 'mc3', question: "What is 1905 often called for Einstein?", options: ["His birth year", "His 'miracle year'", "His final year", "His graduation year"], correctAnswer: "His 'miracle year'" },
    ],
    sequencing: [
      { id: 'seq1', event: 'Einstein is born in Germany.' },
      { id: 'seq2', event: 'He has a "miracle year" in 1905, publishing four major papers.' },
      { id: 'seq3', event: 'He wins the Nobel Prize in Physics in 1921.' },
      { id: 'seq4', event: 'His work lays the foundation for modern physics.' },
    ],
    matching: [
      { id: 'match1', item1: 'E=mc²', item2: 'Equation showing the relationship between energy and mass.' },
      { id: 'match2', item1: 'Theory of Relativity', item2: 'Changed understanding of space, time, and gravity.' },
      { id: 'match3', item1: 'Photoelectric Effect', item2: 'The work that won him the Nobel Prize.' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that mentions his most famous equation.", correctSentenceIndex: 1 },
      { id: 'ev2', question: "Find the sentence that names his 'miracle year'.", correctSentenceIndex: 2 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "Einstein is best known for his theory of ______.", correctAnswer: 'relativity' },
      { id: 'fib2', question: "His equation, E=mc², explains the relationship between energy and ______.", correctAnswer: 'mass' },
      { id: 'fib3', question: "In 1905, he published four ______ papers.", correctAnswer: 'groundbreaking' },
      { id: 'fib4', question: "He explained the ______, which describes how light can behave as a wave and a particle.", correctAnswer: 'photoelectric effect' },
      { id: 'fib5', question: "His work had a ______ impact on technology.", correctAnswer: 'profound' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'What does the equation E=mc² explain?' },
      { id: 'sa2', question: 'Name one technology that was impacted by Einstein\'s work.' },
    ]
  },
};
