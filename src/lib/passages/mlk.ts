import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const mlkImage = PlaceHolderImages.find(img => img.id === 'mlk-1');

const content = [
    "Martin Luther King Jr. was a Baptist minister and one of the most prominent leaders in the American civil rights movement from the mid-1950s until his assassination in 1968. Born in Atlanta, Georgia, King advocated for civil rights through nonviolence and civil disobedience. His approach was inspired by his Christian beliefs and the nonviolent activism of Mahatma Gandhi.",
    "He led numerous peaceful protests, marches, and boycotts to challenge racial segregation and discrimination, most notably the Montgomery Bus Boycott and the 1963 March on Washington. These events brought national and international attention to the injustices faced by African Americans in the United States. His powerful speeches and writings moved a nation and galvanized support for the movement.",
    "King's 'I Have a Dream' speech, delivered during the March on Washington, is one of the most famous speeches in American history. In it, he called for an end to racism and envisioned a society where people are judged not by the color of their skin, but by the content of their character. This powerful vision of an integrated and equal society became a defining message of the civil rights movement.",
    "His leadership was instrumental in the passage of landmark legislation, including the Civil Rights Act of 1964, which outlawed discrimination, and the Voting Rights Act of 1965, which helped to secure voting rights for African Americans. In 1964, at the age of 35, he was awarded the Nobel Peace Prize for his nonviolent struggle for civil rights, becoming the youngest recipient at the time. Martin Luther King Jr.'s legacy continues to inspire movements for freedom and equality around the world."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const mlk: Passage = {
  id: 'martin-luther-king-jr',
  title: 'Martin Luther King Jr.',
  category: 'Biography',
  imageUrl: mlkImage?.imageUrl || '',
  imageHint: mlkImage?.imageHint || 'Martin Luther King Jr',
  content,
  sentences,
  keywords: [
    { word: 'prominent', definition: 'Important; famous.', synonyms: ['leading', 'eminent', 'distinguished'], color: 'blue' },
    { word: 'nonviolence', definition: 'The use of peaceful means, not force, to bring about political or social change.', synonyms: ['pacifism', 'peaceful resistance'], color: 'green' },
    { word: 'civil disobedience', definition: 'The refusal to comply with certain laws or to pay taxes and fines, as a peaceful form of political protest.', synonyms: ['passive resistance', 'protest'], color: 'purple' },
    { word: 'segregation', definition: 'The enforced separation of different racial groups in a country, community, or institution.', synonyms: ['separation', 'apartheid', 'discrimination'], color: 'blue' },
    { word: 'instrumental', definition: 'Serving as a means of pursuing an aim.', synonyms: ['influential', 'involved', 'active'], color: 'green' },
    { word: 'legacy', definition: 'Something left or handed down by a predecessor.', synonyms: ['inheritance', 'heritage', 'bequest'], color: 'purple' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "What method did Martin Luther King Jr. advocate for?", options: ["Violence", "Nonviolence and civil disobedience", "Writing letters only", "Running for office"], correctAnswer: "Nonviolence and civil disobedience" },
      { id: 'mc2', question: "What prestigious award did MLK Jr. receive in 1964?", options: ["Pulitzer Prize", "Grammy Award", "Nobel Peace Prize", "Presidential Medal of Freedom"], correctAnswer: "Nobel Peace Prize" },
      { id: 'mc3', question: "Whose nonviolent activism inspired Martin Luther King Jr.?", options: ["Nelson Mandela", "Mahatma Gandhi", "Abraham Lincoln", "Susan B. Anthony"], correctAnswer: "Mahatma Gandhi" },
    ],
    sequencing: [
      { id: 'seq1', event: 'King becomes a leader in the civil rights movement.' },
      { id: 'seq2', event: 'He delivers his "I Have a Dream" speech.' },
      { id: 'seq3', event: 'He is awarded the Nobel Peace Prize.' },
      { id: 'seq4', event: 'His work helps lead to the Civil Rights and Voting Rights Acts.' },
    ],
    matching: [
      { id: 'match1', item1: 'I Have a Dream', item2: 'King\'s most famous speech.' },
      { id: 'match2', item1: 'Nonviolence', item2: 'The core principle of his activism.' },
      { id: 'match3', item1: 'Civil Rights Act of 1964', item2: 'A landmark law his activism helped pass.' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that mentions who inspired King's methods.", correctSentenceIndex: 1 },
      { id: 'ev2', question: "Find the sentence that states the main theme of his famous speech.", correctSentenceIndex: 3 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "Martin Luther King Jr. was a ______ minister.", correctAnswer: 'Baptist' },
      { id: 'fib2', question: "He advanced civil rights through ______ and civil disobedience.", correctAnswer: 'nonviolence' },
      { id: 'fib3', question: "His 'I Have a Dream' speech was delivered during the March on ______.", correctAnswer: 'Washington' },
      { id: 'fib4', question: "His leadership was ______ in the passage of the Civil Rights Act of 1964.", correctAnswer: 'instrumental' },
      { id: 'fib5', question: "In 1964, he was awarded the Nobel ______ Prize.", correctAnswer: 'Peace' },
    ],
    shortAnswer: [
      { id: 'sa1', question: "What was the main goal of the civil rights movement led by Dr. King?" },
      { id: 'sa2', question: 'What is the message of the "I Have a Dream" speech, according to the text?' },
    ]
  },
};
