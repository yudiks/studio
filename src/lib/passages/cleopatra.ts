import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const cleopatraImage = PlaceHolderImages.find(img => img.id === 'cleopatra-1');

const content = [
    "Cleopatra VII was the last active ruler of the Ptolemaic Kingdom of Egypt. Though she was of Greek descent, part of a dynasty founded by one of Alexander the Great's generals, she embraced Egyptian culture. She was the first Ptolemaic ruler to learn the Egyptian language, which helped her connect with her subjects.",
    "Known for her intelligence, charisma, and political ambition, Cleopatra was a formidable leader. She navigated a complex world of shifting alliances and the ever-growing power of the Roman Republic. Her goal was always to maintain Egypt's independence and restore its former glory. To do this, she used both her political skill and personal charm to influence some of the most powerful men of her time.",
    "She famously formed powerful alliances with two of Rome's most influential figures: Julius Caesar and later, Mark Antony. With Caesar, she solidified her grip on the Egyptian throne and had a son, Caesarion, whom she hoped would one day rule both Egypt and Rome. After Caesar's assassination, she aligned with Mark Antony, both for political and personal reasons, and they had three children together.",
    "Their partnership posed a significant challenge to Caesar's heir, Octavian. The conflict culminated in the naval Battle of Actium in 31 BCE, where the forces of Antony and Cleopatra were decisively defeated. Rather than be captured and paraded in a Roman triumph, Cleopatra chose to end her own life. Her death marked the end of the Ptolemaic dynasty and the beginning of Egypt's rule as a province of the Roman Empire, effectively ending the age of the Pharaohs."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const cleopatra: Passage = {
  id: 'cleopatra',
  title: 'Cleopatra: The Last Pharaoh',
  category: 'Biography',
  imageUrl: cleopatraImage?.imageUrl || '',
  imageHint: cleopatraImage?.imageHint || 'ancient Egypt queen',
  content,
  sentences,
  keywords: [
    { word: 'formidable', definition: 'Inspiring fear or respect through being impressively large, powerful, intense, or capable.', synonyms: ['intimidating', 'daunting', 'impressive'], color: 'blue' },
    { word: 'alliances', definition: 'A union or association formed for mutual benefit, especially between countries or organizations.', synonyms: ['pacts', 'treaties', 'coalitions'], color: 'green' },
    { word: 'solidified', definition: 'Made or became hard or solid; made stronger or more certain.', synonyms: ['strengthened', 'secured', 'firmed up'], color: 'purple' },
    { word: 'culminated', definition: 'Reached a climax or point of highest development.', synonyms: ['climaxed', 'peaked', 'concluded'], color: 'blue' },
    { word: 'dynasty', definition: 'A line of hereditary rulers of a country.', synonyms: ['empire', 'regime', 'house'], color: 'green' },
  ],
  quests: {
      multipleChoice: [
          { id: 'mc1', question: "Cleopatra was the last ruler of which dynasty?", options: ["Roman", "Ming", "Ptolemaic", "Tudor"], correctAnswer: "Ptolemaic" },
          { id: 'mc2', question: "Which Roman leader did Cleopatra NOT form an alliance with?", options: ["Julius Caesar", "Mark Antony", "Octavian"], correctAnswer: "Octavian" },
          { id: 'mc3', question: "What was the outcome of the Battle of Actium for Cleopatra?", options: ["A great victory", "A strategic retreat", "A defeat", "A peace treaty"], correctAnswer: "A defeat" },
      ],
      sequencing: [
          { id: 'seq1', event: 'Cleopatra becomes queen of Egypt.' },
          { id: 'seq2', event: 'She forms an alliance with Julius Caesar.' },
          { id: 'seq3', event: 'She aligns with Mark Antony after Caesar\'s death.' },
          { id: 'seq4', event: 'Her forces are defeated at the Battle of Actium.' },
      ],
      matching: [
          { id: 'match1', item1: 'Julius Caesar', item2: 'Cleopatra\'s first powerful Roman ally.' },
          { id: 'match2', item1: 'Mark Antony', item2: 'Cleopatra\'s second Roman ally and partner.' },
          { id: 'match3', item1: 'Battle of Actium', item2: 'The decisive naval battle she lost.' },
      ],
      evidence: [
          { id: 'ev1', question: "Find the sentence that states what was unique about her language skills.", correctSentenceIndex: 1 },
          { id: 'ev2', question: "Find the sentence that explains what happened after the Battle of Actium.", correctSentenceIndex: 7 },
      ],
      fillInTheBlank: [
        { id: 'fib1', question: "Cleopatra was the last active ruler of the ______ Kingdom of Egypt.", correctAnswer: 'Ptolemaic' },
        { id: 'fib2', question: "Though she was of ______ descent, she embraced Egyptian culture.", correctAnswer: 'Greek' },
        { id: 'fib3', question: "She was known for her intelligence, charm, and political ______.", correctAnswer: 'ambition' },
        { id: 'fib4', question: "The conflict with Octavian ______ in the naval Battle of Actium.", correctAnswer: 'culminated' },
        { id: 'fib5', question: "Her death marked the end of the Ptolemaic ______.", correctAnswer: 'dynasty' },
      ],
      shortAnswer: [
        { id: 'sa1', question: 'Who were the two main Roman figures Cleopatra allied with?' },
        { id: 'sa2', question: 'Why did Cleopatra choose to end her own life?' },
      ]
  },
};
