import type { StoryData } from '@/types';
import { PlaceHolderImages } from './placeholder-images';

const storyImage = PlaceHolderImages.find(img => img.id === 'story-image-1');

const storyContent = [
  "In the heart of the Whispering Woods, a young fox named Finn lived with his family. Finn was not like the other foxes. While they were content chasing mice and playing hide-and-seek, Finn dreamt of adventure. He had a tattered map, a gift from his grandfather, that was said to lead to the legendary Sunstone, a gem that could make plants grow overnight.",
  "One crisp autumn morning, Finn decided it was time. He packed a small bag with berries and a water flask, kissed his sleeping mother on the cheek, and crept out of the den. The map was tricky to read. It was full of riddles instead of directions. The first clue read: 'Where the river sings a rocky song, your journey has begun.'",
  "Finn followed the sound of rushing water until he reached the Gurgling Stream. The water tumbled over smooth, grey stones, creating a cheerful melody. On the other side of the stream, an old, wise owl named Professor Hoot watched him with large, knowing eyes. 'Ahem,' Professor Hoot cleared his throat. 'To cross this stream and prove your worth, you must answer a question of the earth.'",
  "Finn, though a little nervous, puffed out his chest. 'I'm ready,' he said. Professor Hoot asked, 'What has roots that nobody sees, is taller than trees, up, up it goes, and yet never grows?' Finn thought hard. He looked at the tall trees, the stream, and the sky. Then it hit him. 'A mountain!' he exclaimed.",
  "Professor Hoot hooted in approval. 'Indeed! Your mind is as sharp as your claws. You may cross.' The owl gestured with a wing to a hidden bridge made of woven vines. Finn thanked the professor and scurried across. His adventure had truly begun, and the mystery of the Sunstone was waiting to be unraveled."
];

const sentences = storyContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const storyData: StoryData = {
  id: 'whispering-woods-1',
  title: 'The Secret of the Whispering Woods',
  imageUrl: storyImage?.imageUrl || '',
  imageHint: storyImage?.imageHint || 'jungle temple',
  content: storyContent,
  sentences: sentences,
  quests: {
    multipleChoice: [
      {
        id: 'mc1',
        question: 'What was Finn looking for?',
        options: ['A new den', 'The Sunstone', 'A bag of berries', 'Professor Hoot'],
        correctAnswer: 'The Sunstone',
      },
      {
        id: 'mc2',
        question: "What was the first clue on the map?",
        options: ["'Where the old owl resides.'", "'Follow the North Star.'", "'Where the river sings a rocky song.'", "'Past the tallest tree.'"],
        correctAnswer: "'Where the river sings a rocky song.'",
      },
      {
        id: 'mc3',
        question: "Who did Finn meet at the Gurgling Stream?",
        options: ["His mother", "A wise turtle", "Another fox", "Professor Hoot"],
        correctAnswer: "Professor Hoot",
      }
    ],
    sequencing: [
      { id: 'seq1', event: 'Finn decides to start his adventure.' },
      { id: 'seq2', event: 'Finn finds the Gurgling Stream.' },
      { id: 'seq3', event: 'Finn correctly answers Professor Hoot\'s riddle.' },
      { id: 'seq4', event: 'Finn crosses the hidden vine bridge.' },
    ],
    matching: [
      { id: 'match1', character: 'Finn', description: 'A young, adventurous fox.' },
      { id: 'match2', character: 'Professor Hoot', description: 'An old, wise owl who guards the stream.' },
      { id: 'match3', character: 'Finn\'s Grandfather', description: 'The original owner of the treasure map.' },
    ],
    evidence: [
      {
        id: 'ev1',
        question: "Find the sentence that describes what Finn dreams of.",
        correctSentenceIndex: 2,
      },
       {
        id: 'ev2',
        question: "Find the sentence that contains the owl's riddle.",
        correctSentenceIndex: 12,
      }
    ]
  },
};
