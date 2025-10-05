
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const solarSystemImage = PlaceHolderImages.find(img => img.id === 'solar-system-1');

const content = [
    "Our solar system is a vast and wondrous place, a gravitationally bound system centered around our star, the Sun. It consists of eight planets, their moons, and countless smaller objects like asteroids, comets, and dwarf planets, all orbiting the Sun. The planets are divided into two distinct groups: the inner, rocky planets (Mercury, Venus, Earth, and Mars) and the outer gas and ice giants (Jupiter, Saturn, Uranus, and Neptune). Each planet travels in its own predictable, elliptical orbit around the Sun, held in its path by the Sun's immense gravitational pull.",
    "The inner planets—Mercury, Venus, Earth, and Mars—are relatively small and are composed mostly of rock and metal, with solid surfaces you could theoretically stand on. Mercury is the closest to the Sun and has extreme temperature swings. Venus is the hottest planet, with a thick, toxic atmosphere that traps heat. Earth, our home, is unique among them for its abundant liquid water, protective atmosphere, and the complex life it supports. Mars, the 'Red Planet,' gets its color from iron oxide (rust) on its surface and has a thin atmosphere and polar ice caps, making it a primary target of exploration for signs of past or present life.",
    "Beyond Mars lies the asteroid belt, a ring of millions of rocky objects, before we reach the outer planets. These are Jupiter, Saturn, Uranus, and Neptune, and they are enormous and composed mainly of hydrogen, helium, and other gases and ices. They lack a solid surface and are often called 'gas giants' (Jupiter and Saturn) or 'ice giants' (Uranus and Neptune). Jupiter is by far the largest planet, so big that all the other planets in the solar system could fit inside it. Saturn is famous for its stunning and complex system of rings, made of countless particles of ice and rock, which are visible even from Earth with a small telescope.",
    "Beyond Neptune lies the Kuiper Belt, a vast, icy region home to dwarf planets like Pluto, which was once considered the ninth planet before its reclassification in 2006. This distant realm is filled with icy bodies left over from the formation of the solar system. Even farther out is the Oort Cloud, a theoretical, immense sphere of icy bodies believed to be the source of long-period comets that occasionally visit the inner solar system. Our solar system is a dynamic and complex system, a tiny but beautiful part of the even larger Milky Way galaxy, which contains billions of other stars and potentially, other solar systems."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const solarSystem: Passage = {
  id: 'solar-system',
  title: 'Our Solar System',
  category: 'Science',
  imageUrl: solarSystemImage?.imageUrl || '',
  imageHint: solarSystemImage?.imageHint || 'solar system planets',
  content,
  sentences,
  keywords: [
    { word: 'wondrous', definition: 'Inspiring a feeling of wonder or delight; marvelous.', synonyms: ['amazing', 'wonderful', 'magnificent'], color: 'blue' },
    { word: 'asteroids', definition: 'A small rocky body orbiting the sun.', synonyms: ['planetoid', 'meteoroid'], color: 'green' },
    { word: 'immense', definition: 'Extremely large or great, especially in scale or degree.', synonyms: ['huge', 'vast', 'enormous'], color: 'purple' },
    { word: 'abundant', definition: 'Existing or available in large quantities; plentiful.', synonyms: ['plentiful', 'ample', 'copious'], color: 'blue' },
    { word: 'dynamic', definition: 'Characterized by constant change, activity, or progress.', synonyms: ['energetic', 'active', 'changing'], color: 'green' },
  ],
  quests: {
      multipleChoice: [
          { id: 'mc1', question: "Which of these is an outer, gas giant planet?", options: ["Mars", "Earth", "Jupiter", "Venus"], correctAnswer: "Jupiter" },
          { id: 'mc2', question: "What holds the planets in orbit around the Sun?", options: ["Magnetic fields", "Their speed", "The Sun's gravity", "The Kuiper Belt"], correctAnswer: "The Sun's gravity" },
          { id: 'mc3', question: "Which planet is largest?", options: ["Earth", "Saturn", "Jupiter", "Neptune"], correctAnswer: "Jupiter" },
      ],
      sequencing: [
          { id: 'seq1', event: 'Mercury' },
          { id: 'seq2', event: 'Venus' },
          { id: 'seq3', event: 'Earth' },
          { id: 'seq4', event: 'Mars' },
          { id: 'seq5', event: 'Jupiter' },
      ],
      matching: [
          { id: 'match1', item1: 'Inner Planets', item2: 'Rocky and small (Mercury, Venus, Earth, Mars).' },
          { id: 'match2', item1: 'Outer Planets', item2: 'Gas giants (Jupiter, Saturn, Uranus, Neptune).' },
          { id: 'match3', item1: 'Kuiper Belt', item2: 'Icy region beyond Neptune containing dwarf planets.' },
      ],
      evidence: [
          { id: 'ev1', question: "Find the sentence that lists the four inner planets.", correctSentenceIndex: 2 },
          { id: 'ev2', question: "Find the sentence that explains why Earth is unique.", correctSentenceIndex: 5 },
      ],
      fillInTheBlank: [
        { id: 'fib1', question: "Our solar system is centered around our star, the ______.", correctAnswer: 'Sun' },
        { id: 'fib2', question: "The inner planets are smaller and composed mostly of rock and ______.", correctAnswer: 'metal' },
        { id: 'fib3', question: "______ is the largest planet in the solar system.", correctAnswer: 'Jupiter' },
        { id: 'fib4', question: "Beyond Neptune lies the ______, a vast, icy region.", correctAnswer: 'Kuiper Belt' },
        { id: 'fib5', question: "The solar system is a tiny part of the even larger ______ galaxy.", correctAnswer: 'Milky Way' },
      ],
      shortAnswer: [
        { id: 'sa1', question: 'Name the two groups the planets are divided into.' },
        { id: 'sa2', question: 'What is the Kuiper Belt?' },
      ]
  },
};
