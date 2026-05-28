export interface Character {
  id: string
  name: string
  series: string
  type: 'Series' | 'Film' | 'Anime' | 'Manga'
  year: string
  rating: string
  genre: string
  color: string
  accentColor: string
  quote: string
  shortDesc: string
  youtubeId: string
  thumbnail: string
  qualities: { title: string; description: string }[]
  wishMessage: string
<<<<<<< HEAD
  whatTheyShare: string
=======
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
  tags: string[]
}

export const characters: Character[] = [
  {
    id: 'arya-stark',
    name: 'Arya Stark',
    series: 'Game of Thrones',
    type: 'Series',
    year: '2011',
    rating: 'TV-MA',
    genre: 'Fantasy · Drama · Epic',
    color: '#0d1b2a',
    accentColor: '#4fc3f7',
    quote: 'Not today.',
    shortDesc: 'The girl with no name who became everyone\'s fear.',
    youtubeId: 'rlR4PJn8b8I',
<<<<<<< HEAD
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
=======
    thumbnail: 'arya',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    qualities: [
      { title: 'Unbreakable Will', description: 'She was stripped of everything — name, family, home — and she still stood. Like you, Lakshmi, who entered wrong rooms and came out knowing exactly which door was yours.' },
      { title: 'Disciplined Intelligence', description: 'Arya trained not just in combat but in patience, observation, and silence. The kind of sharp mind that doesn\'t announce itself — it simply delivers.' },
      { title: 'The Art of Reinvention', description: 'She wore a hundred faces and never lost her own. In every role she played, the fire inside remained untouched.' },
      { title: 'Courage Without Applause', description: 'She fought battles in the dark, unknown and uncelebrated — until the moment the world could no longer deny what she had become.' },
    ],
<<<<<<< HEAD
    wishMessage: 'May your enemies step on LEGOs forever. Happy Birthday from Winterfell!',
    whatTheyShare: 'You have the stealth of a ninja and the snack skills of a raccoon at 2am.',
=======
    wishMessage: 'You, Lakshmi, are Arya Stark — not because you faced death, but because you faced doubt, and chose yourself anyway. The needle was always yours to wield.',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    tags: ['Bold', 'Survivor', 'Fearless', 'Strategic'],
  },
  {
    id: 'daenerys',
    name: 'Daenerys Targaryen',
    series: 'Game of Thrones',
    type: 'Series',
    year: '2011',
    rating: 'TV-MA',
    genre: 'Fantasy · Drama · Power',
    color: '#1a0a2e',
    accentColor: '#e040fb',
    quote: 'I am not your little princess. I am Daenerys Stormborn.',
    shortDesc: 'She had nothing. She built an empire.',
    youtubeId: 'KqPNbFHLGAQ',
<<<<<<< HEAD
    thumbnail: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80',
=======
    thumbnail: 'daenerys',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    qualities: [
      { title: 'Born From Fire', description: 'She was sold, silenced, underestimated. Every chain they put on her became fuel. Lakshmi, you too turned every obstacle into an origin story.' },
      { title: 'The Weight of Leadership', description: 'She didn\'t just want power — she wanted liberation. For herself, and for those around her. A vision that goes beyond personal victory.' },
      { title: 'Transformative Vision', description: 'From Essos to Westeros, she dreamed bigger than her circumstances. The highest package isn\'t just a salary — it\'s the world recognizing your worth at last.' },
      { title: 'She Who Commands Dragons', description: 'The impossible listened to her. Because she believed first, when no one else did.' },
    ],
<<<<<<< HEAD
    wishMessage: 'May your coffee always be as strong as your dragons. Dracarys!',
    whatTheyShare: 'You drop truth bombs like dragons drop fire.',
=======
    wishMessage: 'You are the Mother of Dragons, Lakshmi — not because you breathe fire, but because you built your own kingdom from the ashes of someone else\'s underestimation.',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    tags: ['Visionary', 'Powerful', 'Transformative', 'Unstoppable'],
  },
  {
    id: 'black-widow',
    name: 'Natasha Romanoff',
    series: 'Black Widow · Marvel Universe',
    type: 'Film',
    year: '2021',
    rating: 'PG-13',
    genre: 'Action · Thriller · Spy',
    color: '#0a0a0a',
    accentColor: '#ef5350',
    quote: 'I used to have nothing. Then I got this job, this family.',
    shortDesc: 'Red in her ledger. Gold in her legacy.',
    youtubeId: 'Fp9pNPdNwjI',
<<<<<<< HEAD
    thumbnail: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80',
=======
    thumbnail: 'blackwidow',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    qualities: [
      { title: 'Mastery Through Discipline', description: 'She trained until the pain became silence. Until skill became instinct. Lakshmi, you know what it means to prepare when others are resting.' },
      { title: 'Intelligence as Superpower', description: 'No armor, no serum — just a mind so sharp it cut through every situation. Your intelligence, Lakshmi, is your greatest weapon.' },
      { title: 'Grace Under Pressure', description: 'In every impossible mission, she was the calmest person in the room. That caliber of cool — that\'s not luck. That\'s earned.' },
      { title: 'Owning Your Own Story', description: 'She chose, at every turn, to rewrite what others had written for her. Her past didn\'t own her. She owned it.' },
    ],
<<<<<<< HEAD
    wishMessage: 'May your eyeliner always be sharp and your memes even sharper.',
    whatTheyShare: 'You multitask like an octopus with WiFi.',
=======
    wishMessage: 'Lakshmi, you are Black Widow — the one who entered a world built for others and outperformed every expectation, without asking for permission.',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    tags: ['Intelligent', 'Composed', 'Masterful', 'Resilient'],
  },
  {
    id: 'seetha',
    name: 'Seetha',
    series: 'Anand (1973)',
    type: 'Film',
    year: '1973',
    rating: 'U',
    genre: 'Telugu Cinema · Drama · Classic',
    color: '#1b0000',
    accentColor: '#ff8a65',
    quote: 'Strength is not in the voice — it is in what you carry silently.',
    shortDesc: 'Telugu cinema\'s timeless portrait of dignified strength.',
    youtubeId: 'lSOmN6VGqo4',
<<<<<<< HEAD
    thumbnail: 'https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=600&q=80',
=======
    thumbnail: 'seetha',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    qualities: [
      { title: 'Quiet Dignity', description: 'Seetha never needed to announce her worth. She lived it. Lakshmi, your journey has the same quality — your presence speaks before your words do.' },
      { title: 'Emotional Intelligence', description: 'She understood people, situations, and the space between words. The kind of depth that turns simple conversations into lifelong memories.' },
      { title: 'Graceful Endurance', description: 'Not every strength is loud. Some strengths are the kind that hold everything together while the world is breaking apart.' },
      { title: 'Roots & Wings', description: 'She honored where she came from while building something the world hadn\'t seen yet. Heritage and ambition, balanced like poetry.' },
    ],
<<<<<<< HEAD
    wishMessage: 'May your filter coffee never spill and your WhatsApp groups stay silent.',
    whatTheyShare: 'You have the patience of a saint and the snack stash of a squirrel.',
=======
    wishMessage: 'Lakshmi, you carry Seetha\'s grace — the kind that doesn\'t ask for a stage. The kind that turns every ordinary moment into something worth remembering.',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    tags: ['Grace', 'Dignity', 'Depth', 'Endurance'],
  },
  {
    id: 'setsuko',
    name: 'Setsuko',
    series: 'Grave of the Fireflies',
    type: 'Anime',
    year: '1988',
    rating: 'NR',
    genre: 'Studio Ghibli · War · Emotion',
    color: '#0d1a0d',
    accentColor: '#a5d6a7',
    quote: 'Why do fireflies have to die so soon?',
    shortDesc: 'The child who taught the world the meaning of hope in darkness.',
    youtubeId: 'aP2idaZAFtI',
<<<<<<< HEAD
    thumbnail: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80',
=======
    thumbnail: 'setsuko',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    qualities: [
      { title: 'Hope as Defiance', description: 'In a world collapsing around her, she found joy in a firefly\'s glow. That capacity for hope — that is not innocence. That is extraordinary courage.' },
      { title: 'Pure Resilience', description: 'She carried a brightness that no circumstances could permanently extinguish. Lakshmi, your spirit has that same irreducible light.' },
      { title: 'Love as Strength', description: 'She showed that love, expressed without condition, is the greatest strength a person can possess.' },
      { title: 'The Light in Darkness', description: 'Setsuko reminds us that beauty exists even in struggle — and those who can see it are the ones who ultimately transform the world.' },
    ],
<<<<<<< HEAD
    wishMessage: 'May your snacks never run out and your anime always buffer fast.',
    whatTheyShare: 'You bring light to dark days, like a firefly with a power bank.',
=======
    wishMessage: 'Lakshmi, you are Setsuko\'s light — the warmth that makes everyone around you feel that, no matter what, things will be alright.',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    tags: ['Hope', 'Light', 'Pure', 'Radiant'],
  },
  {
    id: 'ramulamma',
    name: 'Ramulamma',
    series: 'Telugu Folk Heritage',
    type: 'Film',
    year: '1997',
    rating: 'U/A',
    genre: 'Telugu · Folk · Revolution',
    color: '#1a0a00',
    accentColor: '#ffcc02',
    quote: 'The earth does not bend — and neither do I.',
    shortDesc: 'The woman who stood when the world told her to kneel.',
    youtubeId: 'Fy5dSwJNLjM',
<<<<<<< HEAD
    thumbnail: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80',
=======
    thumbnail: 'ramulamma',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    qualities: [
      { title: 'Revolutionary Spirit', description: 'Ramulamma stood against systems, not just individuals. She understood that real change begins from within — and she began it herself.' },
      { title: 'Uncompromising Identity', description: 'She never traded who she was for what the world wanted her to be. Lakshmi, that same authenticity defines every version of your success.' },
      { title: 'The Voice of the Unheard', description: 'She spoke when silence was expected. She moved when stillness was demanded. And the world had no choice but to listen.' },
      { title: 'Earthy Power', description: 'Her strength came not from position or privilege, but from knowing exactly who she was and what she stood for.' },
    ],
<<<<<<< HEAD
    wishMessage: 'May your biryani always have extra raita and your haters get stuck in traffic.',
    whatTheyShare: 'You rebel like a crab escaping a bucket.',
=======
    wishMessage: 'Lakshmi, you have Ramulamma\'s fire — the kind that is born not from rage, but from righteous knowing. From refusing to be anything less than yourself.',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    tags: ['Revolutionary', 'Authentic', 'Fierce', 'Rooted'],
  },
  {
    id: 'mikasa',
    name: 'Mikasa Ackerman',
    series: 'Attack on Titan',
    type: 'Anime',
    year: '2013',
    rating: 'TV-MA',
    genre: 'Anime · Dark Fantasy · Action',
    color: '#0a0d1a',
    accentColor: '#ef9a9a',
    quote: 'This world is cruel. It is also very beautiful.',
    shortDesc: 'The soldier who turned grief into greatness.',
    youtubeId: 'MGRm4IzK1SQ',
<<<<<<< HEAD
    thumbnail: 'https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=600&q=80',
=======
    thumbnail: 'mikasa',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    qualities: [
      { title: 'Grief Into Greatness', description: 'She lost everything early — and turned every loss into precision, into purpose. Lakshmi, you too converted difficult chapters into your sharpest skills.' },
      { title: 'Protective Devotion', description: 'Mikasa\'s love was not passive — it was a force that moved mountains. The people she cared for never fought alone.' },
      { title: 'Silent Excellence', description: 'She was the best in her generation. Not because she declared it — because she demonstrated it, every single time.' },
      { title: 'Balance of Softness and Strength', description: 'She wept and she fought — often in the same breath. That complexity is not weakness. It is the fullness of being human, magnificently.' },
    ],
<<<<<<< HEAD
    wishMessage: 'May your 3D gear never jam and your snacks always respawn.',
    whatTheyShare: 'You protect your friends like a whale protects its pod.',
=======
    wishMessage: 'Lakshmi, you are Mikasa — the quiet storm. The one who shows up, performs at the highest level, and makes it look inevitable.',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    tags: ['Excellence', 'Devoted', 'Powerful', 'Balanced'],
  },
  {
    id: 'nausicaa',
    name: 'Nausicaä',
    series: 'Nausicaä of the Valley of the Wind',
    type: 'Anime',
    year: '1984',
    rating: 'PG',
    genre: 'Studio Ghibli · Sci-Fi · Wisdom',
    color: '#001a0d',
    accentColor: '#80cbc4',
    quote: 'Life is such a transient thing — yet it burns so brightly.',
    shortDesc: 'The princess who chose understanding over conquest.',
    youtubeId: 'G5B1mIfQuo4',
<<<<<<< HEAD
    thumbnail: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
=======
    thumbnail: 'nausicaa',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    qualities: [
      { title: 'Wisdom Beyond Years', description: 'Nausicaä understood what generals and kings could not: that true strength begins with empathy. Lakshmi, your ability to read rooms and people is your Nausicaä trait.' },
      { title: 'Curiosity as Courage', description: 'She flew into toxic forests where others ran. Curiosity, for her, was not recklessness — it was intelligence in motion.' },
      { title: 'Making Peace, Not War', description: 'She solved problems that armies couldn\'t. Because she asked questions others were afraid to ask.' },
      { title: 'Eco-Intelligence', description: 'She saw systems, connections, the bigger picture. A rare mind that processes the world at a level most people never reach.' },
    ],
<<<<<<< HEAD
    wishMessage: 'May your sky always be blue and your memes always viral.',
    whatTheyShare: 'You bring peace like a crab brings chaos to a beach party.',
=======
    wishMessage: 'Lakshmi, you carry Nausicaä\'s wisdom — the rare ability to see what others miss, to connect dots no one else even noticed existed.',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    tags: ['Wise', 'Empathetic', 'Curious', 'Visionary'],
  },
  {
    id: 'violet',
    name: 'Violet Evergarden',
    series: 'Violet Evergarden',
    type: 'Anime',
    year: '2018',
    rating: 'TV-14',
    genre: 'Anime · Drama · Letters',
    color: '#0a0a1f',
    accentColor: '#b39ddb',
    quote: 'I want to know what "I love you" means.',
    shortDesc: 'The warrior who learned to feel — and changed the world with words.',
    youtubeId: 'BLEKFEqf1AA',
<<<<<<< HEAD
    thumbnail: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80',
=======
    thumbnail: 'violet',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    qualities: [
      { title: 'Relentless Growth', description: 'She started as a weapon and became a poet. That journey — from function to feeling — is the most human story ever told in animation.' },
      { title: 'The Power of Words', description: 'She discovered that language, wielded with honesty, is the most powerful force in the universe. Lakshmi, your words have always carried that weight.' },
      { title: 'Earned Emotion', description: 'Every feeling she learned to express was earned through effort, not given freely. The depth of a person who has truly lived their learning.' },
      { title: 'Service Through Strength', description: 'She gave her gifts to others — not out of obligation, but because she understood that impact is the truest measure of a life.' },
    ],
<<<<<<< HEAD
    wishMessage: 'May your letters always deliver and your autocorrect never betray you.',
    whatTheyShare: 'You write texts longer than the ocean is deep.',
=======
    wishMessage: 'Lakshmi, you are Violet Evergarden — the one who took everything life handed her, translated it into something beautiful, and gave it back to the world.',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    tags: ['Growth', 'Articulate', 'Evolving', 'Profound'],
  },
  {
    id: 'erza',
    name: 'Erza Scarlet',
    series: 'Fairy Tail',
    type: 'Manga',
    year: '2009',
    rating: 'TV-14',
    genre: 'Manga · Action · Magic',
    color: '#1a0000',
    accentColor: '#ef5350',
    quote: 'Hurt me with the truth, never comfort me with a lie.',
    shortDesc: 'The knight who turned trauma into titanium.',
    youtubeId: 'vzVzIsPnrdo',
<<<<<<< HEAD
    thumbnail: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80',
=======
    thumbnail: 'erza',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    qualities: [
      { title: 'Triumph Over Trauma', description: 'Erza\'s origin was one of pain and captivity. Yet she transformed every wound into armor. Lakshmi, your resilience wears the same brilliant, battle-forged quality.' },
      { title: 'Uncompromising Standards', description: 'She held herself — and those around her — to the highest bar. Not out of perfectionism, but out of profound respect for potential.' },
      { title: 'Leading Through Love', description: 'The fiercest leaders are also the most loving. Erza knew that vulnerability and strength are not opposites — they are partners.' },
      { title: 'Hundred Armors, One Heart', description: 'She could become anything the moment required — but beneath every armor, she was always entirely, unapologetically herself.' },
    ],
<<<<<<< HEAD
    wishMessage: 'May your armor always be shiny and your pizza always cheesy.',
    whatTheyShare: 'You change moods faster than Erza changes armor.',
=======
    wishMessage: 'Lakshmi, you are Erza Scarlet — armored in experience, driven by heart, and more formidable than anyone who ever doubted you could have imagined.',
>>>>>>> cc91d04bab7b46d009428c0a177d319a227bc63c
    tags: ['Resilient', 'Fierce', 'Authentic', 'Leader'],
  },
]

export const profiles = [
  {
    id: 'lakshmi',
    name: 'Lakshmi',
    color: '#E50914',
    initials: 'L',
    emoji: '♛',
    theme: 'gold',
  },
  {
    id: 'peetha',
    name: 'Peetha',
    color: '#1565c0',
    initials: 'P',
    emoji: '★',
    theme: 'blue',
  },
  {
    id: 'gajini-sister',
    name: "Gajini's Sister",
    color: '#6a1b9a',
    initials: 'G',
    emoji: '✦',
    theme: 'purple',
  },
  {
    id: 'nolan',
    name: 'Photographer Nolan',
    color: '#2e7d32',
    initials: 'N',
    emoji: '◉',
    theme: 'green',
  },
]
