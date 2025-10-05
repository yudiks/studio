import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const boyCriedWolfImage = PlaceHolderImages.find(img => img.id === 'boy-cried-wolf-1');

const content = [
    "There was once a young shepherd boy who tended his master's sheep at the foot of a mountain near a dark forest. It was a rather lonely job for a young boy, and to liven things up, he would often play tricks on the villagers from the nearby town. One day, feeling particularly bored, he decided to play a prank. He took a deep breath and shouted towards the village, 'Wolf! Wolf! A wolf is attacking the flock!'",
    "The villagers heard his cries and, grabbing their pitchforks and axes, rushed up the hill to help him drive the wolf away. When they arrived, they found the boy laughing heartily at them for falling for his trick. There was no wolf in sight. The villagers were very angry and returned to their homes, warning the boy sternly not to cry 'wolf' when there was no wolf.",
    "A few days later, the boy got bored again and repeated his trick. He shouted, 'Wolf! Wolf!' and again the villagers were fooled and rushed to his aid, only to be laughed at once more. They were even angrier this time and told him they would never believe him again, no matter how much he shouted.",
    "Then, one evening as the sun was setting, a real wolf came out of the forest and began to attack the terrified sheep. The boy cried 'Wolf! Wolf!' as loudly as he could, his voice filled with genuine fear. But the villagers in the town below heard his cries and thought he was trying to trick them again. 'He won't fool us a third time,' they said to each other, and no one came to help. The wolf destroyed his entire flock, and the boy was left to weep over his loss.",
    "When the boy later complained to the villagers, the wise old man of the village told him, 'A liar will not be believed, even when he speaks the truth.' The moral of the story is that honesty is valued, and if you are known for lying, people will not trust you, even when you are in real trouble."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const boyCriedWolf: Passage = {
  id: 'the-boy-who-cried-wolf',
  title: 'The Boy Who Cried Wolf',
  category: 'Fable',
  imageUrl: boyCriedWolfImage?.imageUrl || '',
  imageHint: boyCriedWolfImage?.imageHint || 'shepherd boy',
  content,
  sentences,
  keywords: [
    { word: 'tended', definition: 'Regularly or frequently behave in a particular way or have a certain characteristic.', synonyms: ['cared for', 'looked after', 'ministered to'], color: 'blue' },
    { word: 'flock', definition: 'A number of birds of one kind feeding, resting, or traveling together.', synonyms: ['group', 'herd', 'drove'], color: 'green' },
    { word: 'moral', definition: 'A lesson, especially one concerning what is right or prudent, that can be derived from a story, a piece of information, or an experience.', synonyms: ['lesson', 'message', 'teaching'], color: 'purple' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "Why did the boy first shout 'Wolf!'?", options: ["He was scared", "He was lonely and wanted attention", "He saw a wolf", "The villagers told him to"], correctAnswer: "He was lonely and wanted attention" },
      { id: 'mc2', question: "Why didn't the villagers come when the real wolf appeared?", options: ["They were asleep", "They didn't hear him", "They thought he was lying again", "They were afraid of the wolf"], correctAnswer: "They thought he was lying again" },
      { id: 'mc3', question: "What happened to the sheep in the end?", options: ["The villagers saved them", "The boy saved them", "They ran away", "The wolf destroyed the flock"], correctAnswer: "The wolf destroyed the flock" },
    ],
    sequencing: [
      { id: 'seq1', event: 'A shepherd boy gets bored watching his sheep.' },
      { id: 'seq2', event: 'He falsely shouts "Wolf!" to trick the villagers.' },
      { id: 'seq3', event: 'A real wolf appears and attacks the sheep.' },
      { id: 'seq4', event: 'The boy cries for help, but no one believes him.' },
    ],
    matching: [
      { id: 'match1', item1: 'Shepherd Boy', item2: 'Played tricks and was not believed.' },
      { id: 'match2', item1: 'Villagers', item2: 'Were fooled twice and then ignored the boy.' },
      { id: 'match3', item1: 'Moral', item2: 'Liars are not believed, even when telling the truth.' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that explains why the villagers were angry the first time.", correctSentenceIndex: 2 },
      { id: 'ev2', question: "Find the sentence that states the moral of the story.", correctSentenceIndex: 7 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "There was once a young ______ boy.", correctAnswer: 'shepherd' },
      { id: 'fib2', question: "The villagers heard his cries and ______ up the hill to help him.", correctAnswer: 'rushed' },
      { id: 'fib3', question: "They were very ______ and warned him not to cry 'wolf'.", correctAnswer: 'angry' },
      { id: 'fib4', question: "A real wolf came out of the ______.", correctAnswer: 'forest' },
      { id: 'fib5', question: "The ______ of the story is that liars are not believed.", correctAnswer: 'moral' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'What was the boy\'s motivation for tricking the villagers?' },
      { id: 'sa2', question: 'What could the boy have done differently to get help when the real wolf appeared?' },
    ]
  },
};
