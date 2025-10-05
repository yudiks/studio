import type { Passage } from '@/types';
import { PlaceHolderImages } from './placeholder-images';

const marieCurieImage = PlaceHolderImages.find(img => img.id === 'marie-curie-1');
const photosynthesisImage = PlaceHolderImages.find(img => img.id === 'photosynthesis-1');
const tortoiseAndHareImage = PlaceHolderImages.find(img => img.id === 'tortoise-hare-1');
const daVinciImage = PlaceHolderImages.find(img => img.id === 'da-vinci-1');
const waterCycleImage = PlaceHolderImages.find(img => img.id === 'water-cycle-1');
const greatWallImage = PlaceHolderImages.find(img => img.id === 'great-wall-1');
const mlkImage = PlaceHolderImages.find(img => img.id === 'mlk-1');
const solarSystemImage = PlaceHolderImages.find(img => img.id === 'solar-system-1');
const cleopatraImage = PlaceHolderImages.find(img => img.id === 'cleopatra-1');
const internetImage = PlaceHolderImages.find(img => img.id === 'internet-1');
const lionMouseImage = PlaceHolderImages.find(img => img.id === 'lion-mouse-1');
const einsteinImage = PlaceHolderImages.find(img => img.id === 'einstein-1');
const humanHeartImage = PlaceHolderImages.find(img => img.id === 'human-heart-1');
const ameliaEarhartImage = PlaceHolderImages.find(img => img.id === 'amelia-earhart-1');
const printingPressImage = PlaceHolderImages.find(img => img.id === 'printing-press-1');
const boyCriedWolfImage = PlaceHolderImages.find(img => img.id === 'boy-cried-wolf-1');
const janeGoodallImage = PlaceHolderImages.find(img => img.id === 'jane-goodall-1');
const dnaImage = PlaceHolderImages.find(img => img.id === 'dna-1');
const galileoImage = PlaceHolderImages.find(img => img.id === 'galileo-1');
const ancientEgyptImage = PlaceHolderImages.find(img => img.id === 'ancient-egypt-1');


