
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const cleopatraImage = PlaceHolderImages.find(img => img.id === 'cleopatra-1');

const content = [
    "Cleopatra VII was the last active ruler of the Ptolemaic Kingdom of Egypt, a dynasty of Greek origin that had ruled Egypt for nearly 300 years. Born in 69 BCE, she was not ethnically Egyptian, but part of a line founded by one of Alexander the Great's generals. Despite this, Cleopatra fully embraced Egyptian culture and tradition. In a brilliant political move to connect with her subjects, she was the first Ptolemaic ruler to learn the Egyptian language, setting her apart from her predecessors who spoke only Greek.",
    "Known for her formidable intelligence, sharp wit, and captivating charisma, Cleopatra was a skilled and ambitious leader in a world dominated by men. She ascended to the throne during a time of great turmoil, as the ever-growing power of the Roman Republic threatened Egypt's independence. Her primary goal was to maintain Egypt's autonomy and restore its former glory. To achieve this, she masterfully used diplomacy, political maneuvering, and her personal charm to influence some of the most powerful men of her time, forging alliances that would shape the course of history.",
    "She famously formed a powerful political and personal alliance with the Roman general Julius Caesar. After being smuggled into his presence rolled up in a carpet, she won his support, solidifying her grip on the Egyptian throne and ousting her rival brother. Together, they had a son, Caesarion, whom Cleopatra hoped would one day unite and rule both Egypt and Rome. After Caesar's assassination, a power struggle erupted in Rome. Cleopatra then aligned with Mark Antony, one of Caesar's top generals, for both political and personal reasons. Their partnership was a formidable force, and they had three children together, further intertwining the fates of Egypt and Rome.",
    "Their powerful union posed a significant threat to Caesar's ambitious heir, Octavian. The resulting political and personal rivalry culminated in the epic naval Battle of Actium in 31 BCE, where the combined forces of Antony and Cleopatra were decisively defeated by Octavian's fleet. Faced with certain capture and the humiliation of being paraded through the streets of Rome in a triumph, Cleopatra chose to end her own life, reputedly by the bite of an asp. Her death marked the end of the Ptolemaic dynasty and the age of the Pharaohs, as Egypt became a province of the newly formed Roman Empire."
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
          { id: 'ev1', question: "Find the sentence that states what was unique about her language skills.", correctSentenceIndex: 2 },
          { id: 'ev2', question: "Find the sentence that explains what happened after the Battle of Actium.", correctSentenceIndex: 9 },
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
