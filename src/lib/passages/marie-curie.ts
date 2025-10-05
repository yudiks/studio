
import type { Passage } from '@/types';
import { PlaceHolderImages } from '../placeholder-images';

const marieCurieImage = PlaceHolderImages.find(img => img.id === 'marie-curie-1');

const content = [
  "Marie Curie, born Maria Skłodowska in Warsaw, Poland, in 1867, was a pioneering physicist and chemist whose work laid the foundation for our understanding of radioactivity and atomic science. From a young age, she displayed a remarkable aptitude for science and learning, but opportunities for higher education for women in Russian-occupied Poland were severely limited. Determined to pursue her passion, she made a pact with her sister to support each other's education abroad. Marie worked as a governess for several years, saving money so she could eventually move to Paris, France, to study at the prestigious Sorbonne. There, she lived a frugal life, often surviving on little more than bread and tea, but her dedication never wavered. She earned degrees in both Physics and Mathematics, finishing at the top of her class in both subjects.",
  "In Paris, she met Pierre Curie, a brilliant French physicist who would become her husband and indispensable research partner. Together, they embarked on groundbreaking research into the mysterious rays emitted by uranium, a phenomenon Marie would later name 'radioactivity.' Working in a poorly equipped and drafty shed that offered little protection from the elements, they conducted countless experiments with painstaking precision. Their tireless persistence led to the discovery of two new chemical elements in 1898: polonium, which Marie named after her native Poland, and radium, a highly radioactive element. For this work, Marie and Pierre Curie, along with their colleague Henri Becquerel, were awarded the Nobel Prize in Physics in 1903, making Marie the first woman to ever win a Nobel Prize.",
  "Tragedy struck in 1906 when Pierre was killed in a street accident in Paris. Despite her immense grief, Marie continued their work with extraordinary resolve and courage. She took over his professorship at the Sorbonne, becoming the first female professor in the university's long history. In 1911, her continued research into the properties of radium and its compounds earned her a second Nobel Prize, this time in Chemistry, for her work in isolating pure radium metal. This astonishing achievement made her the only person to ever win the Nobel Prize in two different scientific fields, a distinction that stood for over 50 years.",
  "During World War I, she demonstrated her commitment to applying science for the good of humanity. Recognizing that X-rays could help locate shrapnel in wounded soldiers, she developed mobile X-ray units, which became known as 'petites Curies' ('little Curies'). These mobile radiography units, housed in small trucks, could be driven to the front lines to help surgeons diagnose injuries more effectively. She personally trained 150 women as aides and drove the units herself, helping to treat an estimated one million soldiers and saving countless lives.",
  "Marie Curie's legacy is one of relentless curiosity, perseverance against extreme adversity, and a profound belief in the power of science to improve human life. However, her years of working with radioactive materials without understanding the dangers took a severe toll on her health. She died in 1934 from a blood disease caused by long-term exposure to radiation. To this day, her scientific notebooks from the 1890s are still so radioactive that they have to be stored in lead-lined boxes. She remains one of history's most important scientists, a powerful symbol of intellectual brilliance and unwavering determination."
];

const sentences = content.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

