
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const ancientEgyptImage = PlaceHolderImages.find(img => img.id === 'ancient-egypt-1');

const content = [
    "Ancient Egypt was one of the world's first great civilizations, flourishing for nearly 3,000 years along the fertile banks of the Nile River in North Africa. The civilization is famous for its monumental architecture, including the Great Pyramids of Giza and the Sphinx, which were built as elaborate tombs for their powerful rulers, the pharaohs. The lifeblood of Egypt was the Nile. Its predictable annual flooding deposited rich, black silt, which made the land perfect for farming and allowed a prosperous civilization to thrive in the middle of a vast desert.",
    "The Egyptians developed a complex and hierarchical society headed by the divine pharaoh, who was considered a god on Earth. Below the pharaoh were nobles, priests, scribes, and artisans, with farmers and laborers forming the base of the social pyramid. This structure was supported by a polytheistic religion with a vast pantheon of gods and goddesses who governed aspects of nature and human life. Religion was central to their existence, influencing everything from law and art to daily routines, and they held a strong belief in a detailed afterlife.",
    "This belief in an afterlife led to their famous practice of mummification, an elaborate process designed to preserve the body for the soul's journey into the next world. They believed the body needed to be intact for the spirit, or 'ka', to recognize it. Tombs, especially those of pharaohs, were filled with treasures, furniture, food, tools, and even magical spells from the 'Book of the Dead' to help the deceased navigate the challenges of the underworld and live comfortably in eternity.",
    "The Egyptians were also brilliant pioneers in many fields, contributing lasting innovations to the world. They developed one of the first sophisticated forms of writing, called hieroglyphics, which used pictures and symbols to represent words, sounds, and ideas. They created a 365-day calendar based on the solar cycle, which is remarkably similar to the one we use today. Furthermore, their knowledge of mathematics and engineering was extraordinary, enabling them to construct their massive pyramids and temples with incredible precision, a feat that continues to astound engineers today.",
    "The legacy of ancient Egypt continues to captivate and influence the world. From its art and architecture to its religious beliefs and scientific contributions, the culture of the ancient Egyptians provides a fascinating window into the past. Their achievements in writing, timekeeping, medicine, and construction are a testament to the ingenuity, organization, and enduring power of one of history's most remarkable civilizations."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const ancientEgypt: Passage = {
  id: 'ancient-egypt',
  title: 'The World of Ancient Egypt',
  category: 'History',
  imageUrl: ancientEgyptImage?.imageUrl || '',
  imageHint: ancientEgyptImage?.imageHint || 'egyptian pyramids',
  content,
  sentences,
  keywords: [
    { word: 'flourishing', definition: 'Developing rapidly and successfully.', synonyms: ['thriving', 'prospering', 'booming'], color: 'blue' },
    { word: 'monumental', definition: 'Great in importance, extent, or size.', synonyms: ['huge', 'massive', 'significant'], color: 'green' },
    { word: 'hierarchical', definition: 'Arranged in order of rank.', synonyms: ['ranked', 'graded', 'stratified'], color: 'purple' },
    { word: 'polytheistic', definition: 'Relating to or characterized by belief in or worship of more than one god.', synonyms: ['pagan'], color: 'blue' },
    { word: 'mummification', definition: 'The preservation of a body by embalming and drying.', synonyms: ['embalming', 'preservation'], color: 'green' },
    { word: 'ingenuity', definition: 'The quality of being clever, original, and inventive.', synonyms: ['creativity', 'inventiveness', 'cleverness'], color: 'purple' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "What was the primary purpose of the Great Pyramids?", options: ["Palaces for pharaohs", "Temples for worship", "Tombs for pharaohs", "Grain storage"], correctAnswer: "Tombs for pharaohs" },
      { id: 'mc2', question: "What was the Egyptian form of writing called?", options: ["Cuneiform", "Alphabet", "Sanskrit", "Hieroglyphics"], correctAnswer: "Hieroglyphics" },
      { id: 'mc3', question: "Along which river did the ancient Egyptian civilization flourish?", options: ["The Amazon", "The Tigris", "The Nile", "The Danube"], correctAnswer: "The Nile" },
    ],
    sequencing: [
      { id: 'seq1', event: 'Civilization flourishes along the Nile River.' },
      { id: 'seq2', event: 'Pharaohs rule and build great pyramids as their tombs.' },
      { id: 'seq3', event: 'Egyptians develop hieroglyphics and a 365-day calendar.' },
      { id: 'seq4', event: 'The practice of mummification is used to preserve bodies for the afterlife.' },
    ],
    matching: [
      { id: 'match1', item1: 'Pharaoh', item2: 'The powerful rulers of ancient Egypt.' },
      { id: 'match2', item1: 'Hieroglyphics', item2: 'The ancient Egyptian writing system.' },
      { id: 'match3', item1: 'Mummification', item2: 'The process of preserving a body for the afterlife.' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that names the famous monuments at Giza.", correctSentenceIndex: 1 },
      { id: 'ev2', question: "Find the sentence that explains why Egyptians practiced mummification.", correctSentenceIndex: 6 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "Ancient Egypt flourished for nearly ______ years.", correctAnswer: '3,000' },
      { id: 'fib2', question: "The civilization is famous for its ______ architecture.", correctAnswer: 'monumental' },
      { id: 'fib3', question: "The Egyptians developed a ______ government.", correctAnswer: 'hierarchical' },
      { id: 'fib4', question: "They were ______ in many fields, like medicine and mathematics.", correctAnswer: 'pioneers' },
      { id: 'fib5', question: "The ______ of ancient Egypt continues to captivate the world.", correctAnswer: 'legacy' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'What was the purpose of mummification?' },
      { id: 'sa2', question: 'Name two fields in which the ancient Egyptians made significant advances.' },
    ]
  },
};
