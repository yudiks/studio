import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const galileoImage = PlaceHolderImages.find(img => img.id === 'galileo-1');

const content = [
    "Galileo Galilei (1564-1642) was an Italian astronomer, physicist, and engineer whose work was fundamental to the Scientific Revolution. He is often called the 'father of observational astronomy' because he was one of the first to use a telescope to study the heavens. His observations challenged the long-standing geocentric model, which placed the Earth at the center of the universe.",
    "With his improved telescope, Galileo discovered the four largest moons of Jupiter (now called the Galilean moons), observed the phases of Venus, and studied the craters and mountains on the Moon. His findings provided strong evidence for the heliocentric model proposed by Nicolaus Copernicus, which correctly placed the Sun at the center of the solar system. This put him in direct conflict with the Catholic Church, and he was eventually tried by the Inquisition and placed under house arrest for the rest of his life. Despite this, Galileo's work laid the groundwork for Newton's laws of motion and forever changed our place in the cosmos.",
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const galileo: Passage = {
  id: 'galileo-galilei',
  title: 'Galileo Galilei and the Telescope',
  category: 'Biography',
  imageUrl: galileoImage?.imageUrl || '',
  imageHint: galileoImage?.imageHint || 'telescope stars',
  content,
  sentences,
  keywords: [
    { word: 'fundamental', definition: 'Forming a necessary base or core; of central importance.', synonyms: ['basic', 'essential', 'primary'], color: 'blue' },
    { word: 'observational', definition: 'Relating to the action or process of observing something or someone carefully or in order to gain information.', synonyms: ['empirical', 'observed', 'factual'], color: 'green' },
    { word: 'geocentric', definition: 'Having or representing the earth as the center, as in former astronomical systems.', synonyms: ['earth-centered'], color: 'purple' },
    { word: 'heliocentric', definition: 'Having or representing the sun as the center, as in the accepted astronomical model of the solar system.', synonyms: ['sun-centered'], color: 'blue' },
    { word: 'Inquisition', definition: 'A period of prolonged and intensive questioning or investigation.', synonyms: ['interrogation', 'examination', 'tribunal'], color: 'green' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "What model of the universe did Galileo's observations support?", options: ["Geocentric (Earth-centered)", "Heliocentric (Sun-centered)", "Lunacentric (Moon-centered)", "Acentric (No center)"], correctAnswer: "Heliocentric (Sun-centered)" },
      { id: 'mc2', question: "Which of these was NOT one of Galileo's discoveries?", options: ["Moons of Jupiter", "Phases of Venus", "Craters on the Moon", "The planet Neptune"], correctAnswer: "The planet Neptune" },
      { id: 'mc3', question: "What happened to Galileo because of his findings?", options: ["He became king", "He was celebrated by the Church", "He was placed under house arrest", "He moved to a new country"], correctAnswer: "He was placed under house arrest" },
    ],
    sequencing: [
      { id: 'seq1', event: 'Galileo improves the telescope and points it to the sky.' },
      { id: 'seq2', event: 'He discovers Jupiter\'s moons and Venus\'s phases.' },
      { id: 'seq3', event: 'His findings support the Sun-centered model.' },
      { id: 'seq4', event: 'He is tried by the Inquisition and placed under house arrest.' },
    ],
    matching: [
      { id: 'match1', item1: 'Heliocentric Model', item2: 'The Sun-centered model of the solar system.' },
      { id: 'match2', item1: 'Geocentric Model', item2: 'The Earth-centered model of the universe.' },
      { id: 'match3', item1: 'Inquisition', item2: 'The Church body that tried Galileo for heresy.' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that calls him the 'father of observational astronomy'.", correctSentenceIndex: 1 },
      { id: 'ev2', question: "Find the sentence that explains the consequence of his conflict with the Church.", correctSentenceIndex: 6 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "Galileo's work was ______ to the Scientific Revolution.", correctAnswer: 'fundamental' },
      { id: 'fib2', question: "His observations challenged the long-standing ______ model.", correctAnswer: 'geocentric' },
      { id: 'fib3', question: "His findings provided strong evidence for the ______ model.", correctAnswer: 'heliocentric' },
      { id: 'fib4', question: "This put him in direct conflict with the Catholic ______.", correctAnswer: 'Church' },
      { id: 'fib5', question: "He was placed under ______ arrest for the rest of his life.", correctAnswer: 'house' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'What tool did Galileo use to make his famous discoveries?' },
      { id: 'sa2', question: 'Who first proposed the heliocentric model that Galileo supported?' },
    ]
  },
};
