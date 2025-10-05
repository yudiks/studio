
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const printingPressImage = PlaceHolderImages.find(img => img.id === 'printing-press-1');

const content = [
    "The invention of the printing press with movable type by Johannes Gutenberg in Mainz, Germany, around 1440 was a monumental turning point in human history, marking the start of the Printing Revolution and the dawn of the modern age of information. Before Gutenberg's invention, every book and document had to be copied by hand, a slow, laborious, and expensive process undertaken primarily by monks in monasteries. This made books exceedingly rare and costly luxury items, accessible only to the very wealthy elite and the clergy, keeping knowledge contained within a small, powerful circle.",
    "Gutenberg's true genius was not in creating a single new device, but in combining several existing technologies into an incredibly efficient and practical system. He used movable metal type, where individual letters cast from metal could be arranged and rearranged to form text, allowing for easy corrections and reuse. He brilliantly adapted a screw press, a machine used for making wine and pressing olive oil, to apply firm, even pressure to press paper onto the inked type. Finally, he developed his own oil-based ink that was more durable and better suited for printing on paper than the water-based inks used by scribes.",
    "This powerful innovation had a revolutionary and immediate impact on European society. It allowed for the mass production of books and other texts quickly and cheaply for the first time. The first major book printed by Gutenberg was the Bible, and his invention meant that religious texts, classical Greek and Roman philosophy, and new scientific ideas could be distributed widely and affordably. This flood of information helped fuel the Renaissance by spreading humanist ideas, the Protestant Reformation by allowing Martin Luther's theses to be copied and spread across Europe in weeks, and later, the Age of Enlightenment by disseminating radical scientific and philosophical knowledge.",
    "The widespread availability of printed materials had profound and lasting social consequences. Literacy rates, which had been very low, began to increase as books became more affordable and accessible to the general public. For the first time, people could access knowledge directly, read different perspectives, and form their own opinions without relying solely on the word of religious or political authorities. The printing press effectively democratized information, challenging the power of traditional institutions, empowering individuals, and laying the essential groundwork for the modern world."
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
      { id: 'ev2', question: "Find the sentence that lists major historical movements fueled by the press.", correctSentenceIndex: 5 },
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
