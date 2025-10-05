import type { Passage } from '@/types';
import { PlaceHolderImages } from './placeholder-images';

const marieCurieImage = PlaceHolderImages.find(img => img.id === 'marie-curie-1');
const photosynthesisImage = PlaceHolderImages.find(img => img.id === 'photosynthesis-1');
const tortoiseAndHareImage = PlaceHolderImages.find(img => img.id === 'tortoise-hare-1');

const marieCurieContent = [
  "Marie Curie, born Maria Skłodowska in Warsaw, Poland, in 1867, was a pioneering physicist and chemist whose work laid the foundation for our understanding of radioactivity. From a young age, she displayed a remarkable aptitude for science and learning, but opportunities for higher education for women in Poland were limited. Determined to pursue her passion, she moved to Paris, France, to study at the prestigious Sorbonne. There, she lived a frugal life, often surviving on little more than bread and tea, but her dedication never wavered. She earned degrees in both Physics and Mathematics, finishing at the top of her class.",
  "In Paris, she met Pierre Curie, a fellow scientist who would become her husband and research partner. Together, they embarked on groundbreaking research into the mysterious rays emitted by uranium, a phenomenon Marie would later name 'radioactivity.' Working in a poorly equipped shed that was little more than a shack, they conducted countless experiments. Their persistence led to the discovery of two new elements in 1898: polonium, which Marie named after her native Poland, and radium. For this work, Marie and Pierre Curie, along with Henri Becquerel, were awarded the Nobel Prize in Physics in 1903, making Marie the first woman to win a Nobel Prize.",
  "Tragedy struck in 1906 when Pierre was killed in a street accident. Despite her immense grief, Marie continued their work with extraordinary resolve. She took over his professorship at the Sorbonne, becoming the first female professor at the university. In 1911, her continued research earned her a second Nobel Prize, this time in Chemistry, for her work in isolating pure radium. This made her the only person to ever win the Nobel Prize in two different scientific fields. During World War I, she developed mobile X-ray units, known as 'petites Curies,' to help diagnose injuries in wounded soldiers on the battlefield, saving countless lives. Marie Curie's legacy is one of relentless curiosity, perseverance against adversity, and a profound belief in the power of science to help humanity."
];
const marieCurieSentences = marieCurieContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const photosynthesisContent = [
  "Photosynthesis is the remarkable process that allows plants, algae, and some bacteria to convert light energy into chemical energy, creating the food they need to survive. This vital process is the foundation of nearly all life on Earth. It all begins when a plant absorbs sunlight through chlorophyll, the green pigment found in its leaves. This pigment is what gives plants their characteristic green color and is the key to capturing the sun's power. At the same time, the plant takes in carbon dioxide from the atmosphere through tiny pores on its leaves called stomata, and it draws up water from the soil through its roots.",
  "Inside the plant's cells, a complex series of chemical reactions takes place. Using the captured light energy, the plant transforms the carbon dioxide and water into glucose, a type of sugar that serves as its energy source. This glucose fuels the plant's growth, helps it build its structure (like stems and leaves), and is stored for later use. As a crucial byproduct of this process, the plant releases oxygen into the atmosphere. This oxygen is the very air that we and most other animals need to breathe to live.",
  "The impact of photosynthesis extends far beyond the individual plant. It is the primary source of organic matter in most ecosystems. Herbivores, or plant-eating animals, get their energy by consuming plants. Carnivores, or meat-eating animals, then get their energy by eating herbivores. This transfer of energy, which all started with the sun, creates a complex and interconnected food web. Furthermore, over billions of years, photosynthesis has fundamentally changed our planet's atmosphere, enriching it with the oxygen that made complex animal life possible. Every forest, every meadow, and even the algae in the ocean are part of this silent, life-sustaining miracle that continuously replenishes the air we breathe and fuels the world around us."
];
const photosynthesisSentences = photosynthesisContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const tortoiseAndHareContent = [
  "A Hare was once boasting of his speed before the other animals. 'I have never yet been beaten,' said he, 'when I put forth my full speed. I challenge anyone here to race with me.' The Tortoise said quietly, 'I accept your challenge.' 'That is a good joke,' said the Hare; 'I could dance around you all the way.' 'Keep your boasting till you've won,' answered the Tortoise. 'Shall we race?'",
  "So a course was fixed and a start was made. The Hare darted almost out of sight at once, but soon stopped and, to show his contempt for the Tortoise, lay down to have a nap. The Tortoise plodded on and plodded on, and when the Hare awoke from his nap, he saw the Tortoise just near the winning-post and could not run up in time to save the race. Then the Tortoise said: 'Slow but steady wins the race.'"
];
const tortoiseAndHareSentences = tortoiseAndHareContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const passages: Passage[] = [
  {
    id: 'marie-curie-biography',
    title: 'Marie Curie: A Life of Discovery',
    category: 'Biography',
    imageUrl: marieCurieImage?.imageUrl || '',
    imageHint: marieCurieImage?.imageHint || 'female scientist',
    content: marieCurieContent,
    sentences: marieCurieSentences,
    quests: {
      multipleChoice: [
        {
          id: 'mc1',
          question: 'In which two fields did Marie Curie win Nobel Prizes?',
          options: ['Physics and Medicine', 'Chemistry and Literature', 'Physics and Chemistry', 'Medicine and Peace'],
          correctAnswer: 'Physics and Chemistry',
        },
        {
          id: 'mc2',
          question: 'What did Marie Curie name the first element she discovered?',
          options: ['Radium', 'Curium', 'Francium', 'Polonium'],
          correctAnswer: 'Polonium',
        },
        {
            id: 'mc3',
            question: "What were the 'petites Curies'?",
            options: ["Small research laboratories", "Marie Curie's daughters", "Mobile X-ray units for soldiers", "A type of glowing flower"],
            correctAnswer: "Mobile X-ray units for soldiers",
        }
      ],
      sequencing: [
        { id: 'seq1', event: 'Marie Curie moves to Paris to study at the Sorbonne.' },
        { id: 'seq2', event: 'Marie and Pierre Curie discover the elements polonium and radium.' },
        { id: 'seq3', event: 'Marie becomes the first woman to win a Nobel Prize.' },
        { id: 'seq4', event: 'Marie Curie wins her second Nobel Prize, this time in Chemistry.' },
        { id: 'seq5', event: 'She develops mobile X-ray units during World War I.' },
      ],
      matching: [
        { id: 'match1', item1: 'Sorbonne', item2: 'The university in Paris where Marie Curie studied and taught.' },
        { id: 'match2', item1: 'Radioactivity', item2: 'The term Marie Curie coined for the rays emitted by uranium.' },
        { id: 'match3', item1: 'Polonium', item2: 'The element Marie named after her home country of Poland.' },
        { id: 'match4', item1: 'Petites Curies', item2: 'Mobile X-ray units used to help soldiers in WWI.' },
      ],
      evidence: [
        {
          id: 'ev1',
          question: "Find the sentence that lists the two degrees Marie Curie earned.",
          correctSentenceIndex: 4,
        },
        {
          id: 'ev2',
          question: "Find the sentence that states who won the 1903 Nobel Prize in Physics.",
          correctSentenceIndex: 9,
        },
      ]
    },
  },
  {
    id: 'photosynthesis-explainer',
    title: 'The Miracle of Photosynthesis',
    category: 'Science',
    imageUrl: photosynthesisImage?.imageUrl || '',
    imageHint: photosynthesisImage?.imageHint || 'sunlight through leaves',
    content: photosynthesisContent,
    sentences: photosynthesisSentences,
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
        }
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
          question: "Find the sentence that names the three main 'ingredients' for photosynthesis.",
          correctSentenceIndex: 3,
        },
        {
          id: 'ev2',
          question: "Find the sentence that explains what a food web is.",
          correctSentenceIndex: 12,
        },
      ]
    },
  },
    {
    id: 'tortoise-and-hare',
    title: 'The Tortoise and the Hare',
    category: 'Fable',
    imageUrl: tortoiseAndHareImage?.imageUrl || '',
    imageHint: tortoiseAndHareImage?.imageHint || 'tortoise racing',
    content: tortoiseAndHareContent,
    sentences: tortoiseAndHareSentences,
    quests: {
      multipleChoice: [
        {
          id: 'mc1',
          question: 'Why did the Hare lose the race?',
          options: ['He was too slow', 'He got lost', 'He stopped to take a nap', 'The Tortoise cheated'],
          correctAnswer: 'He stopped to take a nap',
        },
        {
          id: 'mc2',
          question: "What is the moral of the story?",
          options: ["Winning is everything", "Slow but steady wins the race", "Napping is good for you", "Never challenge a tortoise"],
          correctAnswer: "Slow but steady wins the race",
        },
      ],
      sequencing: [
        { id: 'seq1', event: 'The Hare boasts about his speed.' },
        { id: 'seq2', event: 'The Tortoise accepts the Hare\'s challenge.' },
        { id: 'seq3', event: 'The Hare takes a nap during the race.' },
        { id: 'seq4', event: 'The Tortoise wins the race.' },
      ],
      matching: [
        { id: 'match1', item1: 'Hare', item2: 'Boastful and overconfident.' },
        { id: 'match2', item1: 'Tortoise', item2: 'Quiet, determined, and steady.' },
        { id: 'match3', item1: 'Moral', item2: 'Slow but steady wins the race.' },
      ],
      evidence: [
        {
          id: 'ev1',
          question: "Find the sentence where the Tortoise accepts the challenge.",
          correctSentenceIndex: 2,
        },
        {
          id: 'ev2',
          question: "Find the sentence that contains the moral of the story.",
          correctSentenceIndex: 7,
        },
      ]
    },
  }
];
