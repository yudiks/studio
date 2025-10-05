
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const photosynthesisImage = PlaceHolderImages.find(img => img.id === 'photosynthesis-1');

const content = [
  "Photosynthesis is the remarkable and vital process that allows plants, algae, and some bacteria to convert light energy from the sun into chemical energy, creating the food they need to survive and grow. This essential process is the foundation of nearly all life on Earth, as it forms the base of almost every food chain. It all begins when a plant absorbs sunlight through chlorophyll, the green pigment found in specialized cell parts called chloroplasts. This pigment is what gives plants their characteristic green color and is the key to capturing the sun's immense power.",
  "At the same time, the plant takes in two simple ingredients from its environment. It 'breathes in' carbon dioxide gas from the atmosphere through tiny pores on its leaves called stomata, and it draws up water from the soil through its roots. Inside the plant's chloroplasts, a complex series of chemical reactions takes place, powered by the captured light energy. The plant cleverly uses this energy to transform the carbon dioxide and water into glucose, a type of sugar that serves as its primary energy source.",
  "This glucose is a versatile fuel that powers all of the plant's activities. It fuels the plant's growth, helps it build its structure (like stems, roots, and leaves), and can be stored for later use, often in the form of starch in roots or fruits. As a crucial byproduct of this elegant chemical process, the plant releases oxygen into the atmosphere. This 'waste' product is the very air that we and most other animals need to breathe to live. So, while plants are busy making their own food, they are also performing a life-sustaining service for much of the animal kingdom.",
  "The impact of photosynthesis extends far beyond the individual plant. It is the primary way that energy from the sun enters most of Earth's ecosystems. Herbivores, or plant-eating animals, get their energy by consuming plants. Carnivores, or meat-eating animals, then get their energy by eating herbivores, and so on. This transfer of energy, which all started with the sun and was captured by a plant, creates a complex and interconnected food web. Without photosynthesis, the base of this web would collapse, and most life as we know it would cease to exist.",
  "Furthermore, over billions of years, photosynthesis has fundamentally transformed our entire planet. Early Earth's atmosphere had very little oxygen, but the slow, steady work of countless photosynthetic organisms over eons enriched it with the oxygen that made complex animal life possible. Every forest, every blade of grass, and even the microscopic algae in the ocean are part of this silent, life-sustaining miracle that continuously replenishes the air we breathe and fuels the world around us."
];

const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const photosynthesis: Passage = {
  id: 'photosynthesis-explainer',
  title: 'The Miracle of Photosynthesis',
  category: 'Science',
  imageUrl: photosynthesisImage?.imageUrl || '',
  imageHint: photosynthesisImage?.imageHint || 'sunlight through leaves',
  content,
  sentences,
  keywords: [
    { word: 'remarkable', definition: 'Worthy of attention; striking.', synonyms: ['extraordinary', 'amazing', 'notable'], color: 'blue' },
    { word: 'vital', definition: 'Absolutely necessary or important; essential.', synonyms: ['essential', 'critical', 'crucial'], color: 'green' },
    { word: 'foundation', definition: 'The basis or groundwork of anything.', synonyms: ['base', 'groundwork', 'cornerstone'], color: 'purple' },
    { word: 'pigment', definition: 'The natural coloring matter of animal or plant tissue.', synonyms: ['color', 'tint', 'hue'], color: 'blue' },
    { word: 'characteristic', definition: 'A feature or quality belonging typically to a person, place, or thing.', synonyms: ['typical', 'distinctive', 'particular'], color: 'green' },
    { word: 'byproduct', definition: 'An incidental or secondary product made in the manufacture or synthesis of something else.', synonyms: ['side effect', 'offshoot', 'spin-off'], color: 'purple' },
    { word: 'ecosystems', definition: 'A biological community of interacting organisms and their physical environment.', synonyms: ['community', 'environment', 'habitat'], color: 'blue' },
    { word: 'interconnected', definition: 'Having all constituent parts linked or connected.', synonyms: ['linked', 'related', 'associated'], color: 'green' },
    { word: 'replenishes', definition: 'Fills (something) up again.', synonyms: ['refills', 'restores', 'restocks'], color: 'purple' },
  ],
  quests: {
    multipleChoice: [
      {
        id: 'mc1',
        question: 'What is the main purpose of photosynthesis?',
        options: ['To release oxygen', 'To absorb water', 'To convert light energy into chemical energy (food)', 'To make leaves green'],
        correctAnswer: 'To convert light energy into chemical energy (food)',
      },
      {
        id: 'mc2',
        question: "What is the name of the green pigment that captures sunlight?",
        options: ["Stomata", "Glucose", "Chlorophyll", "Oxygen"],
        correctAnswer: "Chlorophyll",
      },
      {
          id: 'mc3',
          question: "What gas do plants release as a byproduct of photosynthesis?",
          options: ["Carbon Dioxide", "Nitrogen", "Oxygen", "Glucose"],
          correctAnswer: "Oxygen",
      },
      {
        id: 'mc4',
        question: "Where does a plant get carbon dioxide from?",
        options: ["The soil", "The atmosphere", "The water", "The sun"],
        correctAnswer: "The atmosphere",
      },
      {
        id: 'mc5',
        question: "What is glucose?",
        options: ["A type of green pigment", "A type of sugar that is the plant's energy", "Tiny pores on leaves", "A type of gas"],
        correctAnswer: "A type of sugar that is the plant's energy",
      },
    ],
    sequencing: [
      { id: 'seq1', event: 'A plant absorbs sunlight, carbon dioxide, and water.' },
      { id: 'seq2', event: 'Chlorophyll captures the sun\'s energy.' },
      { id: 'seq3', event: 'The plant converts the ingredients into glucose.' },
      { id: 'seq4', event: 'The plant uses glucose for energy and growth.' },
      { id: 'seq5', event: 'Oxygen is released into the atmosphere.' },
    ],
    matching: [
      { id: 'match1', item1: 'Chlorophyll', item2: 'The green pigment that absorbs light energy.' },
      { id: 'match2', item1: 'Glucose', item2: 'The sugar that plants produce for energy.' },
      { id: 'match3', item1: 'Stomata', item2: 'Tiny pores on leaves where carbon dioxide enters.' },
      { id: 'match4', item1: 'Oxygen', item2: 'The gas released by plants that animals breathe.' },
    ],
    evidence: [
      {
        id: 'ev1',
        question: "Find the sentence that names the two main 'ingredients' a plant takes from its environment.",
        correctSentenceIndex: 3,
      },
      {
        id: 'ev2',
        question: "Find the sentence that explains what a food web is.",
        correctSentenceIndex: 12,
      },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "Photosynthesis converts light energy into ______ energy.", correctAnswer: 'chemical' },
      { id: 'fib2', question: "The green pigment in leaves is called ______.", correctAnswer: 'chlorophyll' },
      { id: 'fib3', question: "Plants take in carbon dioxide through tiny pores called ______.", correctAnswer: 'stomata' },
      { id: 'fib4', question: "The sugar that serves as a plant's energy source is ______.", correctAnswer: 'glucose' },
      { id: 'fib5', question: "The primary source of organic matter in most ecosystems is ______.", correctAnswer: 'photosynthesis' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'In your own words, explain why photosynthesis is important for animals.' },
      { id: 'sa2', question: 'What are the three things a plant needs to perform photosynthesis?' },
    ]
  },
};
