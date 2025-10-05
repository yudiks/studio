
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const boyCriedWolfImage = PlaceHolderImages.find(img => img.id === 'boy-cried-wolf-1');

const content = [
    "There was once a young shepherd boy who tended his master's sheep at the foot of a mountain near a dark forest. It was a rather lonely job, and his only companions were the grazing sheep and the sound of the wind. To liven things up and get some attention, he would often play tricks on the villagers from the nearby town. One sunny afternoon, feeling particularly bored, he decided to play a great prank. He took a deep breath and shouted towards the village with all his might, 'Wolf! Wolf! A wolf is attacking the flock!'",
    "The villagers immediately dropped their work, grabbing pitchforks, axes, and whatever tools they could find. They charged up the hill, their hearts pounding with fear and urgency, ready to help the boy and save the precious sheep. When they arrived at the pasture, they found the boy doubled over, laughing heartily at their panicked expressions. There was no wolf in sight, only the calm, grazing sheep. The villagers were furious at being fooled. 'Do not cry wolf when there is no wolf!' one of them said sternly, shaking his fist before they all marched back down the hill.",
    "A few days later, the boy grew bored once again and, forgetting the villagers' warning, he decided to repeat his trick. 'Wolf! Wolf!' he screamed, pretending to be even more frightened than before. Once again, the kind-hearted villagers were fooled and rushed to his aid, fearing the worst. They arrived, breathless and ready for a fight, only to be met with the boy's mocking laughter. This time, they were even angrier. They scolded him severely and told him they would never believe him again, no matter how much he shouted for help.",
    "Then, one evening as the sun was setting and casting long shadows across the field, a real wolf crept silently from the forest and began to stalk the terrified sheep. The boy, frozen with fear, finally found his voice and cried 'Wolf! Wolf! Wolf!' as loudly as he could, his voice filled with genuine terror. But the villagers in the town below heard his cries and shook their heads. 'He's just trying to trick us again,' they said to each other. 'He won't fool us a third time.' No one came to help. The wolf, facing no resistance, attacked the flock and caused great damage, leaving the boy to weep over his terrible loss.",
    "When the boy later complained to the villagers about their lack of help, the wise old man of the village put a hand on his shoulder and told him, 'A liar will not be believed, even when he speaks the truth.' The moral of the story is that honesty is a precious value, and if you are known for lying, people will not trust you or come to your aid, even when you are in real trouble and desperately need them."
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
