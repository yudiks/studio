
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const ameliaEarhartImage = PlaceHolderImages.find(img => img.id === 'amelia-earhart-1');

const content = [
    "Amelia Earhart was a pioneering American aviator who broke numerous records and captured the world's imagination with her courage and spirit of adventure. Born in Kansas in 1897, she defied traditional gender roles from a young age, playing sports, exploring her neighborhood, and learning to fix cars. Her life changed forever when she took her first airplane ride in 1920; a ten-minute flight in California left her with an unshakeable conviction. From that moment on, she knew she had to fly, and she worked odd jobs to save enough money for flying lessons.",
    "In 1932, she became the first woman to fly solo nonstop across the Atlantic Ocean, a dangerous and exhausting journey that made her an international hero. She was not only a skilled pilot but also a powerful advocate for women's rights and a symbol of the modern, independent woman. She encouraged women to pursue their dreams, break free from societal constraints, and enter fields traditionally dominated by men. As a bestselling author and a charismatic public speaker, she became a role model for a generation of women, proving that they could succeed in any field they chose, including the high-stakes world of aviation.",
    "In 1937, Earhart set out on her most ambitious flight: an attempt to circumnavigate the globe around the equator. She and her navigator, Fred Noonan, had successfully completed over 22,000 miles of the journey, crossing the Atlantic, Africa, India, and Southeast Asia. The final, perilous leg was across the vast Pacific Ocean. During their approach to tiny Howland Island, a remote refueling stop, their radio transmissions became erratic and then ceased. Their plane had mysteriously disappeared.",
    "Despite an extensive and unprecedented search by the U.S. Navy and Coast Guard, the largest sea and air search in history at the time, no trace of them or their Lockheed Electra aircraft was ever found. Amelia Earhart's disappearance remains one of the greatest unsolved mysteries of the 20th century, sparking countless theories and expeditions that continue to this day. But her legacy is not defined by her disappearance. She is remembered as a fearless trailblazer who pushed the boundaries of what was possible and inspired millions to chase their own horizons, leaving behind a testament to the power of courage and determination in the face of the unknown."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const ameliaEarhart: Passage = {
  id: 'amelia-earhart',
  title: 'Amelia Earhart: Queen of the Air',
  category: 'Biography',
  imageUrl: ameliaEarhartImage?.imageUrl || '',
  imageHint: ameliaEarhartImage?.imageHint || 'vintage airplane',
  content,
  sentences,
  keywords: [
    { word: 'aviator', definition: 'A pilot.', synonyms: ['pilot', 'flyer', 'airman'], color: 'blue' },
    { word: 'advocate', definition: 'A person who publicly supports or recommends a particular cause or policy.', synonyms: ['champion', 'supporter', 'proponent'], color: 'green' },
    { word: 'circumnavigate', definition: 'Sail or travel all the way around (something, especially the world).', synonyms: ['go around', 'circle', 'orbit'], color: 'purple' },
    { word: 'extensive', definition: 'Covering or affecting a large area.', synonyms: ['large-scale', 'widespread', 'comprehensive'], color: 'blue' },
    { word: 'legacy', definition: 'Something left or handed down by a predecessor.', synonyms: ['inheritance', 'heritage', 'bequest'], color: 'green' },
    { word: 'trailblazer', definition: 'A person who makes a new track through wild country; a pioneer.', synonyms: ['pioneer', 'innovator', 'groundbreaker'], color: 'purple' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "What was Amelia Earhart's most famous achievement in 1932?", options: ["Flying around the world", "First woman to fly solo across the Atlantic", "Inventing a new type of plane", "Becoming a senator"], correctAnswer: "First woman to fly solo across the Atlantic" },
      { id: 'mc2', question: "What happened during her attempt to circumnavigate the globe?", options: ["She successfully completed the trip", "She ran out of fuel over Europe", "Her plane disappeared over the Pacific Ocean", "She decided to stop in Australia"], correctAnswer: "Her plane disappeared over the Pacific Ocean" },
      { id: 'mc3', question: "Who was Amelia Earhart's navigator on her final flight?", options: ["Charles Lindbergh", "Fred Noonan", "Howard Hughes", "Orville Wright"], correctAnswer: "Fred Noonan" },
    ],
    sequencing: [
      { id: 'seq1', event: 'Amelia becomes the first woman to fly solo across the Atlantic.' },
      { id: 'seq2', event: 'She becomes an international hero and advocate for women.' },
      { id: 'seq3', event: 'She attempts to fly around the world in 1937.' },
      { id: 'seq4', event: 'Her plane disappears over the Pacific Ocean.' },
    ],
    matching: [
      { id: 'match1', item1: '1932', item2: 'Year she flew solo across the Atlantic.' },
      { id: 'match2', item1: 'Fred Noonan', item2: 'Her navigator on the final flight.' },
      { id: 'match3', item1: 'Howland Island', item2: 'Her intended destination when she disappeared.' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that describes her famous 1932 flight.", correctSentenceIndex: 2 },
      { id: 'ev2', question: "Find the sentence that names her navigator.", correctSentenceIndex: 5 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "Amelia Earhart was a pioneering American ______.", correctAnswer: 'aviator' },
      { id: 'fib2', question: "She was a powerful ______ for women's rights.", correctAnswer: 'advocate' },
      { id: 'fib3', question: "In 1937, she set out to ______ the globe.", correctAnswer: 'circumnavigate' },
      { id: 'fib4', question: "Her plane mysteriously disappeared over the ______ Ocean.", correctAnswer: 'Pacific' },
      { id: 'fib5', question: "Her legacy is as a fearless ______ who inspired millions.", correctAnswer: 'trailblazer' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'Besides being a pilot, what was another important role Amelia Earhart had?' },
      { id: 'sa2', question: 'What is the great mystery surrounding Amelia Earhart?' },
    ]
  },
};
