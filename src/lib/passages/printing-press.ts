import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const printingPressImage = PlaceHolderImages.find(img => img.id === 'printing-press-1');

const content = [
    "The invention of the printing press by Johannes Gutenberg in Mainz, Germany, around 1440 was a turning point in human history, marking the start of the Printing Revolution. Before Gutenberg's invention, books were copied by hand, primarily by monks in monasteries. This was a slow, laborious, and expensive process that made books rare luxury items, accessible only to the wealthy elite and the clergy.",
    "Gutenberg's genius was not in creating a single new device, but in combining several existing technologies into an efficient system. He used movable metal type, where individual letters could be arranged and rearranged to form text. He adapted a screw press, used for making wine, to press paper onto the inked type. And he developed his own oil-based ink that was more durable and better suited for printing on paper.",
    "This innovation had a revolutionary impact on society. It allowed for the mass production of books and other texts quickly and cheaply. The first major book printed by Gutenberg was the Bible, and his invention meant that religious and classical texts, which were once scarce, could be distributed widely. This fueled the Renaissance by spreading humanist ideas, the Reformation by allowing Martin Luther's theses to be copied and spread, and later, the Age of Enlightenment by disseminating scientific knowledge.",
    "The availability of printed materials had profound social consequences. Literacy rates increased as books became more affordable and available to the general public. For the first time, people could access knowledge, read different perspectives, and form their own opinions without relying solely on the word of religious or political authorities. The printing press democratized information, challenged the power of traditional institutions, and laid the groundwork for the modern world."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const printingPress: Passage = {
  id: 'printing-press',
  title: 'The Printing Press Revolution',
  category: 'History',
  imageUrl: printingPressImage?.imageUrl || '',
  imageHint: printingPressImage?.imageHint || 'printing press',
  content,
  sentences,
  keywords: [
    { word: 'clergy', definition: 'The body of all people ordained for religious duties, especially in the Christian Church.', synonyms: ['churchmen', 'ministers', 'priests'], color: 'blue' },
    { word: 'movable type', definition: 'The system and technology of printing and typography that uses movable components to reproduce the elements of a document.', synonyms: ['type', 'font'], color: 'green' },
    { word: 'innovation', definition: 'A new method, idea, product, etc.', synonyms: ['newness', 'modernization', 'novelty'], color: 'purple' },
    { word: 'literacy', definition: 'The ability to read and write.', synonyms: ['reading ability', 'writing ability', 'education'], color: 'blue' },
    { word: 'democratized', definition: 'Made (something) accessible to everyone.', synonyms: ['universalized', 'popularized', 'equalized'], color: 'green' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "Who invented the printing press with movable type?", options: ["Leonardo da Vinci", "Galileo Galilei", "Johannes Gutenberg", "Martin Luther"], correctAnswer: "Johannes Gutenberg" },
      { id: 'mc2', question: "What was the main impact of the printing press?", options: ["It made books more expensive", "It decreased literacy", "It allowed ideas to spread rapidly and democratized knowledge", "It was only used by the church"], correctAnswer: "It allowed ideas to spread rapidly and democratized knowledge" },
      { id: 'mc3', question: "Before the printing press, how were books copied?", options: ["By machine", "By hand", "By printing blocks", "They were not copied"], correctAnswer: "By hand" },
    ],
    sequencing: [
      { id: 'seq1', event: 'Books are slowly and expensively copied by hand.' },
      { id: 'seq2', event: 'Johannes Gutenberg invents the movable-type printing press around 1440.' },
      { id: 'seq3', event: 'Books become cheaper and are mass-produced.' },
      { id: 'seq4', event: 'Literacy increases and new ideas spread, fueling the Renaissance.' },
    ],
    matching: [
      { id: 'match1', item1: 'Johannes Gutenberg', item2: 'Inventor of the movable-type printing press.' },
      { id: 'match2', item1: 'Movable Type', item2: 'The key innovation that allowed for mass printing.' },
      { id: 'match3', item1: 'Literacy', item2: 'The ability to read, which increased dramatically.' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that explains how books were made before the printing press.", correctSentenceIndex: 1 },
      { id: 'ev2', question: "Find the sentence that lists major historical movements fueled by the press.", correctSentenceIndex: 4 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "The invention was a ______ point in human history.", correctAnswer: 'turning' },
      { id: 'fib2', question: "Before the press, books were accessible only to the wealthy and the ______.", correctAnswer: 'clergy' },
      { id: 'fib3', question: "Gutenberg's invention used ______ metal type.", correctAnswer: 'movable' },
      { id: 'fib4', question: "This innovation had a ______ impact on society.", correctAnswer: 'revolutionary' },
      { id: 'fib5', question: "The printing press ______ information and laid the groundwork for the modern world.", correctAnswer: 'democratized' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'How did the printing press affect the price and availability of books?' },
      { id: 'sa2', question: 'Name one of the major historical periods that was fueled by the printing press.' },
    ]
  },
};