const marieCurieContent = [
  "Marie Curie, born Maria Skłodowska in Warsaw, Poland, in 1867, was a pioneering physicist and chemist whose work laid the foundation for our understanding of radioactivity. From a young age, she displayed a remarkable aptitude for science and learning, but opportunities for higher education for women in Poland were limited. Determined to pursue her passion, she moved to Paris, France, to study at the prestigious Sorbonne. There, she lived a frugal life, often surviving on little more than bread and tea, but her dedication never wavered. She earned degrees in both Physics and Mathematics, finishing at the top of her class.",
  "In Paris, she met Pierre Curie, a fellow scientist who would become her husband and research partner. Together, they embarked on groundbreaking research into the mysterious rays emitted by uranium, a phenomenon Marie would later name 'radioactivity.' Working in a poorly equipped shed that was little more than a shack, they conducted countless experiments. Their persistence led to the discovery of two new elements in 1898: polonium, which Marie named after her native Poland, and radium. For this work, Marie and Pierre Curie, along with Henri Becquerel, were awarded the Nobel Prize in Physics in 1903, making Marie the first woman to win a Nobel Prize.",
  "Tragedy struck in 1906 when Pierre was killed in a street accident. Despite her immense grief, Marie continued their work with extraordinary resolve. She took over his professorship at the Sorbonne, becoming the first female professor at the university. In 1911, her continued research earned her a second Nobel Prize, this time in Chemistry, for her work in isolating pure radium. This made her the only person to ever win the Nobel Prize in two different scientific fields. During World War I, she developed mobile X-ray units, known as 'petites Curies,' to help diagnose injuries in wounded soldiers on the battlefield, saving countless lives. Marie Curie's legacy is one of relentless curiosity, perseverance against adversity, and a profound belief in the power of science to help humanity."
];
const marieCurieSentences = marieCurieContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const photosynthesisContent = [
  "Photosynthesis is the remarkable process that allows plants, algae, and some bacteria to convert light energy into chemical energy, creating the food they need to survive. This vital process is the foundation of nearly all life on Earth. It all begins when a plant absorbs sunlight through chlorophyll, the green pigment found in its leaves. This pigment is what gives plants their characteristic green color and is the key to capturing the sun's power. At the same time, the plant takes in carbon dioxide from the atmosphere through tiny pores on its leaves called stomata, and it draws up water from the soil through its roots.",
  "Inside the plant's cells, a complex series of chemical reactions takes place. Using the captured light energy, the plant transforms the carbon dioxide and water into glucose, a type of sugar that serves as its energy source. This glucose fuels the plant's growth, helps it build its structure (like stems and leaves), and is stored for later use. As a crucial byproduct of this process, the plant releases oxygen into the atmosphere. This oxygen is the very air that we and most other animals need to breathe to live.",
  "The impact of photosynthesis extends far beyond the individual plant. It is the primary source of organic matter in most ecosystems. Herbivores, or plant-eating animals, get their energy by consuming plants. Carnivores, or meat-eating animals, then get their energy by eating herbivores. This transfer of energy, which all started with the sun, creates a complex and interconnected food web. Furthermore, over billions of years, photosynthesis has fundamentally changed our planet's atmosphere, enriching it with the oxygen that made complex animal life possible. Every forest, every meadow, and even the algae in the ocean are part of this silent, life-sustaining miracle that continuously replenishes the air we breathe and fuels the world around us."
];
const photosynthesisSentences = photosynthesisContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const tortoiseAndHareContent = [
  "A Hare was once boasting of his speed before the other animals. 'I have never yet been beaten,' said he, 'when I put forth my full speed. I challenge anyone here to race with me.' The Tortoise said quietly, 'I accept your challenge.' 'That is a good joke,' said the Hare; 'I could dance around you all the way.' 'Keep your boasting till you've won,' answered the Tortoise. 'Shall we race?'",
  "So a course was fixed and a start was made. The Hare darted almost out of sight at once, but soon stopped and, to show his contempt for the Tortoise, lay down to have a nap. The Tortoise plodded on and plodded on, and when the Hare awoke from his nap, he saw the Tortoise just near the winning-post and could not run up in time to save the race. Then the Tortoise said: 'Slow but steady wins the race.'"
];
const tortoiseAndHareSentences = tortoiseAndHareContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const daVinciContent = [
    "Leonardo da Vinci, born in 1452 in Vinci, Italy, was the ultimate 'Renaissance man.' His genius was not limited to one field; he excelled as a painter, sculptor, architect, musician, scientist, inventor, and more. Though he is most famous for his iconic paintings like the 'Mona Lisa' and 'The Last Supper,' his scientific notebooks reveal a mind that was centuries ahead of its time. He was fascinated by the world around him and possessed an insatiable curiosity that drove him to study everything from human anatomy to the flight of birds.",
    "As an artist, Leonardo pioneered techniques like sfumato, a soft blurring of edges that created incredibly lifelike and atmospheric scenes. His understanding of light, shadow, and human expression was unparalleled. As an inventor, his journals are filled with designs for flying machines, armored vehicles, and diving suits, concepts that would not become reality for hundreds of years. He dissected human bodies to understand their mechanics, creating detailed anatomical drawings that were astonishingly accurate. His work was a testament to the idea that art and science are not separate, but deeply intertwined, both seeking to understand the beauty and complexity of the universe.",
];
const daVinciSentences = daVinciContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const waterCycleContent = [
    "The water cycle, also known as the hydrologic cycle, is the continuous movement of water on, above, and below the surface of the Earth. This cycle has been happening for billions of years and is essential for all life on our planet. It begins with evaporation, where the sun's heat turns water from oceans, lakes, and rivers into vapor, which rises into the atmosphere. Plants also release water vapor in a process called transpiration.",
    "As this water vapor rises, it cools and condenses, forming clouds. When the water droplets in the clouds become too heavy, they fall back to Earth as precipitation, which can be rain, snow, sleet, or hail. This water then collects in rivers, lakes, and oceans, or soaks into the ground, becoming groundwater. From there, the cycle begins all over again. This constant recycling ensures that water is distributed all across the planet, sustaining ecosystems and civilizations.",
];
const waterCycleSentences = waterCycleContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const greatWallContent = [
    "The Great Wall of China is not a single wall but a vast network of fortifications stretching over 13,000 miles. Built over centuries by various Chinese dynasties, its primary purpose was to protect the Chinese Empire from invasions by nomadic groups from the north. The most famous sections of the wall were built by the Ming Dynasty (1368–1644). Construction involved millions of soldiers, peasants, and prisoners, and it is considered one of the most impressive architectural feats in human history.",
    "The wall was more than just a physical barrier. It featured watchtowers, barracks, and signaling stations, allowing for the rapid communication of enemy movements through smoke signals and flags. While it was not always successful in preventing invasions, the Great Wall served as a powerful symbol of Chinese strength and a psychological deterrent. Today, it stands as a UNESCO World Heritage site and a testament to the incredible perseverance and ingenuity of ancient China.",
];
const greatWallSentences = greatWallContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const mlkContent = [
    "Martin Luther King Jr. was a Baptist minister and one of the most prominent leaders in the American civil rights movement from the mid-1950s until his assassination in 1968. Born in Atlanta, Georgia, King advanced civil rights through nonviolence and civil disobedience, inspired by his Christian beliefs and the nonviolent activism of Mahatma Gandhi. He led peaceful protests, marches, and boycotts to challenge racial segregation and discrimination.",
    "His powerful speeches and writings moved a nation. King's 'I Have a Dream' speech, delivered during the 1963 March on Washington, is one of the most famous speeches in American history, calling for an end to racism and envisioning a society where people are judged not by the color of their skin, but by the content of their character. His leadership was instrumental in the passage of the Civil Rights Act of 1964 and the Voting Rights Act of 1965. In 1964, he was awarded the Nobel Peace Prize for his nonviolent struggle for civil rights. Martin Luther King Jr.'s legacy continues to inspire movements for freedom and equality around the world.",
];
const mlkSentences = mlkContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const solarSystemContent = [
    "Our solar system is a vast and wondrous place, centered around our star, the Sun. It consists of eight planets, their moons, and countless smaller objects like asteroids, comets, and dwarf planets. The planets are divided into two groups: the inner, rocky planets (Mercury, Venus, Earth, and Mars) and the outer, gas giants (Jupiter, Saturn, Uranus, and Neptune). Each planet travels in its own orbit around the Sun, held in place by the Sun's immense gravitational pull.",
    "The inner planets are smaller and composed mostly of rock and metal, with solid surfaces. Earth, our home, is unique for its abundant liquid water and life. The outer planets are enormous, composed mainly of hydrogen, helium, and other gases, and they lack a solid surface. Jupiter is the largest planet, so big that all the other planets in the solar system could fit inside it. Beyond Neptune lies the Kuiper Belt, a vast, icy region home to dwarf planets like Pluto. The solar system is a dynamic and complex system, a tiny part of the even larger Milky Way galaxy.",
];
const solarSystemSentences = solarSystemContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const cleopatraContent = [
    "Cleopatra VII was the last active ruler of the Ptolemaic Kingdom of Egypt. Though she was of Greek descent, she embraced Egyptian culture and was the first Ptolemaic ruler to learn the Egyptian language. Known for her intelligence, charm, and political ambition, Cleopatra was a formidable leader who navigated a complex world of shifting alliances and Roman expansion.",
    "She famously formed powerful alliances with two of Rome's most influential figures: Julius Caesar and later, Mark Antony. With Caesar, she solidified her grip on the Egyptian throne and had a son, Caesarion. After Caesar's assassination, she aligned with Mark Antony, both for political and personal reasons. Their partnership posed a significant challenge to Caesar's heir, Octavian. The conflict culminated in the naval Battle of Actium in 31 BCE, where the forces of Antony and Cleopatra were defeated. Rather than be captured and paraded in a Roman triumph, Cleopatra chose to end her own life, marking the end of the Ptolemaic dynasty and the beginning of Egypt's rule as a province of the Roman Empire.",
];
const cleopatraSentences = cleopatraContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const internetContent = [
    "The internet is a global network of interconnected computers that allows us to share information and communicate with each other from anywhere with a connection. It began in the 1960s as a United States military project called ARPANET, which aimed to create a decentralized communication network that could withstand a nuclear attack. In the early days, it was used primarily by scientists and academics to share research.",
    "The invention of the World Wide Web by Sir Tim Berners-Lee in 1989 and the creation of the first web browser in 1990 transformed the internet from a specialist tool into something accessible to the public. The web allowed users to navigate between pages of information using hyperlinks, making it user-friendly and paving the way for websites, email, and online commerce. Today, the internet has become an integral part of modern life, revolutionizing how we work, learn, shop, and connect with one another.",
];
const internetSentences = internetContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const lionMouseContent = [
    "A mighty Lion was sleeping in his lair when a tiny Mouse, unexpectedly running about, scampered over his nose and woke him up. The Lion, angry at having his sleep disturbed, laid his great paw on the little creature and was about to crush him. The poor Mouse, terrified, begged the Lion to spare his life. 'Please let me go,' he squeaked, 'and one day I will surely repay you.' The Lion, amused at the idea that such a small creature could ever help him, laughed and let him go.",
    "Not long after, the Lion was caught in a net laid by some hunters. He roared in anger and struggled to free himself, but his efforts only tightened the ropes. The little Mouse heard the Lion's roars, and running to the spot, he began to gnaw at the ropes with his sharp teeth. Soon, he had chewed through the main ropes, and the Lion was able to break free. 'You laughed at the thought of me ever being able to help you,' said the Mouse. 'But now you see that even a little mouse can help a great lion.' The moral of the story is that kindness is never wasted, and no act of it, however small, is ever in vain.",
];
const lionMouseSentences = lionMouseContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const einsteinContent = [
    "Albert Einstein, born in Germany in 1879, is one of the most famous scientists in history. He is best known for his theory of relativity, which fundamentally changed our understanding of space, time, gravity, and the universe. His equation, E=mc², is the world's most famous equation and explains the relationship between energy and mass.",
    "In 1905, often called his 'miracle year,' Einstein published four groundbreaking papers that would revolutionize physics. Besides the theory of special relativity, he explained the photoelectric effect, which describes how light can behave as both a wave and a particle. This work earned him the Nobel Prize in Physics in 1921. Einstein's work laid the foundation for modern physics and has had a profound impact on technology, including the development of nuclear energy and GPS.",
];
const einsteinSentences = einsteinContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const humanHeartContent = [
    "The human heart is an incredible organ, a powerful muscle that works tirelessly to pump blood throughout the body. Located in the center of the chest, it's about the size of a fist. The heart has four chambers: two atria at the top and two ventricles at the bottom. These chambers work together as a two-part pump.",
    "The right side of the heart receives deoxygenated blood from the body and pumps it to the lungs to pick up oxygen. The left side of the heart then receives this oxygen-rich blood from the lungs and pumps it out to the rest of the body. This continuous circuit, beating about 100,000 times a day, delivers the oxygen and nutrients that every cell in our body needs to survive. Valves between the chambers ensure that blood flows in only one direction, making the heart an incredibly efficient machine.",
];
const humanHeartSentences = humanHeartContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const ameliaEarhartContent = [
    "Amelia Earhart was a pioneering American aviator who broke numerous records and captured the world's imagination with her courage and spirit of adventure. In 1932, she became the first woman to fly solo across the Atlantic Ocean, a feat that made her an international hero. She was not only a skilled pilot but also a powerful advocate for women's rights, encouraging women to pursue their dreams and break free from traditional roles.",
    "In 1937, Earhart set out on her most ambitious flight: an attempt to circumnavigate the globe. She and her navigator, Fred Noonan, had completed over two-thirds of the journey when their plane mysteriously disappeared over the Pacific Ocean while en route to Howland Island. Despite an extensive search, no trace of them or their aircraft was ever found. Amelia Earhart's disappearance remains one of the greatest unsolved mysteries of the 20th century, but her legacy as a fearless trailblazer who inspired millions continues to endure.",
];
const ameliaEarhartSentences = ameliaEarhartContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const printingPressContent = [
    "The invention of the printing press by Johannes Gutenberg around 1440 was a turning point in human history. Before the printing press, books were copied by hand, a slow and expensive process that made them rare and accessible only to the wealthy and the clergy. Gutenberg's invention, which used movable metal type, allowed for the mass production of books and other texts quickly and cheaply.",
    "This innovation had a revolutionary impact on society. It fueled the Renaissance, the Reformation, and the Age of Enlightenment by allowing new ideas to spread rapidly across Europe and beyond. Literacy rates increased as books became more affordable and available to the general public. For the first time, people could access knowledge and form their own opinions without relying solely on religious or political authorities. The printing press democratized information and laid the groundwork for the modern world.",
];
const printingPressSentences = printingPressContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const boyCriedWolfContent = [
    "There was once a young shepherd boy who tended his sheep at the foot of a mountain near a dark forest. It was a lonely job, and to liven things up, he would often play tricks. One day, he shouted, 'Wolf! Wolf!' The villagers heard his cries and rushed up the hill to help him, only to find him laughing at them. They were very angry and warned him not to cry 'wolf' when there was no wolf.",
    "A few days later, the boy did the same thing again, and again the villagers were fooled. They were even angrier this time and told him they would not believe him again. Then, one evening, a real wolf came out of the forest and began to attack the sheep. The boy cried 'Wolf! Wolf!' as loudly as he could, but the villagers thought he was trying to trick them again and did not come to help. The wolf destroyed his entire flock. The moral of the story is that liars are not believed, even when they tell the truth.",
];
const boyCriedWolfSentences = boyCriedWolfContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const janeGoodallContent = [
    "Dr. Jane Goodall is a world-renowned primatologist and anthropologist, famous for her groundbreaking 60-year study of wild chimpanzees in Gombe Stream National Park, Tanzania. Beginning her research in 1960, she immersed herself in their world, observing them with patience and empathy. At the time, it was unheard of for a young woman with no scientific degree to conduct such research, but her passion and determination won her the support of the famous paleoanthropologist Louis Leakey.",
    "Goodall's discoveries transformed our understanding of primates and our own species. She was the first to observe chimpanzees making and using tools, a behavior previously thought to be exclusive to humans. She also documented their complex social structures, emotional lives, and even their capacity for warfare. Her work challenged the long-held belief that humans were completely separate and unique from the rest of the animal kingdom. Today, Dr. Goodall is a global icon for conservation, advocating for the protection of chimpanzees and their habitats through the Jane Goodall Institute and its Roots & Shoots program.",
];
const janeGoodallSentences = janeGoodallContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const dnaContent = [
    "Deoxyribonucleic acid, or DNA, is the molecule that carries the genetic instructions for the development, functioning, growth, and reproduction of all known living organisms and many viruses. Often described as the 'blueprint of life,' DNA is a long molecule shaped like a twisted ladder, known as a double helix. The 'rungs' of this ladder are made of four chemical bases: adenine (A), guanine (G), cytosine (C), and thymine (T).",
    "The specific sequence of these bases determines the instructions in a gene. 'A' always pairs with 'T', and 'C' always pairs with 'G'. This elegant structure allows DNA to replicate itself with remarkable accuracy, ensuring that genetic information is passed down from one generation to the next. The discovery of the double helix structure by James Watson and Francis Crick in 1953, based on the work of Rosalind Franklin and Maurice Wilkins, was a monumental achievement in biology and has paved the way for advances in medicine, genetics, and biotechnology.",
];
const dnaSentences = dnaContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const galileoContent = [
    "Galileo Galilei (1564-1642) was an Italian astronomer, physicist, and engineer whose work was fundamental to the Scientific Revolution. He is often called the 'father of observational astronomy' because he was one of the first to use a telescope to study the heavens. His observations challenged the long-standing geocentric model, which placed the Earth at the center of the universe.",
    "With his improved telescope, Galileo discovered the four largest moons of Jupiter (now called the Galilean moons), observed the phases of Venus, and studied the craters and mountains on the Moon. His findings provided strong evidence for the heliocentric model proposed by Nicolaus Copernicus, which correctly placed the Sun at the center of the solar system. This put him in direct conflict with the Catholic Church, and he was eventually tried by the Inquisition and placed under house arrest for the rest of his life. Despite this, Galileo's work laid the groundwork for Newton's laws of motion and forever changed our place in the cosmos.",
];
const galileoSentences = galileoContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];

