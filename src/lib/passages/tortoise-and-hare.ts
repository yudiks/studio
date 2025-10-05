import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const tortoiseAndHareImage = PlaceHolderImages.find(img => img.id === 'tortoise-hare-1');

const content = [
  "A Hare was once boasting of his speed before the other animals. 'I have never yet been beaten,' said he, 'when I put forth my full speed. I challenge anyone here to race with me.' The other animals were all too intimidated to accept, knowing the Hare's incredible swiftness. But then, the Tortoise said quietly from the back of the crowd, 'I accept your challenge.'",
  "'That is a good joke,' said the Hare, laughing loudly. 'I could dance around you all the way to the finish line.' The Tortoise simply replied, 'Keep your boasting till you've won. Shall we race?' The other animals agreed to set a course and act as judges. The Fox, known for his cunning, marked the starting and finishing lines.",
  "As the race began, the Hare darted almost out of sight at once. After running for some time, he looked back and could not see the Tortoise anywhere. To show his contempt for his slow competitor, the Hare decided he had more than enough time for a rest. He lay down in a patch of soft clover and promptly fell into a deep nap. Meanwhile, the Tortoise plodded on and plodded on, never stopping for a single moment. His pace was slow, but it was constant.",
  "When the Hare awoke from his nap, he was startled to see the sun was already beginning to set. He jumped up and ran as fast as he could, but it was too late. As he neared the finish line, he saw the Tortoise just crossing it, greeted by the cheers of the other animals. The Hare had learned a valuable lesson. Then the Tortoise said: 'Slow but steady wins the race.'"
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const tortoiseAndHare: Passage = {
  id: 'tortoise-and-hare',
  title: 'The Tortoise and the Hare',
  category: 'Fable',
  imageUrl: tortoiseAndHareImage?.imageUrl || '',
  imageHint: tortoiseAndHareImage?.imageHint || 'tortoise racing',
  content,
  sentences,
  keywords: [
    { word: 'boasting', definition: 'Talking with excessive pride and self-satisfaction about one\'s achievements, possessions, or abilities.', synonyms: ['bragging', 'crowing', 'showing off'], color: 'blue' },
    { word: 'contempt', definition: 'The feeling that a person or a thing is beneath consideration, worthless, or deserving scorn.', synonyms: ['disrespect', 'disdain', 'scorn'], color: 'green' },
    { word: 'plodded', definition: 'Walked doggedly and slowly with heavy steps.', synonyms: ['trudged', 'slogged', 'trekked'], color: 'purple' },
  ],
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
      {
        id: 'mc3',
        question: "What was the Hare doing at the beginning of the story?",
        options: ["Sleeping", "Eating", "Boasting", "Hiding"],
        correctAnswer: "Boasting",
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
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "A Hare was once ______ of his speed before the other animals.", correctAnswer: 'boasting' },
      { id: 'fib2', question: "To show his ______ for the Tortoise, the Hare lay down to have a nap.", correctAnswer: 'contempt' },
      { id: 'fib3', question: "The Tortoise ______ on and plodded on.", correctAnswer: 'plodded' },
      { id: 'fib4', question: "When the Hare awoke, he saw the Tortoise near the ______-post.", correctAnswer: 'winning' },
      { id: 'fib5', question: "The moral is: 'Slow but ______ wins the race.'", correctAnswer: 'steady' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'Describe the Hare\'s personality in one sentence.' },
      { id: 'sa2', question: 'Why do you think the Tortoise accepted the challenge, even though he was slow?' },
    ]
  },
};
