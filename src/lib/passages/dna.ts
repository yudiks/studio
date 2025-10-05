import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const dnaImage = PlaceHolderImages.find(img => img.id === 'dna-1');

const content = [
    "Deoxyribonucleic acid, or DNA, is the molecule that carries the genetic instructions for the development, functioning, growth, and reproduction of all known living organisms and many viruses. Often described as the 'blueprint of life,' DNA contains the specific instructions that make each type of living creature unique. It's a long molecule shaped like a twisted ladder, a structure known to scientists as a double helix.",
    "The 'rungs' of this DNA ladder are made of pairs of four chemical bases: adenine (A), guanine (G), cytosine (C), and thymine (T). The sequence of these bases along the DNA strand determines the genetic instructions. It's like a four-letter alphabet that spells out the recipe for life. A key rule of this structure is that 'A' always pairs with 'T', and 'C' always pairs with 'G'. This is called complementary base pairing.",
    "This elegant structure is the key to DNA's ability to replicate itself with remarkable accuracy. During cell division, the double helix 'unzips,' and each strand serves as a template to create a new, complementary strand. This ensures that the complete set of genetic information is passed down faithfully from one generation to the next, whether from a parent cell to a daughter cell or from a parent organism to its offspring.",
    "The discovery of the double helix structure by James Watson and Francis Crick in 1953 was a monumental achievement in the history of biology. Their work was heavily based on the X-ray diffraction images of DNA taken by Rosalind Franklin and Maurice Wilkins. This breakthrough has paved the way for countless advances in medicine, genetics, agriculture, and biotechnology, allowing scientists to understand diseases, develop new treatments, and even solve crimes through DNA fingerprinting."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const dna: Passage = {
  id: 'what-is-dna',
  title: 'What is DNA?',
  category: 'Science',
  imageUrl: dnaImage?.imageUrl || '',
  imageHint: dnaImage?.imageHint || 'dna helix',
  content,
  sentences,
  keywords: [
    { word: 'reproduction', definition: 'The production of offspring by a sexual or asexual process.', synonyms: ['procreation', 'breeding', 'propagation'], color: 'blue' },
    { word: 'double helix', definition: 'A pair of parallel helices intertwined about a common axis, especially that in the structure of the DNA molecule.', synonyms: ['spiral', 'coil', 'twist'], color: 'green' },
    { word: 'replicate', definition: 'Make an exact copy of; reproduce.', synonyms: ['copy', 'duplicate', 'reproduce'], color: 'purple' },
    { word: 'monumental', definition: 'Great in importance, extent, or size.', synonyms: ['huge', 'massive', 'significant'], color: 'blue' },
    { word: 'biotechnology', definition: 'The exploitation of biological processes for industrial and other purposes, especially the genetic manipulation of microorganisms for the production of antibiotics, hormones, etc.', synonyms: ['bioengineering', 'genetics'], color: 'green' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "What is the shape of a DNA molecule called?", options: ["A single line", "A circle", "A double helix", "A pyramid"], correctAnswer: "A double helix" },
      { id: 'mc2', question: "Which base does Adenine (A) always pair with?", options: ["Guanine (G)", "Cytosine (C)", "Thymine (T)", "Adenine (A)"], correctAnswer: "Thymine (T)" },
      { id: 'mc3', question: "Who are the two scientists credited with discovering the DNA structure?", options: ["Watson and Crick", "Goodall and Leakey", "Curie and Curie", "Einstein and Newton"], correctAnswer: "Watson and Crick" },
    ],
    sequencing: [
      { id: 'seq1', event: 'DNA exists as a double helix in the cell.' },
      { id: 'seq2', event: 'The sequence of four bases (A, T, C, G) holds genetic instructions.' },
      { id: 'seq3', event: 'The structure allows DNA to replicate itself accurately.' },
      { id: 'seq4', event: 'Genetic information is passed to the next generation.' },
    ],
    matching: [
      { id: 'match1', item1: 'Double Helix', item2: 'The "twisted ladder" shape of DNA.' },
      { id: 'match2', item1: 'A, T, C, G', item2: 'The four chemical bases that make up the "rungs".' },
      { id: 'match3', item1: 'Rosalind Franklin', item2: 'A scientist whose work was crucial to the DNA discovery.' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that uses an analogy to describe DNA's shape.", correctSentenceIndex: 1 },
      { id: 'ev2', question: "Find the sentence that names the four scientists involved in the discovery.", correctSentenceIndex: 6 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "DNA is often described as the '______ of life.'", correctAnswer: 'blueprint' },
      { id: 'fib2', question: "The 'rungs' of the DNA ladder are made of four chemical ______.", correctAnswer: 'bases' },
      { id: 'fib3', question: "The specific ______ of these bases determines the instructions in a gene.", correctAnswer: 'sequence' },
      { id: 'fib4', question: "This structure allows DNA to ______ itself with remarkable accuracy.", correctAnswer: 'replicate' },
      { id: 'fib5', question: "The discovery was a ______ achievement in biology.", correctAnswer: 'monumental' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'What is the main function of DNA?' },
      { id: 'sa2', question: 'Name the four chemical bases in DNA.' },
    ]
  },
};