const ancientEgyptContent = [
    "Ancient Egypt was one of the world's first great civilizations, flourishing for nearly 3,000 years along the fertile banks of the Nile River. The civilization is famous for its monumental architecture, including the Great Pyramids of Giza and the Sphinx, which were built as tombs for their powerful pharaohs. The Egyptians developed a complex society with a rich culture, a hierarchical government, and a polytheistic religion.",
    "They were pioneers in many fields. They developed a form of writing called hieroglyphics, created a 365-day calendar, and made significant advances in medicine, mathematics, and engineering. Religion was central to their lives, and they believed in a detailed afterlife, which led to their elaborate mummification practices to preserve the body for the journey to the next world. The legacy of ancient Egypt continues to captivate and influence the world, a testament to its enduring power and sophistication.",
];
const ancientEgyptSentences = ancientEgyptContent.join(' ').match( /[^.?!]+[.?!]+/g ) || [];


export const passages: Passage[] = [
  {
    id: 'marie-curie-biography',
    title: 'Marie Curie: A Life of Discovery',
    category: 'Biography',
    imageUrl: marieCurieImage?.imageUrl || '',
    imageHint: marieCurieImage?.imageHint || 'female scientist',
    content: marieCurieContent,
    sentences: marieCurieSentences,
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
        }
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
          correctSentenceIndex: 4,
        },
        {
          id: 'ev2',
          question: "Find the sentence that states who won the 1903 Nobel Prize in Physics.",
          correctSentenceIndex: 9,
        },
      ]
    },
  },
  {
    id: 'photosynthesis-explainer',
    title: 'The Miracle of Photosynthesis',
    category: 'Science',
    imageUrl: photosynthesisImage?.imageUrl || '',
    imageHint: photosynthesisImage?.imageHint || 'sunlight through leaves',
    content: photosynthesisContent,
    sentences: photosynthesisSentences,
    keywords: [
      { word: 'remarkable', definition: 'Worthy of attention; striking.', synonyms: ['extraordinary', 'amazing', 'notable'], color: 'blue' },
      { word: 'vital', definition: 'Absolutely necessary or important; essential.', synonyms: ['essential', 'critical', 'crucial'], color: 'green' },
      { word: 'foundation', definition: 'The basis or groundwork of anything.', synonyms: ['base', 'groundwork', 'cornerstone'], color: 'purple' },
      { word: 'pigment', definition: 'The natural coloring matter of animal or plant tissue.', synonyms: ['color', 'tint', 'hue'], color: 'blue' },
      { word: 'characteristic', definition: 'A feature or quality belonging typically to a person, place, or thing.', synonyms: ['typical', 'distinctive', 'particular'], color: 'green' },
      { word: 'byproduct', definition: 'An incidental or secondary product made in the manufacture or synthesis of something else.', synonyms: ['side effect', 'offshoot', 'spin-off'], color: 'purple' },
      { word: 'ecosystems', definition: 'A biological community of interacting organisms and their physical environment.', synonyms: ['community', 'environment', 'habitat'], color: 'blue' },
      { word: 'interconnected', definition: 'Having all constituent parts linked or connected.', synonyms: ['linked', 'related', 'associated'], color: 'green' },
      { word: 'replenishes', definition: 'Fills (something) up again.', synonyms: ['refills', 'restores', 'restocks'], color: 'purple' },
    ],
    quests: {
      multipleChoice: [
        {
          id: 'mc1',
          question: 'What is the main purpose of photosynthesis?',
          options: ['To release oxygen', 'To absorb water', 'To convert light energy into chemical energy (food)', 'To make leaves green'],
          correctAnswer: 'To convert light energy into chemical energy (food)',
        },
        {
          id: 'mc2',
          question: "What is the name of the green pigment that captures sunlight?",
          options: ["Stomata", "Glucose", "Chlorophyll", "Oxygen"],
          correctAnswer: "Chlorophyll",
        },
        {
            id: 'mc3',
            question: "What gas do plants release as a byproduct of photosynthesis?",
            options: ["Carbon Dioxide", "Nitrogen", "Oxygen", "Glucose"],
            correctAnswer: "Oxygen",
        }
      ],
      sequencing: [
        { id: 'seq1', event: 'A plant absorbs sunlight, carbon dioxide, and water.' },
        { id: 'seq2', event: 'Chlorophyll captures the sun\'s energy.' },
        { id: 'seq3', event: 'The plant converts the ingredients into glucose.' },
        { id: 'seq4', event: 'The plant uses glucose for energy and growth.' },
        { id: 'seq5', event: 'Oxygen is released into the atmosphere.' },
      ],
      matching: [
        { id: 'match1', item1: 'Chlorophyll', item2: 'The green pigment that absorbs light energy.' },
        { id: 'match2', item1: 'Glucose', item2: 'The sugar that plants produce for energy.' },
        { id: 'match3', item1: 'Stomata', item2: 'Tiny pores on leaves where carbon dioxide enters.' },
        { id: 'match4', item1: 'Oxygen', item2: 'The gas released by plants that animals breathe.' },
      ],
      evidence: [
        {
          id: 'ev1',
          question: "Find the sentence that names the three main 'ingredients' for photosynthesis.",
          correctSentenceIndex: 3,
        },
        {
          id: 'ev2',
          question: "Find the sentence that explains what a food web is.",
          correctSentenceIndex: 12,
        },
      ]
    },
  },
    {
    id: 'tortoise-and-hare',
    title: 'The Tortoise and the Hare',
    category: 'Fable',
    imageUrl: tortoiseAndHareImage?.imageUrl || '',
    imageHint: tortoiseAndHareImage?.imageHint || 'tortoise racing',
    content: tortoiseAndHareContent,
    sentences: tortoiseAndHareSentences,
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
      ]
    },
  },
  {
    id: 'leonardo-da-vinci',
    title: 'Leonardo da Vinci: The Renaissance Man',
    category: 'Biography',
    imageUrl: daVinciImage?.imageUrl || '',
    imageHint: daVinciImage?.imageHint || 'vitruvian man',
    content: daVinciContent,
    sentences: daVinciSentences,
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
        { id: 'ev2', question: "Find the sentence that mentions some of his futuristic inventions.", correctSentenceIndex: 6 },
      ]
    },
  },
  {
    id: 'water-cycle',
    title: 'The Earth\'s Water Cycle',
    category: 'Science',
    imageUrl: waterCycleImage?.imageUrl || '',
    imageHint: waterCycleImage?.imageHint || 'water cycle diagram',
    content: waterCycleContent,
    sentences: waterCycleSentences,
    keywords: [
      { word: 'continuous', definition: 'Forming an unbroken whole; without interruption.', synonyms: ['unbroken', 'uninterrupted', 'nonstop'], color: 'blue' },
      { word: 'essential', definition: 'Absolutely necessary; extremely important.', synonyms: ['vital', 'crucial', 'indispensable'], color: 'green' },
      { word: 'evaporation', definition: 'The process of turning from liquid into vapor.', synonyms: ['vaporization', 'drying', 'desiccation'], color: 'purple' },
      { word: 'transpiration', definition: 'The process where plants absorb water through the roots and then give off water vapor through pores in their leaves.', synonyms: ['sweating', 'perspiration', 'exhalation'], color: 'blue' },
      { word: 'condenses', definition: 'Changes from a gas or vapor to a liquid.', synonyms: ['liquefies', 'precipitates', 'thickens'], color: 'green' },
      { word: 'precipitation', definition: 'Rain, snow, sleet, or hail that falls to or condenses on the ground.', synonyms: ['rainfall', 'downpour', 'snowfall'], color: 'purple' },
      { word: 'sustaining', definition: 'Strengthening or supporting physically or mentally.', synonyms: ['maintaining', 'supporting', 'nourishing'], color: 'blue' },
    ],
    quests: {
      multipleChoice: [
        { id: 'mc1', question: "What is the process of the sun heating water and turning it into vapor?", options: ["Condensation", "Precipitation", "Evaporation", "Collection"], correctAnswer: "Evaporation" },
        { id: 'mc2', question: "What are clouds formed from?", options: ["Cooled water vapor", "Sunlight", "Oxygen", "Groundwater"], correctAnswer: "Cooled water vapor" },
      ],
      sequencing: [
        { id: 'seq1', event: 'The sun heats water, causing evaporation.' },
        { id: 'seq2', event: 'Water vapor rises and cools, forming clouds (condensation).' },
        { id: 'seq3', event: 'Water falls back to Earth as precipitation.' },
        { id: 'seq4', event: 'Water collects in oceans, lakes, and rivers.' },
      ],
      matching: [
        { id: 'match1', item1: 'Evaporation', item2: 'Water turning into vapor.' },
        { id: 'match2', item1: 'Condensation', item2: 'Vapor turning into clouds.' },
        { id: 'match3', item1: 'Precipitation', item2: 'Water falling from clouds (rain, snow).' },
      ],
      evidence: [
        { id: 'ev1', question: "Find the sentence that defines the water cycle.", correctSentenceIndex: 0 },
        { id: 'ev2', question: "Find the sentence that lists four types of precipitation.", correctSentenceIndex: 4 },
      ]
    },
  },
  {
    id: 'great-wall-of-china',
    title: 'The Great Wall of China',
    category: 'History',
    imageUrl: greatWallImage?.imageUrl || '',
    imageHint: greatWallImage?.imageHint || 'great wall',
    content: greatWallContent,
    sentences: greatWallSentences,
    keywords: [
      { word: 'fortifications', definition: 'A defensive wall or other reinforcement built to strengthen a place against attack.', synonyms: ['defenses', 'ramparts', 'bulwarks'], color: 'blue' },
      { word: 'dynasties', definition: 'A line of hereditary rulers of a country.', synonyms: ['empires', 'regimes', 'houses'], color: 'green' },
      { word: 'nomadic', definition: 'Living the life of a nomad; wandering.', synonyms: ['roving', 'migratory', 'wandering'], color: 'purple' },
      { word: 'architectural', definition: 'Relating to the art or practice of designing and constructing buildings.', synonyms: ['structural', 'constructional', 'design'], color: 'blue' },
      { word: 'deterrent', definition: 'A thing that discourages or is intended to discourage someone from doing something.', synonyms: ['disincentive', 'discouragement', 'hindrance'], color: 'green' },
      { word: 'ingenuity', definition: 'The quality of being clever, original, and inventive.', synonyms: ['creativity', 'inventiveness', 'cleverness'], color: 'purple' },
    ],
    quests: {
      multipleChoice: [
        { id: 'mc1', question: "What was the main purpose of the Great Wall?", options: ["To keep animals in", "To serve as a road", "To protect against invasions", "For decoration"], correctAnswer: "To protect against invasions" },
        { id: 'mc2', question: "Which dynasty built the most famous parts of the wall?", options: ["Han Dynasty", "Ming Dynasty", "Qin Dynasty", "Tang Dynasty"], correctAnswer: "Ming Dynasty" },
      ],
      sequencing: [
        { id: 'seq1', event: 'Various Chinese dynasties build fortifications.' },
        { id: 'seq2', event: 'The Ming Dynasty builds the most well-known sections.' },
        { id: 'seq3', event: 'The wall is used for military defense and communication.' },
        { id: 'seq4', event: 'The Great Wall becomes a UNESCO World Heritage site.' },
      ],
      matching: [
        { id: 'match1', item1: 'Ming Dynasty', item2: 'Built the most famous sections of the wall.' },
        { id: 'match2', item1: 'Watchtowers', item2: 'Used for signaling and defense.' },
        { id: 'match3', item1: 'Nomadic groups', item2: 'The primary invaders the wall was built to stop.' },
      ],
      evidence: [
        { id: 'ev1', question: "Find the sentence that explains the wall's main purpose.", correctSentenceIndex: 1 },
        { id: 'ev2', question: "Find the sentence that explains how soldiers communicated along the wall.", correctSentenceIndex: 4 },
      ]
    },
  },
  {
    id: 'martin-luther-king-jr',
    title: 'Martin Luther King Jr.',
    category: 'Biography',
    imageUrl: mlkImage?.imageUrl || '',
    imageHint: mlkImage?.imageHint || 'Martin Luther King Jr',
    content: mlkContent,
    sentences: mlkSentences,
    keywords: [
      { word: 'prominent', definition: 'Important; famous.', synonyms: ['leading', 'eminent', 'distinguished'], color: 'blue' },
      { word: 'nonviolence', definition: 'The use of peaceful means, not force, to bring about political or social change.', synonyms: ['pacifism', 'peaceful resistance'], color: 'green' },
      { word: 'civil disobedience', definition: 'The refusal to comply with certain laws or to pay taxes and fines, as a peaceful form of political protest.', synonyms: ['passive resistance', 'protest'], color: 'purple' },
      { word: 'segregation', definition: 'The enforced separation of different racial groups in a country, community, or institution.', synonyms: ['separation', 'apartheid', 'discrimination'], color: 'blue' },
      { word: 'instrumental', definition: 'Serving as a means of pursuing an aim.', synonyms: ['influential', 'involved', 'active'], color: 'green' },
      { word: 'legacy', definition: 'Something left or handed down by a predecessor.', synonyms: ['inheritance', 'heritage', 'bequest'], color: 'purple' },
    ],
    quests: {
      multipleChoice: [
        { id: 'mc1', question: "What method did Martin Luther King Jr. advocate for?", options: ["Violence", "Nonviolence and civil disobedience", "Writing letters only", "Running for office"], correctAnswer: "Nonviolence and civil disobedience" },
        { id: 'mc2', question: "What prestigious award did MLK Jr. receive in 1964?", options: ["Pulitzer Prize", "Grammy Award", "Nobel Peace Prize", "Presidential Medal of Freedom"], correctAnswer: "Nobel Peace Prize" },
      ],
      sequencing: [
        { id: 'seq1', event: 'King becomes a leader in the civil rights movement.' },
        { id: 'seq2', event: 'He delivers his "I Have a Dream" speech.' },
        { id: 'seq3', event: 'He is awarded the Nobel Peace Prize.' },
        { id: 'seq4', event: 'His work helps lead to the Civil Rights and Voting Rights Acts.' },
      ],
      matching: [
        { id: 'match1', item1: 'I Have a Dream', item2: 'King\'s most famous speech.' },
        { id: 'match2', item1: 'Nonviolence', item2: 'The core principle of his activism.' },
        { id: 'match3', item1: 'Civil Rights Act of 1964', item2: 'A landmark law his activism helped pass.' },
      ],
      evidence: [
        { id: 'ev1', question: "Find the sentence that mentions who inspired King's methods.", correctSentenceIndex: 1 },
        { id: 'ev2', question: "Find the sentence that states the main theme of his famous speech.", correctSentenceIndex: 3 },
      ]
    },
  },
  {
    id: 'solar-system',
    title: 'Our Solar System',
    category: 'Science',
    imageUrl: solarSystemImage?.imageUrl || '',
    imageHint: solarSystemImage?.imageHint || 'solar system planets',
    content: solarSystemContent,
    sentences: solarSystemSentences,
    keywords: [
      { word: 'wondrous', definition: 'Inspiring a feeling of wonder or delight; marvelous.', synonyms: ['amazing', 'wonderful', 'magnificent'], color: 'blue' },
      { word: 'asteroids', definition: 'A small rocky body orbiting the sun.', synonyms: ['planetoid', 'meteoroid'], color: 'green' },
      { word: 'immense', definition: 'Extremely large or great, especially in scale or degree.', synonyms: ['huge', 'vast', 'enormous'], color: 'purple' },
      { word: 'abundant', definition: 'Existing or available in large quantities; plentiful.', synonyms: ['plentiful', 'ample', 'copious'], color: 'blue' },
      { word: 'dynamic', definition: 'Characterized by constant change, activity, or progress.', synonyms: ['energetic', 'active', 'changing'], color: 'green' },
    ],
    quests: {
        multipleChoice: [
            { id: 'mc1', question: "Which of these is an outer, gas giant planet?", options: ["Mars", "Earth", "Jupiter", "Venus"], correctAnswer: "Jupiter" },
            { id: 'mc2', question: "What holds the planets in orbit around the Sun?", options: ["Magnetic fields", "Their speed", "The Sun's gravity", "The Kuiper Belt"], correctAnswer: "The Sun's gravity" },
        ],
        sequencing: [
            { id: 'seq1', event: 'Mercury' },
            { id: 'seq2', event: 'Venus' },
            { id: 'seq3', event: 'Earth' },
            { id: 'seq4', event: 'Mars' },
            { id: 'seq5', event: 'Jupiter' },
        ],
        matching: [
            { id: 'match1', item1: 'Inner Planets', item2: 'Rocky and small (Mercury, Venus, Earth, Mars).' },
            { id: 'match2', item1: 'Outer Planets', item2: 'Gas giants (Jupiter, Saturn, Uranus, Neptune).' },
            { id: 'match3', item1: 'Kuiper Belt', item2: 'Icy region beyond Neptune containing dwarf planets.' },
        ],
        evidence: [
            { id: 'ev1', question: "Find the sentence that lists the four inner planets.", correctSentenceIndex: 2 },
            { id: 'ev2', question: "Find the sentence that explains why Earth is unique.", correctSentenceIndex: 5 },
        ]
    },
  },
  {
    id: 'cleopatra',
    title: 'Cleopatra: The Last Pharaoh',
    category: 'Biography',
    imageUrl: cleopatraImage?.imageUrl || '',
    imageHint: cleopatraImage?.imageHint || 'ancient Egypt queen',
    content: cleopatraContent,
    sentences: cleopatraSentences,
    keywords: [
      { word: 'formidable', definition: 'Inspiring fear or respect through being impressively large, powerful, intense, or capable.', synonyms: ['intimidating', 'daunting', 'impressive'], color: 'blue' },
      { word: 'alliances', definition: 'A union or association formed for mutual benefit, especially between countries or organizations.', synonyms: ['pacts', 'treaties', 'coalitions'], color: 'green' },
      { word: 'solidified', definition: 'Made or became hard or solid; made stronger or more certain.', synonyms: ['strengthened', 'secured', 'firmed up'], color: 'purple' },
      { word: 'culminated', definition: 'Reached a climax or point of highest development.', synonyms: ['climaxed', 'peaked', 'concluded'], color: 'blue' },
      { word: 'dynasty', definition: 'A line of hereditary rulers of a country.', synonyms: ['empire', 'regime', 'house'], color: 'green' },
    ],
    quests: {
        multipleChoice: [
            { id: 'mc1', question: "Cleopatra was the last ruler of which dynasty?", options: ["Roman", "Ming", "Ptolemaic", "Tudor"], correctAnswer: "Ptolemaic" },
            { id: 'mc2', question: "Which Roman leader did Cleopatra NOT form an alliance with?", options: ["Julius Caesar", "Mark Antony", "Octavian"], correctAnswer: "Octavian" },
        ],
        sequencing: [
            { id: 'seq1', event: 'Cleopatra becomes queen of Egypt.' },
            { id: 'seq2', event: 'She forms an alliance with Julius Caesar.' },
            { id: 'seq3', event: 'She aligns with Mark Antony after Caesar\'s death.' },
            { id: 'seq4', event: 'Her forces are defeated at the Battle of Actium.' },
        ],
        matching: [
            { id: 'match1', item1: 'Julius Caesar', item2: 'Cleopatra\'s first powerful Roman ally.' },
            { id: 'match2', item1: 'Mark Antony', item2: 'Cleopatra\'s second Roman ally and partner.' },
            { id: 'match3', item1: 'Battle of Actium', item2: 'The decisive naval battle she lost.' },
        ],
        evidence: [
            { id: 'ev1', question: "Find the sentence that states what was unique about her language skills.", correctSentenceIndex: 1 },
            { id: 'ev2', question: "Find the sentence that explains what happened after the Battle of Actium.", correctSentenceIndex: 7 },
        ]
    },
  },
  {
    id: 'how-the-internet-works',
    title: 'How the Internet Works',
    category: 'Technology',
    imageUrl: internetImage?.imageUrl || '',
    imageHint: internetImage?.imageHint || 'computer network',
    content: internetContent,
    sentences: internetSentences,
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
            { id: 'ev1', question: "Find the sentence that explains ARPANET's original purpose.", correctSentenceIndex: 1 },
            { id: 'ev2', question: "Find the sentence that describes what the World Wide Web enabled users to do.", correctSentenceIndex: 4 },
        ]
    },
  },
  {
    id: 'the-lion-and-the-mouse',
    title: 'The Lion and the Mouse',
    category: 'Fable',
    imageUrl: lionMouseImage?.imageUrl || '',
    imageHint: lionMouseImage?.imageHint || 'lion mouse',
    content: lionMouseContent,
    sentences: lionMouseSentences,
    keywords: [
      { word: 'mighty', definition: 'Possessing great and impressive power or strength, especially on account of size.', synonyms: ['powerful', 'strong', 'muscular'], color: 'blue' },
      { word: 'scampered', definition: 'Ran with quick light steps, especially through fear or excitement.', synonyms: ['scurried', 'darted', 'dashed'], color: 'green' },
      { word: 'gnaw', definition: 'Bite at or nibble something persistently.', synonyms: ['chew', 'bite', 'nibble'], color: 'purple' },
      { word: 'vain', definition: 'Producing no result; useless.', synonyms: ['futile', 'pointless', 'worthless'], color: 'blue' },
    ],
    quests: {
        multipleChoice: [
            { id: 'mc1', question: "Why did the Lion originally let the Mouse go?", options: ["He was scared of the mouse", "He was amused and didn't think the mouse mattered", "The mouse bit him", "The hunters arrived"], correctAnswer: "He was amused and didn't think the mouse mattered" },
            { id: 'mc2', question: "How did the Mouse help the Lion?", options: ["He roared for help", "He fought the hunters", "He gnawed through the ropes of the net", "He brought the lion food"], correctAnswer: "He gnawed through the ropes of the net" },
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
            { id: 'ev2', question: "Find the sentence that contains the moral of the story.", correctSentenceIndex: 8 },
        ]
    },
  },
  {
    id: 'albert-einstein',
    title: 'Albert Einstein: A Brief Bio',
    category: 'Biography',
    imageUrl: einsteinImage?.imageUrl || '',
    imageHint: einsteinImage?.imageHint || 'Albert Einstein',
    content: einsteinContent,
    sentences: einsteinContent,
    keywords: [
      { word: 'relativity', definition: 'The absence of standards of absolute and universal application.', synonyms: ['interconnection', 'relationship'], color: 'blue' },
      { word: 'fundamentally', definition: 'In a central or primary way.', synonyms: ['basically', 'essentially', 'primarily'], color: 'green' },
      { word: 'groundbreaking', definition: 'Innovative; pioneering.', synonyms: ['revolutionary', 'pioneering', 'innovative'], color: 'purple' },
      { word: 'revolutionize', definition: 'Change (something) radically or fundamentally.', synonyms: ['transform', 'reform', 'overhaul'], color: 'blue' },
      { word: 'profound', definition: 'Very great or intense.', synonyms: ['deep', 'intense', 'keen'], color: 'green' },
    ],
    quests: {
      multipleChoice: [
        { id: 'mc1', question: "What is Einstein's most famous equation?", options: ["F=ma", "a²+b²=c²", "E=mc²", "H₂O"], correctAnswer: "E=mc²" },
        { id: 'mc2', question: "For which discovery did Einstein win the Nobel Prize?", options: ["Theory of Relativity", "The Photoelectric Effect", "Black Holes", "E=mc²"], correctAnswer: "The Photoelectric Effect" },
      ],
      sequencing: [
        { id: 'seq1', event: 'Einstein is born in Germany.' },
        { id: 'seq2', event: 'He has a "miracle year" in 1905, publishing four major papers.' },
        { id: 'seq3', event: 'He wins the Nobel Prize in Physics in 1921.' },
        { id: 'seq4', event: 'His work lays the foundation for modern physics.' },
      ],
      matching: [
        { id: 'match1', item1: 'E=mc²', item2: 'Equation showing the relationship between energy and mass.' },
        { id: 'match2', item1: 'Theory of Relativity', item2: 'Changed understanding of space, time, and gravity.' },
        { id: 'match3', item1: 'Photoelectric Effect', item2: 'The work that won him the Nobel Prize.' },
      ],
      evidence: [
        { id: 'ev1', question: "Find the sentence that mentions his most famous equation.", correctSentenceIndex: 1 },
        { id: 'ev2', question: "Find the sentence that names his 'miracle year'.", correctSentenceIndex: 2 },
      ]
    },
  },
  {
    id: 'the-human-heart',
    title: 'The Human Heart',
    category: 'Science',
    imageUrl: humanHeartImage?.imageUrl || '',
    imageHint: humanHeartImage?.imageHint || 'anatomical heart',
    content: humanHeartContent,
    sentences: humanHeartSentences,
    keywords: [
      { word: 'tirelessly', definition: 'With great effort or energy.', synonyms: ['indefatigably', 'relentlessly', 'unceasingly'], color: 'blue' },
      { word: 'chambers', definition: 'A large room used for formal or public events; an enclosed space or cavity.', synonyms: ['cavities', 'compartments', 'hollows'], color: 'green' },
      { word: 'deoxygenated', definition: 'Having had oxygen removed.', synonyms: ['oxygen-poor'], color: 'purple' },
      { word: 'circuit', definition: 'A complete and closed path around which a circulating electric current can flow.', synonyms: ['loop', 'lap', 'cycle'], color: 'blue' },
      { word: 'efficient', definition: 'Achieving maximum productivity with minimum wasted effort or expense.', synonyms: ['effective', 'productive', 'organized'], color: 'green' },
    ],
    quests: {
      multipleChoice: [
        { id: 'mc1', question: "How many chambers does the human heart have?", options: ["One", "Two", "Four", "Six"], correctAnswer: "Four" },
        { id: 'mc2', question: "What does the right side of the heart do?", options: ["Pumps oxygen-rich blood to the body", "Pumps deoxygenated blood to the lungs", "Receives blood from the lungs", "Creates new blood cells"], correctAnswer: "Pumps deoxygenated blood to the lungs" },
      ],
      sequencing: [
        { id: 'seq1', event: 'The right side of the heart receives deoxygenated blood from the body.' },
        { id: 'seq2', event: 'It pumps this blood to the lungs to get oxygen.' },
        { id: 'seq3', event: 'The left side of the heart receives oxygen-rich blood from the lungs.' },
        { id: 'seq4', event: 'It pumps this blood out to the rest of the body.' },
      ],
      matching: [
        { id: 'match1', item1: 'Atria', item2: 'The two upper chambers of the heart.' },
        { id: 'match2', item1: 'Ventricles', item2: 'The two lower, more powerful chambers.' },
        { id: 'match3', item1: 'Valves', item2: 'Ensure blood flows in only one direction.' },
      ],
      evidence: [
        { id: 'ev1', question: "Find the sentence that names the four chambers.", correctSentenceIndex: 2 },
        { id: 'ev2', question: "Find the sentence that explains what heart valves do.", correctSentenceIndex: 6 },
      ]
    },
  },
  {
    id: 'amelia-earhart',
    title: 'Amelia Earhart: Queen of the Air',
    category: 'Biography',
    imageUrl: ameliaEarhartImage?.imageUrl || '',
    imageHint: ameliaEarhartImage?.imageHint || 'vintage airplane',
    content: ameliaEarhartContent,
    sentences: ameliaEarhartSentences,
    keywords: [
      { word: 'aviator', definition: 'A pilot.', synonyms: ['pilot', 'flyer', 'airman'], color: 'blue' },
      { word: 'advocate', definition: 'A person who publicly supports or recommends a particular cause or policy.', synonyms: ['champion', 'supporter', 'proponent'], color: 'green' },
      { word: 'circumnavigate', definition: 'Sail or travel all the way around (something, especially the world).', synonyms: ['go around', 'circle', 'orbit'], color: 'purple' },
      { word: 'extensive', definition: 'Covering or affecting a large area.', synonyms: ['large-scale', 'widespread', 'comprehensive'], color: 'blue' },
      { word: 'legacy', definition: 'Something left or handed down by a predecessor.', synonyms: ['inheritance', 'heritage', 'bequest'], color: 'green' },
      { word: 'trailblazer', definition: 'A person who makes a new track through wild country; a pioneer.', synonyms: ['pioneer', 'innovator', 'groundbreaker'], color: 'purple' },
    ],
    quests: {
      multipleChoice: [
        { id: 'mc1', question: "What was Amelia Earhart's most famous achievement in 1932?", options: ["Flying around the world", "First woman to fly solo across the Atlantic", "Inventing a new type of plane", "Becoming a senator"], correctAnswer: "First woman to fly solo across the Atlantic" },
        { id: 'mc2', question: "What happened during her attempt to circumnavigate the globe?", options: ["She successfully completed the trip", "She ran out of fuel over Europe", "Her plane disappeared over the Pacific Ocean", "She decided to stop in Australia"], correctAnswer: "Her plane disappeared over the Pacific Ocean" },
      ],
      sequencing: [
        { id: 'seq1', event: 'Amelia becomes the first woman to fly solo across the Atlantic.' },
        { id: 'seq2', event: 'She becomes an international hero and advocate for women.' },
        { id: 'seq3', event: 'She attempts to fly around the world in 1937.' },
        { id: 'seq4', event: 'Her plane disappears over the Pacific Ocean.' },
      ],
      matching: [
        { id: 'match1', item1: '1932', item2: 'Year she flew solo across the Atlantic.' },
        { id: 'match2', item1: 'Fred Noonan', item2: 'Her navigator on the final flight.' },
        { id: 'match3', item1: 'Howland Island', item2: 'Her intended destination when she disappeared.' },
      ],
      evidence: [
        { id: 'ev1', question: "Find the sentence that describes her famous 1932 flight.", correctSentenceIndex: 1 },
        { id: 'ev2', question: "Find the sentence that names her navigator.", correctSentenceIndex: 3 },
      ]
    },
  },
  {
    id: 'printing-press',
    title: 'The Printing Press Revolution',
    category: 'History',
    imageUrl: printingPressImage?.imageUrl || '',
    imageHint: printingPressImage?.imageHint || 'printing press',
    content: printingPressContent,
    sentences: printingPressSentences,
    keywords: [
      { word: 'clergy', definition: 'The body of all people ordained for religious duties, especially in the Christian Church.', synonyms: ['churchmen', 'ministers', 'priests'], color: 'blue' },
      { word: 'movable type', definition: 'The system and technology of printing and typography that uses movable components to reproduce the elements of a document.', synonyms: ['type', 'font'], color: 'green' },
      { word: 'innovation', definition: 'A new method, idea, product, etc.', synonyms: ['newness', 'modernization', 'novelty'], color: 'purple' },
      { word: 'literacy', definition: 'The ability to read and write.', synonyms: ['reading ability', 'writing ability', 'education'], color: 'blue' },
      { word: 'democratized', definition: 'Made (something) accessible to everyone.', synonyms: ['universalized', 'popularized', 'equalized'], color: 'green' },
    ],
    quests: {
      multipleChoice: [
        { id: 'mc1', question: "Who invented the printing press with movable type?", options: ["Leonardo da Vinci", "Galileo Galilei", "Johannes Gutenberg", "Martin Luther"], correctAnswer: "Johannes Gutenberg" },
        { id: 'mc2', question: "What was the main impact of the printing press?", options: ["It made books more expensive", "It decreased literacy", "It allowed ideas to spread rapidly and democratized knowledge", "It was only used by the church"], correctAnswer: "It allowed ideas to spread rapidly and democratized knowledge" },
      ],
      sequencing: [
        { id: 'seq1', event: 'Books are slowly and expensively copied by hand.' },
        { id: 'seq2', event: 'Johannes Gutenberg invents the movable-type printing press around 1440.' },
        { id: 'seq3', event: 'Books become cheaper and are mass-produced.' },
        { id: 'seq4', event: 'Literacy increases and new ideas spread, fueling the Renaissance.' },
      ],
      matching: [
        { id: 'match1', item1: 'Johannes Gutenberg', item2: 'Inventor of the movable-type printing press.' },
        { id: 'match2', item1: 'Movable Type', item2: 'The key innovation that allowed for mass printing.' },
        { id: 'match3', item1: 'Literacy', item2: 'The ability to read, which increased dramatically.' },
      ],
      evidence: [
        { id: 'ev1', question: "Find the sentence that explains how books were made before the printing press.", correctSentenceIndex: 1 },
        { id: 'ev2', question: "Find the sentence that lists major historical movements fueled by the press.", correctSentenceIndex: 4 },
      ]
    },
  },
  {
    id: 'the-boy-who-cried-wolf',
    title: 'The Boy Who Cried Wolf',
    category: 'Fable',
    imageUrl: boyCriedWolfImage?.imageUrl || '',
    imageHint: boyCriedWolfImage?.imageHint || 'shepherd boy',
    content: boyCriedWolfContent,
    sentences: boyCriedWolfSentences,
    keywords: [
      { word: 'tended', definition: 'Regularly or frequently behave in a particular way or have a certain characteristic.', synonyms: ['cared for', 'looked after', 'ministered to'], color: 'blue' },
      { word: 'flock', definition: 'A number of birds of one kind feeding, resting, or traveling together.', synonyms: ['group', 'herd', 'drove'], color: 'green' },
      { word: 'moral', definition: 'A lesson, especially one concerning what is right or prudent, that can be derived from a story, a piece of information, or an experience.', synonyms: ['lesson', 'message', 'teaching'], color: 'purple' },
    ],
    quests: {
      multipleChoice: [
        { id: 'mc1', question: "Why did the boy first shout 'Wolf!'?", options: ["He was scared", "He was lonely and wanted attention", "He saw a wolf", "The villagers told him to"], correctAnswer: "He was lonely and wanted attention" },
        { id: 'mc2', question: "Why didn't the villagers come when the real wolf appeared?", options: ["They were asleep", "They didn't hear him", "They thought he was lying again", "They were afraid of the wolf"], correctAnswer: "They thought he was lying again" },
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
      ]
    },
  },
  {
    id: 'jane-goodall',
    title: 'Jane Goodall and the Chimpanzees',
    category: 'Biography',
    imageUrl: janeGoodallImage?.imageUrl || '',
    imageHint: janeGoodallImage?.imageHint || 'chimpanzee africa',
    content: janeGoodallContent,
    sentences: janeGoodallSentences,
    keywords: [
      { word: 'primatologist', definition: 'A person who studies primates.', synonyms: ['zoologist', 'biologist'], color: 'blue' },
      { word: 'anthropologist', definition: 'A person who studies human societies and cultures and their development.', synonyms: ['sociologist', 'archaeologist'], color: 'green' },
      { word: 'immersed', definition: 'Involved deeply in a particular activity or interest.', synonyms: ['absorbed', 'engrossed', 'occupied'], color: 'purple' },
      { word: 'paleoanthropologist', definition: 'A person who studies the origins and predecessors of the present human species, using fossils and other remains.', synonyms: ['archaeologist', 'historian'], color: 'blue' },
      { word: 'advocating', definition: 'Publicly recommending or supporting.', synonyms: ['supporting', 'promoting', 'championing'], color: 'green' },
    ],
    quests: {
      multipleChoice: [
        { id: 'mc1', question: "Where did Jane Goodall conduct her famous chimpanzee research?", options: ["The Amazon Rainforest", "Gombe Stream National Park, Tanzania", "The forests of India", "Madagascar"], correctAnswer: "Gombe Stream National Park, Tanzania" },
        { id: 'mc2', question: "What groundbreaking behavior did she first observe in chimpanzees?", options: ["Using language", "Farming", "Making and using tools", "Building houses"], correctAnswer: "Making and using tools" },
      ],
      sequencing: [
        { id: 'seq1', event: 'Jane Goodall begins her research in Gombe in 1960.' },
        { id: 'seq2', event: 'She gains the trust of the wild chimpanzees.' },
        { id: 'seq3', event: 'She observes chimpanzees making and using tools.' },
        { id: 'seq4', event: 'She becomes a global advocate for conservation.' },
      ],
      matching: [
        { id: 'match1', item1: 'Gombe', item2: 'The national park where she conducted her research.' },
        { id: 'match2', item1: 'Tool Use', item2: 'A key discovery that challenged beliefs about human uniqueness.' },
        { id: 'match3', item1: 'Roots & Shoots', item2: 'Her program to empower young people to help the environment.' },
      ],
      evidence: [
        { id: 'ev1', question: "Find the sentence that states who sponsored her initial research.", correctSentenceIndex: 1 },
        { id: 'ev2', question: "Find the sentence that lists some of her key observations about chimp society.", correctSentenceIndex: 4 },
      ]
    },
  },
  {
    id: 'what-is-dna',
    title: 'What is DNA?',
    category: 'Science',
    imageUrl: dnaImage?.imageUrl || '',
    imageHint: dnaImage?.imageHint || 'dna helix',
    content: dnaContent,
    sentences: dnaSentences,
    keywords: [
      { word: 'reproduction', definition: 'The production of offspring by a sexual or asexual process.', synonyms: ['procreation', 'breeding', 'propagation'], color: 'blue' },
      { word: 'double helix', definition: 'A pair of parallel helices intertwined about a common axis, especially that in the structure of the DNA molecule.', synonyms: ['spiral', 'coil', 'twist'], color: 'green' },
      { word: 'replicate', definition: 'Make an exact copy of; reproduce.', synonyms: ['copy', 'duplicate', 'reproduce'], color: 'purple' },
      { word: 'monumental', definition: 'Great in importance, extent, or size.', synonyms: ['huge', 'massive', 'significant'], color: 'blue' },
      { word: 'biotechnology', definition: 'The exploitation of biological processes for industrial and other purposes, especially the genetic manipulation of microorganisms for the production of antibiotics, hormones, etc.', synonyms: ['bioengineering', 'genetics'], color: 'green' },
    ],
    quests: {
      multipleChoice: [
        { id: 'mc1', question: "What is the shape of a DNA molecule called?", options: ["A single line", "A circle", "A double helix", "A pyramid"], correctAnswer: "A double helix" },
        { id: 'mc2', question: "Which base does Adenine (A) always pair with?", options: ["Guanine (G)", "Cytosine (C)", "Thymine (T)", "Adenine (A)"], correctAnswer: "Thymine (T)" },
      ],
      sequencing: [
        { id: 'seq1', event: 'DNA exists as a double helix in the cell.' },
        { id: 'seq2', event: 'The sequence of four bases (A, T, C, G) holds genetic instructions.' },
        { id: 'seq3', event: 'The structure allows DNA to replicate itself accurately.' },
        { id: 'seq4', event: 'Genetic information is passed to the next generation.' },
      ],
      matching: [
        { id: 'match1', item1: 'Double Helix', item2: 'The "twisted ladder" shape of DNA.' },
        { id: 'match2', item1: 'A, T, C, G', item2: 'The four chemical bases that make up the "rungs".' },
        { id: 'match3', item1: 'Watson and Crick', item2: 'Scientists credited with discovering the DNA structure.' },
      ],
      evidence: [
        { id: 'ev1', question: "Find the sentence that uses an analogy to describe DNA's shape.", correctSentenceIndex: 1 },
        { id: 'ev2', question: "Find the sentence that names the four scientists involved in the discovery.", correctSentenceIndex: 6 },
      ]
    },
  },
  {
    id: 'galileo-galilei',
    title: 'Galileo Galilei and the Telescope',
    category: 'Biography',
    imageUrl: galileoImage?.imageUrl || '',
    imageHint: galileoImage?.imageHint || 'telescope stars',
    content: galileoContent,
    sentences: galileoSentences,
    keywords: [
      { word: 'fundamental', definition: 'Forming a necessary base or core; of central importance.', synonyms: ['basic', 'essential', 'primary'], color: 'blue' },
      { word: 'observational', definition: 'Relating to the action or process of observing something or someone carefully or in order to gain information.', synonyms: ['empirical', 'observed', 'factual'], color: 'green' },
      { word: 'geocentric', definition: 'Having or representing the earth as the center, as in former astronomical systems.', synonyms: ['earth-centered'], color: 'purple' },
      { word: 'heliocentric', definition: 'Having or representing the sun as the center, as in the accepted astronomical model of the solar system.', synonyms: ['sun-centered'], color: 'blue' },
      { word: 'Inquisition', definition: 'A period of prolonged and intensive questioning or investigation.', synonyms: ['interrogation', 'examination', 'tribunal'], color: 'green' },
    ],
    quests: {
      multipleChoice: [
        { id: 'mc1', question: "What model of the universe did Galileo's observations support?", options: ["Geocentric (Earth-centered)", "Heliocentric (Sun-centered)", "Lunacentric (Moon-centered)", "Acentric (No center)"], correctAnswer: "Heliocentric (Sun-centered)" },
        { id: 'mc2', question: "Which of these was NOT one of Galileo's discoveries?", options: ["Moons of Jupiter", "Phases of Venus", "Craters on the Moon", "Rings of Saturn"], correctAnswer: "Rings of Saturn" },
      ],
      sequencing: [
        { id: 'seq1', event: 'Galileo improves the telescope and points it to the sky.' },
        { id: 'seq2', event: 'He discovers Jupiter\'s moons and Venus\'s phases.' },
        { id: 'seq3', event: 'His findings support the Sun-centered model.' },
        { id: 'seq4', event: 'He is tried by the Inquisition and placed under house arrest.' },
      ],
      matching: [
        { id: 'match1', item1: 'Heliocentric Model', item2: 'The Sun-centered model of the solar system.' },
        { id: 'match2', item1: 'Geocentric Model', item2: 'The Earth-centered model of the universe.' },
        { id: 'match3', item1: 'Inquisition', item2: 'The Church body that tried Galileo for heresy.' },
      ],
      evidence: [
        { id: 'ev1', question: "Find the sentence that calls him the 'father of observational astronomy'.", correctSentenceIndex: 1 },
        { id: 'ev2', question: "Find the sentence that explains the consequence of his conflict with the Church.", correctSentenceIndex: 6 },
      ]
    },
  },
  {
    id: 'ancient-egypt',
    title: 'The World of Ancient Egypt',
    category: 'History',
    imageUrl: ancientEgyptImage?.imageUrl || '',
    imageHint: ancientEgyptImage?.imageHint || 'egyptian pyramids',
    content: ancientEgyptContent,
    sentences: ancientEgyptSentences,
    keywords: [
      { word: 'flourishing', definition: 'Developing rapidly and successfully.', synonyms: ['thriving', 'prospering', 'booming'], color: 'blue' },
      { word: 'monumental', definition: 'Great in importance, extent, or size.', synonyms: ['huge', 'massive', 'significant'], color: 'green' },
      { word: 'hierarchical', definition: 'Arranged in order of rank.', synonyms: ['ranked', 'graded', 'stratified'], color: 'purple' },
      { word: 'polytheistic', definition: 'Relating to or characterized by belief in or worship of more than one god.', synonyms: ['pagan'], color: 'blue' },
      { word: 'mummification', definition: 'The preservation of a body by embalming and drying.', synonyms: ['embalming', 'preservation'], color: 'green' },
      { word: 'sophistication', definition: 'The quality of being sophisticated (having, revealing, or proceeding from a great deal of worldly experience and knowledge of fashion and culture).', synonyms: ['elegance', 'refinement', 'worldliness'], color: 'purple' },
    ],
    quests: {
      multipleChoice: [
        { id: 'mc1', question: "What was the primary purpose of the Great Pyramids?", options: ["Palaces for pharaohs", "Temples for worship", "Tombs for pharaohs", "Grain storage"], correctAnswer: "Tombs for pharaohs" },
        { id: 'mc2', question: "What was the Egyptian form of writing called?", options: ["Cuneiform", "Alphabet", "Sanskrit", "Hieroglyphics"], correctAnswer: "Hieroglyphics" },
      ],
      sequencing: [
        { id: 'seq1', event: 'Civilization flourishes along the Nile River.' },
        { id: 'seq2', event: 'Pharaohs rule and build great pyramids as their tombs.' },
        { id: 'seq3', event: 'Egyptians develop hieroglyphics and a 365-day calendar.' },
        { id: 'seq4', event: 'The practice of mummification is used to preserve bodies for the afterlife.' },
      ],
      matching: [
        { id: 'match1', item1: 'Pharaoh', item2: 'The powerful rulers of ancient Egypt.' },
        { id: 'match2', item1: 'Hieroglyphics', item2: 'The ancient Egyptian writing system.' },
        { id: 'match3', item1: 'Mummification', item2: 'The process of preserving a body for the afterlife.' },
      ],
      evidence: [
        { id: 'ev1', question: "Find the sentence that names the famous monuments at Giza.", correctSentenceIndex: 1 },
        { id: 'ev2', question: "Find the sentence that explains why Egyptians practiced mummification.", correctSentenceIndex: 5 },
      ]
    },
  },
];