export const marieCurie: Passage = {
  id: 'marie-curie-biography',
  title: 'Marie Curie: A Life of Discovery',
  category: 'Biography',
  imageUrl: marieCurieImage?.imageUrl || '',
  imageHint: marieCurieImage?.imageHint || 'female scientist',
  content,
  sentences,
  keywords: [
    { word: 'pioneering', definition: 'Involving new ideas or methods.', synonyms: ['trailblazing', 'innovative', 'groundbreaking'], color: 'blue' },
    { word: 'aptitude', definition: 'A natural ability to do something.', synonyms: ['talent', 'flair', 'gift'], color: 'green' },
    { word: 'prestigious', definition: 'Inspiring respect and admiration; having high status.', synonyms: ['reputable', 'distinguished', 'esteemed'], color: 'purple' },
    { word: 'frugal', definition: 'Simple and plain and costing little.', synonyms: ['thrifty', 'economical', 'sparing'], color: 'blue' },
    { word: 'dedication', definition: 'The quality of being committed to a task or purpose.', synonyms: ['commitment', 'devotion', 'diligence'], color: 'green' },
    { word: 'phenomenon', definition: 'A fact or situation that is observed to exist or happen.', synonyms: ['occurrence', 'event', 'happening'], color: 'purple' },
    { word: 'persistence', definition: 'Continuing firmly in a course of action in spite of difficulty.', synonyms: ['tenacity', 'determination', 'resolve'], color: 'blue' },
    { word: 'resolve', definition: 'Firm determination to do something.', synonyms: ['determination', 'purposefulness', 'firmness'], color: 'green' },
    { word: 'legacy', definition: 'Something left or handed down by a predecessor.', synonyms: ['inheritance', 'heritage', 'bequest'], color: 'purple' },
    { word: 'perseverance', definition: 'Persistence in doing something despite difficulty or delay in achieving success.', synonyms: ['tenacity', 'determination', 'endurance'], color: 'blue' },
    { word: 'adversity', definition: 'Difficulties; misfortune.', synonyms: ['hardship', 'trouble', 'misfortune'], color: 'green' },
    { word: 'profound', definition: 'Very great or intense.', synonyms: ['deep', 'intense', 'keen'], color: 'purple' },
  ],
  quests: {
    multipleChoice: [
      {
        id: 'mc1',
        question: 'In which two fields did Marie Curie win Nobel Prizes?',
        options: ['Physics and Medicine', 'Chemistry and Literature', 'Physics and Chemistry', 'Medicine and Peace'],
        correctAnswer: 'Physics and Chemistry',
      },
      {
        id: 'mc2',
        question: 'What did Marie Curie name the first element she discovered?',
        options: ['Radium', 'Curium', 'Francium', 'Polonium'],
        correctAnswer: 'Polonium',
      },
      {
          id: 'mc3',
          question: "What were the 'petites Curies'?",
          options: ["Small research laboratories", "Marie Curie's daughters", "Mobile X-ray units for soldiers", "A type of glowing flower"],
          correctAnswer: "Mobile X-ray units for soldiers",
      },
      {
        id: 'mc4',
        question: 'Where was Marie Curie born?',
        options: ['Paris, France', 'Warsaw, Poland', 'Berlin, Germany', 'London, England'],
        correctAnswer: 'Warsaw, Poland',
      },
      {
        id: 'mc5',
        question: 'What does the term "radioactivity" describe?',
        options: ['The study of radios', 'Mysterious rays emitted by uranium', 'A type of chemical reaction', 'The color of radium'],
        correctAnswer: 'Mysterious rays emitted by uranium',
      },
      {
        id: 'mc6',
        question: 'Who was Pierre Curie?',
        options: ['Her brother', 'Her professor', 'Her husband and research partner', 'Her assistant'],
        correctAnswer: 'Her husband and research partner',
      },
    ],
    sequencing: [
      { id: 'seq1', event: 'Marie Curie moves to Paris to study at the Sorbonne.' },
      { id: 'seq2', event: 'Marie and Pierre Curie discover the elements polonium and radium.' },
      { id: 'seq3', event: 'Marie becomes the first woman to win a Nobel Prize.' },
      { id: 'seq4', event: 'Marie Curie wins her second Nobel Prize, this time in Chemistry.' },
      { id: 'seq5', event: 'She develops mobile X-ray units during World War I.' },
    ],
    matching: [
      { id: 'match1', item1: 'Sorbonne', item2: 'The university in Paris where Marie Curie studied and taught.' },
      { id: 'match2', item1: 'Radioactivity', item2: 'The term Marie Curie coined for the rays emitted by uranium.' },
      { id: 'match3', item1: 'Polonium', item2: 'The element Marie named after her home country of Poland.' },
      { id: 'match4', item1: 'Petites Curies', item2: 'Mobile X-ray units used to help soldiers in WWI.' },
    ],
    evidence: [
      {
        id: 'ev1',
        question: "Find the sentence that lists the two degrees Marie Curie earned.",
        correctSentenceIndex: 6,
      },
      {
        id: 'ev2',
        question: "Find the sentence that states who won the 1903 Nobel Prize in Physics.",
        correctSentenceIndex: 11,
      },
    ],
    fillInTheBlank: [
      { id: 'fib1', question: "Marie Curie was a pioneering physicist and ______.", correctAnswer: 'chemist' },
      { id: 'fib2', question: "She moved to Paris to study at the ______.", correctAnswer: 'Sorbonne' },
      { id: 'fib3', question: "The two new elements they discovered were polonium and ______.", correctAnswer: 'radium' },
      { id: 'fib4', question: "She became the first female ______ at the Sorbonne.", correctAnswer: 'professor' },
      { id: 'fib5', question: "Her legacy is one of relentless curiosity and ______ against adversity.", correctAnswer: 'perseverance' },
    ],
    shortAnswer: [
      { id: 'sa1', question: 'Why was it difficult for Marie Curie to get a higher education in Poland?' },
      { id: 'sa2', question: 'How did Marie Curie help during World War I?' },
    ]
  },
};
