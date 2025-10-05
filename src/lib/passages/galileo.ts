
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const galileoImage = PlaceHolderImages.find(img => img.id === 'galileo-1');

const content = [
    "Galileo Galilei (1564-1642) was an Italian astronomer, physicist, and engineer whose work was fundamental to the Scientific Revolution. He is often called the 'father of observational astronomy' and the 'father of modern science.' Galileo championed a radical new approach: that knowledge of the natural world should come from direct observation and experimentation, not from ancient texts or religious doctrine.",
    "His most famous contribution was his use of the newly invented telescope to study the heavens. While he did not invent the device, he significantly improved its design in 1609 and was one of the first to point it towards the sky. These observations immediately began to challenge the long-standing geocentric model, which placed a stationary Earth at the center of the universe and had been accepted for over 1,400 years.",
    "With his telescope, Galileo made a series of startling discoveries. He found that the Moon was not a perfect sphere, but was covered in craters and mountains. He discovered the four largest moons of Jupiter, proving that not everything orbited the Earth. Most damningly, he observed the phases of Venus, which showed conclusively that Venus must be orbiting the Sun. These findings provided powerful evidence for the heliocentric model proposed by Nicolaus Copernicus, which correctly placed the Sun at the center of the solar system.",
    "This bold advocacy for a Sun-centered system put him in direct and dangerous conflict with the powerful Catholic Church, which held the geocentric view as dogma. In 1633, Galileo was tried by the Inquisition, found 'vehemently suspect of heresy,' forced to recant his support for the Copernican theory, and was sentenced to house arrest for the rest of his life. Despite this persecution, Galileo's work could not be suppressed and laid the groundwork for Isaac Newton's laws of motion, forever changing our place in the cosmos."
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
      { id: 'ev2', question: "Find the sentence that explains the consequence of his conflict with the Church.", correctSentenceIndex: 9 },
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
