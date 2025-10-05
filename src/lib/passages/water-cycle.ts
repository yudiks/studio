import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const waterCycleImage = PlaceHolderImages.find(img => img.id === 'water-cycle-1');

const content = [
    "The water cycle, also known as the hydrologic cycle, is the continuous movement of water on, above, and below the surface of the Earth. This cycle has no starting point, but it's often taught to begin with evaporation. During evaporation, the sun's heat turns water from oceans, lakes, and rivers into vapor, which is a gas. This invisible vapor rises into the atmosphere.",
    "Another important process is transpiration, where plants release water vapor from their leaves. It's like the plants are 'breathing out' water. Combined, evaporation and transpiration send a huge amount of water vapor into the air. As this water vapor rises higher, the air gets colder. The vapor then cools and condenses, changing back into tiny liquid water droplets or ice crystals. This process of condensation is what forms clouds.",
    "When the water droplets in the clouds become too numerous and heavy, they fall back to Earth as precipitation. Precipitation can take many forms, such as rain, snow, sleet, or hail, depending on the temperature of the air. Once on the ground, the water can go to several places. It might collect in rivers, lakes, and oceans in a process called collection. Some of it soaks into the ground to become groundwater, which can be stored underground for long periods or eventually seep into other bodies of water.",
    "From there, the cycle begins all over again. The water in the oceans, lakes, and rivers is heated by the sun and evaporates, continuing the endless loop. This constant recycling and movement ensures that water is distributed all across the planet, sustaining ecosystems and civilizations. Without the water cycle, life on Earth would not be possible."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const waterCycle: Passage = {
  id: 'water-cycle',
  title: 'The Earth\'s Water Cycle',
  category: 'Science',
  imageUrl: waterCycleImage?.imageUrl || '',
  imageHint: waterCycleImage?.imageHint || 'water cycle diagram',
  content,
  sentences,
  keywords: [
    { word: 'continuous', definition: 'Forming an unbroken whole; without interruption.', synonyms: ['unbroken', 'uninterrupted', 'nonstop'], color: 'blue' },
    { word: 'essential', definition: 'Absolutely necessary; extremely important.', synonyms: ['vital', 'crucial', 'indispensable'], color: 'green' },
    { word: 'evaporation', definition: 'The process of turning from liquid into vapor.', synonyms: ['vaporization', 'drying', 'desiccation'], color: 'purple' },
    { word: 'transpiration', definition: 'The process where plants absorb water through the roots and then give off water vapor through pores in their leaves.', synonyms: ['sweating', 'perspiration', 'exhalation'], color: 'blue' },
    { word: 'condenses', definition: 'Changes from a gas or vapor to a liquid.', synonyms: ['liquefies', 'precipitates', 'thickens'], color: 'green' },
    { word: 'precipitation', definition: 'Rain, snow, sleet, or hail that falls to or condenses on the ground.', synonyms: ['rainfall', 'downpour', 'snowfall'], color: 'purple' },
    { word: 'sustaining', definition: 'Strengthening or supporting physically or mentally.', synonyms: ['maintaining', 'supporting', 'nourishing'], color: 'blue' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "What is the process of the sun heating water and turning it into vapor?", options: ["Condensation", "Precipitation", "Evaporation", "Collection"], correctAnswer: "Evaporation" },
      { id: 'mc2', question: "What are clouds formed from?", options: ["Cooled water vapor", "Sunlight", "Oxygen", "Groundwater"], correctAnswer: "Cooled water vapor" },
      { id: 'mc3', question: "What is transpiration?", options: ["Water turning into vapor from oceans", "Plants releasing water vapor", "Water falling from the sky", "Water collecting in rivers"], correctAnswer: "Plants releasing water vapor" },
    ],
    sequencing: [
      { id: 'seq1', event: 'The sun heats water, causing evaporation.' },
      { id: 'seq2', event: 'Water vapor rises and cools, forming clouds (condensation).' },
      { id: 'seq3', event: 'Water falls back to Earth as precipitation.' },
      { id: 'seq4', event: 'Water collects in oceans, lakes, and rivers.' },
    ],
    matching: [
      { id: 'match1', item1: 'Evaporation', item2: 'Water turning into vapor.' },
      { id: 'match2', item1: 'Condensation', item2: 'Vapor turning into clouds.' },
      { id: 'match3', item1: 'Precipitation', item2: 'Water falling from clouds (rain, snow).' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that defines the water cycle.", correctSentenceIndex: 0 },
      { id: 'ev2', question: "Find the sentence that lists four types of precipitation.", correctSentenceIndex: 4 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "The water cycle is also known as the ______ cycle.", correctAnswer: 'hydrologic' },
      { id: 'fib2', question: "The sun's heat turns water from oceans into ______.", correctAnswer: 'vapor' },
      { id: 'fib3', question: "As water vapor rises, it cools and ______.", correctAnswer: 'condenses' },
      { id: 'fib4', question: "Water that soaks into the ground becomes ______.", correctAnswer: 'groundwater' },
      { id: 'fib5', question: "This constant recycling ensures that water is ______ all across the planet.", correctAnswer: 'distributed' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'What is the main source of energy that drives the water cycle?' },
      { id: 'sa2', question: 'List two places where water collects after precipitation.' },
    ]
  },
};
