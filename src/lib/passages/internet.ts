
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const internetImage = PlaceHolderImages.find(img => img.id === 'internet-1');

const content = [
    "The internet is a vast, global network of interconnected computers that allows us to share information and communicate with each other from anywhere with a connection. Its origins trace back to the 1960s, during the Cold War, as a United States military project called ARPANET. The primary goal of ARPANET was to create a decentralized communication network that could withstand a nuclear attack. The idea was that if one part of the network was damaged or destroyed, information could be automatically and instantly rerouted through other paths to reach its destination, making the system incredibly resilient.",
    "In its early days, the internet was a far cry from what we know today. It was used almost exclusively by scientists, academics, and government researchers to share data, send messages, and access remote supercomputers. It was a completely text-based system, requiring complex commands and technical knowledge, which made it inaccessible to the general public. This exclusive, academic phase lasted for over two decades, laying the foundational protocols and technologies for the explosion that was to come.",
    "The major turning point came with the invention of the World Wide Web by British scientist Sir Tim Berners-Lee in 1989. The Web allowed users to navigate between pages of information using hyperlinks, creating a user-friendly, graphical interface for the first time. This innovation, combined with the creation of the first user-friendly web browser, Mosaic, in 1993, made the internet accessible to ordinary people. This suddenly paved the way for the creation of public websites, email for everyone, and eventually online commerce and social media. The 'dot-com' boom of the late 1990s saw thousands of new companies emerge, eager to capitalize on this new digital frontier.",
    "Today, the internet has become a completely integral part of modern life, revolutionizing how we work, learn, shop, entertain ourselves, and connect with one another. From streaming high-definition movies and participating in global video conferences to controlling smart devices in our homes and accessing the sum of human knowledge on our phones, its influence is everywhere. It has created massive new industries while transforming or dismantling old ones, establishing itself as one of the most powerful and disruptive technologies in all of human history."
];
const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const internet: Passage = {
  id: 'how-the-internet-works',
  title: 'How the Internet Works',
  category: 'Technology',
  imageUrl: internetImage?.imageUrl || '',
  imageHint: internetImage?.imageHint || 'computer network',
  content,
  sentences,
  keywords: [
    { word: 'interconnected', definition: 'Having all constituent parts linked or connected.', synonyms: ['linked', 'related', 'associated'], color: 'blue' },
    { word: 'decentralized', definition: 'Move the control of (an organization or government) from a single place to several smaller ones.', synonyms: ['distributed', 'dispersed'], color: 'green' },
    { word: 'accessible', definition: 'Able to be reached or entered.', synonyms: ['available', 'reachable', 'attainable'], color: 'purple' },
    { word: 'hyperlinks', definition: 'A link from a hypertext file or document to another location or file.', synonyms: ['links', 'weblinks'], color: 'blue' },
    { word: 'revolutionizing', definition: 'Changing (something) radically or fundamentally.', synonyms: ['transforming', 'reforming', 'overhauling'], color: 'green' },
  ],
  quests: {
      multipleChoice: [
          { id: 'mc1', question: "What was the internet originally called?", options: ["Webnet", "World Wide Web", "ARPANET", "Infonet"], correctAnswer: "ARPANET" },
          { id: 'mc2', question: "Who is credited with inventing the World Wide Web?", options: ["The US Military", "Bill Gates", "Steve Jobs", "Sir Tim Berners-Lee"], correctAnswer: "Sir Tim Berners-Lee" },
          { id: 'mc3', question: "What was the original purpose of ARPANET?", options: ["For online shopping", "To connect universities", "To withstand a nuclear attack", "For social media"], correctAnswer: "To withstand a nuclear attack" },
      ],
      sequencing: [
          { id: 'seq1', event: 'The US military creates ARPANET in the 1960s.' },
          { id: 'seq2', event: 'Scientists and academics use it to share research.' },
          { id: 'seq3', event: 'Sir Tim Berners-Lee invents the World Wide Web.' },
          { id: 'seq4', event: 'The internet becomes a public and integral part of modern life.' },
      ],
      matching: [
          { id: 'match1', item1: 'ARPANET', item2: 'The precursor to the modern internet.' },
          { id: 'match2', item1: 'World Wide Web', item2: 'A system of interconnected pages and hyperlinks.' },
          { id: 'match3', item1: 'Hyperlinks', item2: 'Allowed users to navigate between pages.' },
      ],
      evidence: [
          { id: 'ev1', question: "Find the sentence that explains ARPANET's original purpose.", correctSentenceIndex: 2 },
          { id: 'ev2', question: "Find the sentence that describes what the World Wide Web enabled users to do.", correctSentenceIndex: 6 },
      ],
      fillInTheBlank: [
        { id: 'fib1', question: "The internet is a global network of ______ computers.", correctAnswer: 'interconnected' },
        { id: 'fib2', question: "ARPANET aimed to create a ______ communication network.", correctAnswer: 'decentralized' },
        { id: 'fib3', question: "The ______ allowed users to navigate between pages using hyperlinks.", correctAnswer: 'World Wide Web' },
        { id: 'fib4', question: "The internet has become an ______ part of modern life.", correctAnswer: 'integral' },
        { id: 'fib5', question: "The internet is ______ how we work, learn, and connect.", correctAnswer: 'revolutionizing' },
      ],
      shortAnswer: [
        { id: 'sa1', question: 'Before the World Wide Web, who primarily used the internet?' },
        { id: 'sa2', question: 'What key invention made the internet user-friendly for the public?' },
      ]
  },
};
