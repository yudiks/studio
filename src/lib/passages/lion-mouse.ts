
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const lionMouseImage = PlaceHolderImages.find(img => img.id === 'lion-mouse-1');

const content = [
    "A mighty Lion was sleeping in his lair when a tiny field Mouse unexpectedly scampered across his nose and woke him up. The Lion, furious at having his sleep disturbed, laid his immense paw upon the little creature and was about to crush him. The poor Mouse, terrified, begged the Lion to spare his life. 'Please, oh king, let me go,' he squeaked, 'and one day I will surely repay your kindness.'",
    "The Lion was greatly amused at the idea that such an insignificant creature could ever help him, the king of the beasts. He let out a deep, rumbling laugh. 'Repay me? How could a tiny thing like you ever help me?' he chuckled. But he was in a generous mood, and the Mouse's plea was so earnest that he lifted his paw and let him go.",
    "Not long after, the very same Lion was caught in a trap of thick ropes laid by hunters. He roared in anger and struggled mightily, but his efforts only pulled the ropes tighter. His helpless roars echoed through the forest. The little Mouse, foraging nearby, heard the Lion's desperate cries and recognized the voice of the king who had spared his life. He ran to the spot to see what was wrong.",
    "Seeing the Lion's terrible plight, the Mouse did not hesitate. 'I can help!' he chirped, and immediately began to gnaw at the thick ropes with his small, sharp teeth. He worked tirelessly, snapping the strands one by one. Soon, he had chewed through the main ropes, and the Lion was able to break free. 'You laughed at me,' said the Mouse quietly. 'But now you see that even a little mouse can help a great lion.' The Lion was humbled and deeply grateful. The moral of the story is that mercy and kindness are always rewarded in unexpected ways. No act of kindness, however small, is ever in vain."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const lionMouse: Passage = {
  id: 'the-lion-and-the-mouse',
  title: 'The Lion and the Mouse',
  category: 'Fable',
  imageUrl: lionMouseImage?.imageUrl || '',
  imageHint: lionMouseImage?.imageHint || 'lion mouse',
  content,
  sentences,
  keywords: [
    { word: 'mighty', definition: 'Possessing great and impressive power or strength, especially on account of size.', synonyms: ['powerful', 'strong', 'muscular'], color: 'blue' },
    { word: 'scampered', definition: 'Ran with quick light steps, especially through fear or excitement.', synonyms: ['scurried', 'darted', 'dashed'], color: 'green' },
    { word: 'gnaw', definition: 'Bite at or nibble something persistently.', synonyms: ['chew', 'bite', 'nibble'], color: 'purple' },
    { word: 'vain', definition: 'Producing no result; useless.', synonyms: ['futile', 'pointless', 'worthless'], color: 'blue' },
  ],
  quests: {
      multipleChoice: [
          { id: 'mc1', question: "Why did the Lion originally let the Mouse go?", options: ["He was scared of the mouse", "He was amused by the idea the mouse could help him", "The mouse bit him", "The hunters arrived"], correctAnswer: "He was amused by the idea the mouse could help him" },
          { id: 'mc2', question: "How did the Mouse help the Lion?", options: ["He roared for help", "He fought the hunters", "He gnawed through the ropes of the net", "He brought the lion food"], correctAnswer: "He gnawed through the ropes of the net" },
          { id: 'mc3', question: "What is the moral of the story?", options: ["Lions are stronger than mice", "Always be afraid of lions", "Kindness is never wasted", "Hunters are dangerous"], correctAnswer: "Kindness is never wasted" },
      ],
      sequencing: [
          { id: 'seq1', event: 'A mouse accidentally wakes up a lion.' },
          { id: 'seq2', event: 'The lion catches the mouse but decides to let it go.' },
          { id: 'seq3', event: 'The lion gets caught in a hunter\'s net.' },
          { id: 'seq4', event: 'The mouse frees the lion by chewing the ropes.' },
      ],
      matching: [
          { id: 'match1', item1: 'Lion', item2: 'Powerful, but later becomes trapped.' },
          { id: 'match2', item1: 'Mouse', item2: 'Small, but repays a kindness.' },
          { id: 'match3', item1: 'Moral', item2: 'An act of kindness is never wasted.' },
      ],
      evidence: [
          { id: 'ev1', question: "Find the sentence where the mouse makes a promise to the lion.", correctSentenceIndex: 2 },
          { id: 'ev2', question: "Find the sentence that contains the main moral of the story.", correctSentenceIndex: 11 },
      ],
      fillInTheBlank: [
        { id: 'fib1', question: "A ______ Lion was sleeping in his lair.", correctAnswer: 'mighty' },
        { id: 'fib2', question: "The Mouse ______ over his nose and woke him up.", correctAnswer: 'scampered' },
        { id: 'fib3', question: "The Lion was amused at the idea that such a small ______ could ever help him.", correctAnswer: 'creature' },
        { id: 'fib4', question: "The mouse began to ______ at the ropes with his sharp teeth.", correctAnswer: 'gnaw' },
        { id: 'fib5', question: "Kindness is never ______, and no act of it, however small, is ever in vain.", correctAnswer: 'wasted' },
      ],
      shortAnswer: [
        { id: 'sa1', question: 'How did the Lion\'s attitude towards the Mouse change from the beginning to the end of the story?' },
        { id: 'sa2', question: 'What does the phrase "kindness is never wasted" mean to you?' },
      ]
  },
};
