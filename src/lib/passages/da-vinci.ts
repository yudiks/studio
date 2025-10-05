
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const daVinciImage = PlaceHolderImages.find(img => img.id === 'da-vinci-1');

const content = [
    "Leonardo da Vinci, born in 1452 in Vinci, Italy, was the ultimate 'Renaissance man,' a term for someone who is skilled in many different fields. His genius was not limited to one area; he excelled as a painter, sculptor, architect, musician, scientist, inventor, and more. Though he is most famous today for his iconic paintings like the 'Mona Lisa' and 'The Last Supper,' his scientific notebooks reveal a mind that was centuries ahead of its time. He possessed an insatiable curiosity that drove him to observe, question, and study everything from human anatomy and geology to the flight of birds and the movement of water.",
    "As an artist, Leonardo pioneered techniques that revolutionized painting. His use of sfumato, a method of softly blurring the edges of objects, created incredibly lifelike and atmospheric scenes that seemed to breathe. His understanding of light, shadow, and human expression was unparalleled. He believed that art was a science and that a true artist must have a deep understanding of the inner workings of nature. This philosophy guided his every brushstroke and sketch, infusing his creations with a profound depth and realism that went beyond mere representation.",
    "As an inventor and scientist, his thousands of pages of journals are filled with brilliant designs and observations. He sketched concepts for flying machines like helicopters and hang gliders, armored vehicles similar to modern tanks, and even a diving suit. These ideas were so advanced that they would not become a reality for hundreds of years. To understand the human body, he dissected numerous cadavers, creating detailed anatomical drawings that were astonishingly accurate for his era. These studies were not just for scientific knowledge; they directly informed his art, allowing him to depict the human form with unprecedented realism and emotion.",
    "Leonardo's legacy is found not just in his few finished masterpieces, but in the vast collection of notes and drawings he left behind. These journals showcase a restless, brilliant mind constantly exploring, questioning, and connecting disparate fields of knowledge. He saw no separation between art and science, viewing them as two deeply intertwined disciplines, both seeking to understand the beauty, complexity, and fundamental laws of the universe. His life's work stands as a powerful testament to the limitless potential of human curiosity and intellect."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const daVinci: Passage = {
  id: 'leonardo-da-vinci',
  title: 'Leonardo da Vinci: The Renaissance Man',
  category: 'Biography',
  imageUrl: daVinciImage?.imageUrl || '',
  imageHint: daVinciImage?.imageHint || 'vitruvian man',
  content,
  sentences,
  keywords: [
    { word: 'Renaissance', definition: 'A period of great cultural change and artistic activity in Europe that began in the 14th century.', synonyms: ['rebirth', 'revival', 'resurgence'], color: 'blue' },
    { word: 'iconic', definition: 'Relating to or of the nature of an icon; widely recognized and well-established.', synonyms: ['famous', 'legendary', 'emblematic'], color: 'green' },
    { word: 'insatiable', definition: 'Impossible to satisfy.', synonyms: ['unquenchable', 'voracious', 'unappeasable'], color: 'purple' },
    { word: 'pioneered', definition: 'Developed or was the first to use or apply (a new method, area of knowledge, or activity).', synonyms: ['developed', 'introduced', 'launched'], color: 'blue' },
    { word: 'atmospheric', definition: 'Creating a distinctive mood, typically of romance, mystery, or nostalgia.', synonyms: ['moody', 'evocative', 'emotive'], color: 'green' },
    { word: 'unparalleled', definition: 'Having no equal; exceptional.', synonyms: ['matchless', 'unequaled', 'incomparable'], color: 'purple' },
    { word: 'intertwined', definition: 'Twisted or twisted together.', synonyms: ['interwoven', 'linked', 'connected'], color: 'blue' },
  ],
  quests: {
    multipleChoice: [
      { id: 'mc1', question: "Which of these is NOT something Leonardo da Vinci was known for?", options: ["Painting", "Inventing", "Composing Music", "Sailing"], correctAnswer: "Sailing" },
      { id: 'mc2', question: "What artistic technique was Leonardo known for pioneering?", options: ["Pointillism", "Cubism", "Sfumato", "Surrealism"], correctAnswer: "Sfumato" },
      { id: 'mc3', question: "Leonardo's journals were filled with designs for what?", options: ["New recipes", "Flying machines", "Video games", "Musical instruments"], correctAnswer: "Flying machines" },
    ],
    sequencing: [
      { id: 'seq1', event: 'Leonardo is born in Vinci, Italy.' },
      { id: 'seq2', event: 'He becomes famous for paintings like the Mona Lisa.' },
      { id: 'seq3', event: 'He fills journals with inventions and anatomical drawings.' },
      { id: 'seq4', event: 'His work shows that art and science are connected.' },
    ],
    matching: [
      { id: 'match1', item1: 'Mona Lisa', item2: 'One of Leonardo\'s most famous paintings.' },
      { id: 'match2', item1: 'Sfumato', item2: 'A painting technique of soft, blurred edges.' },
      { id: 'match3', item1: 'Anatomy', item2: 'The study of the human body, which fascinated Leonardo.' },
    ],
    evidence: [
      { id: 'ev1', question: "Find the sentence that lists several of Leonardo's talents.", correctSentenceIndex: 1 },
      { id: 'ev2', question: "Find the sentence that mentions some of his futuristic inventions.", correctSentenceIndex: 7 },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "Leonardo da Vinci was the ultimate '______ man.'", correctAnswer: 'Renaissance' },
      { id: 'fib2', question: "His most famous paintings include the 'Mona Lisa' and 'The Last ______.'", correctAnswer: 'Supper' },
      { id: 'fib3', question: "He possessed an ______ curiosity that drove him to study everything.", correctAnswer: 'insatiable' },
      { id: 'fib4', question: "Leonardo ______ techniques like sfumato, a soft blurring of edges.", correctAnswer: 'pioneered' },
      { id: 'fib5', question: "His work was a testament to the idea that art and science are deeply ______.", correctAnswer: 'intertwined' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'Besides painting, name two other fields Leonardo da Vinci excelled in.' },
      { id: 'sa2', question: 'What does the passage say about the connection between art and science in Leonardo\'s work?' },
    ]
  },
};
