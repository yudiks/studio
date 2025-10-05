
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const boyCriedWolfImage = PlaceHolderImages.find(img => img.id === 'boy-cried-wolf-1');

const content = [
    "There was once a young shepherd boy who tended his master's sheep near a dark forest. It was a lonely job, and to liven things up, he would often play tricks on the villagers. One day, feeling particularly bored, he decided to play a great prank. He took a deep breath and shouted, 'Wolf! Wolf! A wolf is attacking the flock!'",
    "The villagers immediately dropped their work, grabbing pitchforks and axes, and charged up the hill, ready to help. When they arrived, they found the boy laughing heartily at their panicked expressions. There was no wolf. The villagers were furious. 'Do not cry wolf when there is no wolf!' one of them said sternly before they all marched back down the hill.",
    "A few days later, the boy grew bored again and repeated his trick. 'Wolf! Wolf!' he screamed. Once again, the kind-hearted villagers rushed to his aid, only to be met with the boy's mocking laughter. This time, they were even angrier. They scolded him severely and told him they would never believe him again.",
    "Then, one evening, a real wolf crept silently from the forest and began to stalk the terrified sheep. The boy, frozen with fear, finally found his voice and cried 'Wolf! Wolf! Wolf!' as loudly as he could. But the villagers heard his cries and shook their heads. 'He's just trying to trick us again,' they said. No one came to help. The wolf attacked the flock, leaving the boy to weep over his terrible loss.",
    "When the boy later complained, the wise old man of the village told him, 'A liar will not be believed, even when he speaks the truth.' The moral is that honesty is a precious value, and if you are known for lying, people will not trust you, even when you desperately need them."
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
      { id: 'mc3', question: "What happened to the sheep in the end?", options: ["The villagers saved them", "The boy saved them", "They ran away", "The wolf caused great damage to the flock"], correctAnswer: "The wolf caused great damage to the flock" },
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
      { id: 'ev1', question: "Find the sentence that explains why the villagers were angry the first time.", correctSentenceIndex: 3 },
      { id: 'ev2', question: "Find the sentence that states the moral of the story.", correctSentenceIndex: 9 },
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
