import type { StoryData } from '@/types';
import { PlaceHolderImages } from './placeholder-images';

const storyImage = PlaceHolderImages.find(img => img.id === 'story-image-1');

const storyContent = [
  "In the heart of the Whispering Woods, a young fox named Finn lived with his family. Finn was not like the other foxes. While they were content chasing mice and playing hide-and-seek, Finn dreamt of adventure. He had a tattered map, a gift from his grandfather, that was said to lead to the legendary Sunstone, a gem that could make plants grow overnight.",
  "One crisp autumn morning, Finn decided it was time. He packed a small bag with berries and a water flask, kissed his sleeping mother on the cheek, and crept out of the den. The map was tricky to read. It was full of riddles instead of directions. The first clue read: 'Where the river sings a rocky song, your journey has begun.'",
  "Finn followed the sound of rushing water until he reached the Gurgling Stream. The water tumbled over smooth, grey stones, creating a cheerful melody. On the other side of the stream, an old, wise owl named Professor Hoot watched him with large, knowing eyes. 'Ahem,' Professor Hoot cleared his throat. 'To cross this stream and prove your worth, you must answer a question of the earth.'",
  "Finn, though a little nervous, puffed out his chest. 'I'm ready,' he said. Professor Hoot asked, 'What has roots that nobody sees, is taller than trees, up, up it goes, and yet never grows?' Finn thought hard. He looked at the tall trees, the stream, and the sky. Then it hit him. 'A mountain!' he exclaimed.",
  "Professor Hoot hooted in approval. 'Indeed! Your mind is as sharp as your claws. You may cross.' The owl gestured with a wing to a hidden bridge made of woven vines. Finn thanked the professor and scurried across. His adventure had truly begun, and the mystery of the Sunstone was waiting to be unraveled.",
  "As Finn ventured deeper into the woods, he found a hidden grove where glowing flowers pulsed with a soft light. In the center of the grove sat Professor Hoot, who was reading a large book. 'Ah, Finn,' the owl said. 'You seek the Sunstone, but true power comes from knowledge. Let me tell you a story about a great human scientist, Marie Curie. She was born in Poland and moved to France, where she conducted groundbreaking research on radioactivity. Along with her husband, Pierre, she discovered two new elements: polonium and radium. Her work was so important that she became the first woman to win a Nobel Prize and the only person to win the Nobel Prize in two different scientific fields.'",
  "Marie Curie's journey wasn't easy. She faced many challenges as a woman in science during a time when few women were even allowed to attend university. Despite this, her determination was unyielding. She worked in a poorly equipped shed, often in cold and difficult conditions. Her passion for discovery drove her to isolate radium, a process that required her to process tons of pitchblende ore. Her hands were often sore and tired, but her spirit never wavered. She believed that science was beautiful and that its discoveries belonged to everyone, so she never patented her process for isolating radium.",
  "Professor Hoot then pointed a wing at one of the glowing flowers. 'These flowers have a secret, much like the elements Marie Curie discovered. They use a process called photosynthesis to turn sunlight into food. They absorb carbon dioxide from the air through tiny pores on their leaves and water from the soil through their roots. Using the energy from the sun, they convert these ingredients into glucose, which is a type of sugar that provides energy for the plant to grow. As a byproduct, they release oxygen, which is the very air that we animals breathe. This remarkable process is the foundation of most life on Earth, a quiet, constant miracle happening all around us.'",
  "Think about it, Finn. Every leaf on every tree is a tiny factory. These factories work silently, producing the food that sustains herbivores, which in turn sustain carnivores. It's a vast, interconnected web of life, all powered by our sun. Without photosynthesis, the Whispering Woods would not be so lush and green. The air wouldn't be so fresh. It's a fundamental process that demonstrates the elegant and intricate balance of nature. The vibrant colors of the flowers and the deep greens of the leaves are all signs of this life-giving process at work.",
  "Finn listened intently, his fascination with the Sunstone turning into a thirst for understanding the world around him. He realized that the real treasure wasn't a magical gem, but the knowledge of how things worked. The stories of determined scientists and the silent, powerful processes of nature were more magical than any stone. He thanked Professor Hoot for the stories and lessons. While the Sunstone remained a legend, Finn's quest for knowledge had just begun. He spent his days exploring the woods, not for treasure, but to learn the secrets of the plants, the animals, and the stars above. His map of riddles became a journal, where he sketched flowers and wrote down his observations, a true explorer of the world's wonders."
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
        question: 'What was Finn looking for initially?',
        options: ['A new den', 'The Sunstone', 'A bag of berries', 'Professor Hoot'],
        correctAnswer: 'The Sunstone',
      },
      {
        id: 'mc2',
        question: "Who is Marie Curie?",
        options: ["A famous explorer", "A Nobel Prize-winning scientist", "The queen of the Whispering Woods", "A character in a fairy tale"],
        correctAnswer: "A Nobel Prize-winning scientist",
      },
      {
        id: 'mc3',
        question: "What is photosynthesis?",
        options: ["A way for foxes to find food", "A process that turns sunlight into food for plants", "A type of magical spell", "A way to make stones glow"],
        correctAnswer: "A process that turns sunlight into food for plants",
      },
      {
        id: 'mc4',
        question: 'What did Marie Curie do with her discovery of radium isolation?',
        options: ['She sold it for a high price', 'She kept it a secret', 'She never patented it', 'She gave it to the king'],
        correctAnswer: 'She never patented it',
      },
      {
        id: 'mc5',
        question: 'What did Finn realize was the real treasure?',
        options: ['The Sunstone', 'A hidden stash of berries', 'Knowledge about the world', 'The hidden vine bridge'],
        correctAnswer: 'Knowledge about the world',
      }
    ],
    sequencing: [
      { id: 'seq1', event: 'Finn decides to start his adventure to find the Sunstone.' },
      { id: 'seq2', event: 'Finn solves Professor Hoot\'s riddle about the mountain.' },
      { id: 'seq3', event: 'Professor Hoot tells Finn about the scientist Marie Curie.' },
      { id: 'seq4', event: 'Finn learns how plants use photosynthesis to create food.' },
      { id: 'seq5', event: 'Finn decides his new quest is for knowledge, not treasure.' },
    ],
    matching: [
      { id: 'match1', character: 'Finn', description: 'A young, adventurous fox who seeks knowledge.' },
      { id: 'match2', character: 'Professor Hoot', description: 'An old, wise owl who teaches Finn about science and history.' },
      { id: 'match3', character: 'Marie Curie', description: 'A determined, Nobel Prize-winning scientist who discovered two elements.' },
      { id: 'match4', character: 'Photosynthesis', description: 'The process plants use to convert sunlight, water, and CO2 into food.' },
      { id: 'match5', character: 'Sunstone', description: 'A legendary gem that Finn was originally searching for.' },
    ],
    evidence: [
      {
        id: 'ev1',
        question: "Find the sentence that describes what Finn dreams of.",
        correctSentenceIndex: 2,
      },
       {
        id: 'ev2',
        question: "Find the sentence that names the two elements Marie Curie discovered.",
        correctSentenceIndex: 23,
      },
      {
        id: 'ev3',
        question: "Find the sentence that explains what byproduct plants release during photosynthesis.",
        correctSentenceIndex: 35,
      },
      {
        id: 'ev4',
        question: "Find the sentence that describes Marie Curie's belief about scientific discoveries.",
        correctSentenceIndex: 30,
      },
      {
        id: 'ev5',
        question: "Find the sentence that describes what Finn's map became at the end.",
        correctSentenceIndex: 51,
      }
    ]
  },
};
