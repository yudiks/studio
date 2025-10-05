
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const galileoImage = PlaceHolderImages.find(img => img.id === 'galileo-1');

const content = [
    "Galileo Galilei (1564-1642) was an Italian astronomer, physicist, and engineer whose relentless questioning and groundbreaking work were fundamental to the Scientific Revolution. He is often called the 'father of observational astronomy' and the 'father of modern science.' In an era when scientific truth was often determined by referencing ancient philosophical texts and religious doctrine, Galileo championed a radical new approach: that our knowledge of the natural world should come from direct observation, repeatable experimentation, and rigorous mathematical analysis.",
    "His most famous contribution was his use of the newly invented telescope to study the heavens. While he did not invent the device, he significantly improved its design in 1609 and was one of the first to point it towards the sky to make systematic observations. These observations immediately began to challenge the long-standing geocentric model, proposed by the ancient philosopher Ptolemy, which had been accepted for over 1,400 years. This model placed a stationary, unmoving Earth at the center of the entire universe.",
    "With his improved telescope, Galileo made a series of startling discoveries that rocked the foundations of astronomy. He found that the Moon was not a perfect, smooth sphere as was believed, but was covered in craters, mountains, and valleys, much like Earth. He discovered the four largest moons of Jupiter, which are now called the Galilean moons in his honor, proving that not everything in the heavens orbited the Earth. Most damningly, he observed the phases of Venus, similar to our Moon's phases, which showed conclusively that Venus must be orbiting the Sun, not the Earth. These findings provided powerful and direct evidence for the heliocentric model proposed by Nicolaus Copernicus, which correctly placed the Sun at the center of the solar system.",
    "This bold advocacy for a Sun-centered system put him in direct and dangerous conflict with the powerful Catholic Church, which held the geocentric view as a matter of religious dogma. In 1633, Galileo was summoned to Rome and tried by the Inquisition. He was found 'vehemently suspect of heresy,' forced to publicly recant his support for the Copernican theory, and was sentenced to house arrest for the rest of his life. Despite this persecution, Galileo's work could not be suppressed. It laid the groundwork for Isaac Newton's laws of motion and universal gravitation, and forever changed our place in the cosmos, ushering in a new age of science based not on authority, but on evidence."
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
