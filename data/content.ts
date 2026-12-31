/**
 * Everything you might want to edit lives in this file:
 * words, captions, notes, and the paths to every photo.
 *
 * Paths start from the /public folder, so
 * "/images/memories/us-two.jpg" is public/images/memories/us-two.jpg
 */

const memories = "/images/memories";
const backgrounds = "/images/backgrounds";

export type FlowerKind = "pinkRose" | "whiteFlower" | "blackRose" | "pressed" | "lily" | "orchid";

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Which part of the photo stays visible when it is cropped into its frame. */
  focus?: string;
  /** A short, silent clip. `src` is then used as its still frame. */
  video?: string;
};

export type Flower = {
  kind: FlowerKind;
  name: string;
  note: string;
  /** Optional: a real photo to show instead of the drawing. */
  photo?: Photo;
};

export type Hotspot = {
  id: string;
  label: string;
  message: string;
  /** Position on the photo, in percent from the left and top. */
  x: number;
  y: number;
};

export type Spread = {
  id: "doodles" | "conversations" | "food" | "teasing" | "ordinary";
  caption: string;
  photos: Photo[];
};

export const site = {
  title: "For Kullu <3",
  description: "A little something, from Shashank.",
};

/** Add a song to public/audio and put its path here, e.g. "/audio/our-song.mp3".
 *  The music button appears once this is filled in. It is always off to begin with. */
export const music = {
  src: "",
  playLabel: "Play music",
  pauseLabel: "Pause music",
};

export const envelope = {
  kicker: "A little something for you",
  heading: "For Dhanu,",
  subheading: "Before the year begins...",
  message:
    "Kullu, I made you a little something. No, it's not another reel. This one's different.",
  button: "Open your letter ♡",
  cardLines: ["You gave me something to keep.", "Now I made something for you."],
  continueButton: "Come in",
};

export const garden = {
  heading: "A flower that doesn't wither.",
  intro: [
    "Kulla, remember that pressed flower you gave me?",
    "I don't think you realise how much I liked that little thing. Flowers are beautiful, but they usually don't stay. Somehow, you gave me one that did.",
  ],
  hint: "Tap a flower. Each one has a note.",
  flowers: [
    {
      kind: "pinkRose",
      name: "Pink rose",
      note: "For the way you make my ordinary days feel special.",
    },
    {
      kind: "lily",
      name: "Lily",
      note: "You drew me lilies, Kullu. So here's one back.",
    },
    {
      kind: "whiteFlower",
      name: "White flower",
      note: "For all the softness you bring into my life.",
    },
    {
      kind: "blackRose",
      name: "Black rose",
      note: "My favourite. Thorny, dramatic, and unapologetically pretty.",
    },
    {
      kind: "orchid",
      name: "Orchid",
      note: "No clever reason, darling. I just wanted to give you more flowers.",
    },
    {
      kind: "pressed",
      name: "Pressed flower",
      note: "For the one you gave me. It started all of this.",
    },
  ] satisfies Flower[] as Flower[],
};

export const gift = {
  heading: "You gave me something to keep.",
  supporting: "I still remember this.",
  copy: [
    "I look at the little handwritten notes, the drawings, the envelope, the letter, and I can see how much of yourself you put into something just for me.",
    "I don't think you realise how much that means to me. I kept it all, Kittens, and I treasure it.",
    "I'm never letting go of any of it.",
  ],
  photo: {
    src: `${memories}/dhanu-birthday-gift.jpg`,
    alt: "The birthday gift Dhanu made by hand: a pink letter covered in lipstick kisses, a drawing of pink lilies on graph paper, two green-edged memo cards, and a pink envelope sealed with a kiss.",
    width: 899,
    height: 1599,
  } satisfies Photo as Photo,
  caption: "My birthday, made a little more special by you.",
  hint: "Tap a detail to look closer.",
  closeLabel: "See all of it",
  hotspots: [
    {
      id: "letter",
      label: "The pink letter",
      message: "I never received any letters. This was my first. It means a lot :p",
      x: 21,
      y: 40,
    },
    {
      id: "drawing",
      label: "The flower drawing",
      message: "You even made me flowers that don't wither.",
      x: 68,
      y: 28,
    },
    {
      id: "notes",
      label: "The small notes",
      message: "Every little detail. I noticed.",
      x: 82,
      y: 45,
    },
    {
      id: "envelope",
      label: "The envelope",
      message: "A little kiss, saved forever.",
      x: 62,
      y: 59,
    },
  ] satisfies Hotspot[] as Hotspot[],
};

export const scrapbook = {
  heading: ["The little things.", "Always the little things."],
  hint: "Tap a photo to see it properly.",
  spreads: [
    {
      id: "doodles",
      caption: "I'm keeping your little doodles forever.",
      photos: [
        {
          src: `${memories}/dhanu-lily-drawing.jpg`,
          alt: "Dhanu's drawing of pink lilies, in ink and colour on graph paper.",
          width: 480,
          height: 560,
        },
      ],
    },
    {
      id: "conversations",
      caption: "I love how we start talking and suddenly it's been hours.",
      photos: [
        {
          src: `${memories}/dhanu-close-up.jpg`,
          alt: "A dim, blue-green close-up of Dhanu lying down, smiling a little at the camera.",
          width: 899,
          height: 1599,
          focus: "50% 46%",
        },
      ],
    },
    {
      id: "food",
      caption: "I'll always say yes to a food plan with you, Kittens.",
      photos: [
        {
          src: `${memories}/us-two.jpg`,
          alt: "Dhanu and Shashank sitting side by side. Dhanu is sticking her tongue out and Shashank is smiling.",
          width: 1600,
          height: 1204,
          focus: "50% 50%",
        },
        {
          src: `${memories}/dhanu-food-poster.jpg`,
          video: `${memories}/dhanu-food.mp4`,
          alt: "Dhanu in a bright pink kurta, halfway through a wrap.",
          width: 474,
          height: 850,
          focus: "50% 40%",
        },
      ],
    },
    {
      id: "teasing",
      caption:
        "Kulla, why is your tongue out in every photo? (Never stop.)",
      photos: [
        {
          src: `${memories}/dhanu-tongue-out.jpg`,
          alt: "Dhanu in green with henna on her hand, sticking her tongue out at the camera.",
          width: 1202,
          height: 1600,
          focus: "50% 35%",
        },
        {
          src: `${memories}/dhanu-green-saree.jpg`,
          alt: "Dhanu in a green saree on a lawn, palms out, under a big cloudy sky.",
          width: 740,
          height: 1600,
          focus: "50% 82%",
        },
      ],
    },
    {
      id: "ordinary",
      caption:
        "You probably thought these were ordinary days. I didn't.",
      photos: [
        {
          src: `${memories}/dhanu-mirror.jpg`,
          alt: "Dhanu taking a mirror selfie in a maroon paisley kurta.",
          width: 1434,
          height: 1080,
          focus: "35% 40%",
        },
        {
          src: `${memories}/dhanu-headphones.jpg`,
          alt: "Dhanu laughing in red and black headphones, with palm trees behind her.",
          width: 1200,
          height: 1599,
          focus: "50% 70%",
        },
        {
          src: `${memories}/dhanu-in-the-sun.jpg`,
          alt: "Dhanu looking over her shoulder on a sunny cricket ground.",
          width: 864,
          height: 1145,
          focus: "40% 30%",
        },
      ],
    },
  ] satisfies Spread[] as Spread[],
};

export const winter = {
  heading: "You are my winter morning.",
  copy: [
    "You told me I'm like the warm sun on a cold winter morning. I loved that so much, I wanted to give it a place here.",
    "I hope I get to be a little bit of your sunshine too, darling.",
  ],
  background: `${backgrounds}/winter-morning.png`,
};

export const letter = {
  heading: "A letter for you, Dhanu ♡",
  cover: `${backgrounds}/blank-letter.png`,
  revealAll: "Show the whole letter",
  greeting: "Hey Kullu,",
  paragraphs: [
    "Before we step into another year, I wanted to make something for you. Something a little different from the usual messages, reels, and random things I send you throughout the day.",
    "I don't think I say this enough, but I'm genuinely glad I have you in my life, darling.",
    "I love how you can turn the most random conversations into something memorable. I love your silliness, your little reactions, your enthusiasm, and the way you somehow manage to make me smile even when I'm doing absolutely nothing.",
    "I love the little things about us. The teasing, the food plans, the conversations that go on longer than expected, the ridiculous jokes, and all the moments that might not look like much to anyone else but mean quite a lot to me.",
    "And I hope you know that you never have to be anything other than yourself around me. You can be silly, loud, quiet, upset, excited, or absolutely chaotic. I want all of it, Kittens. You don't have to make yourself smaller or pretend to be okay just to make things easier.",
    "I want this coming year to be kind to you. I hope you achieve the things you've been working towards, discover new things, laugh until your stomach hurts, and have more reasons to be proud of yourself.",
    "And when things aren't so wonderful, I hope you remember that you have me. You don't have to figure everything out alone.",
    "I don't know exactly what every day of this new year will look like. But I know I'd love to fill as many of them as I can with you.",
    "Thank you for the flowers, the letters, and all the affection. Thank you for being so patient with me, and for being you, Kulla :p",
    "I want more memories with you, more adventures, more food dates, more stupid jokes, and a whole lot more of us.",
    "Happy New Year, darling. You're my favourite human.",
  ],
  love: "I lobee you, Kullu. ♡",
  signOff: "Yours,",
  signature: "Shashank",
};

export const promises = {
  heading: "Things I want to do with you, Kittens.",
  items: [
    "Take you on more dates and try new food.",
    "Write you more letters. Actual letters.",
    "Take more photos of us.",
    "Go on random adventures with you.",
    "Be there for you, whatever the day is like.",
    "Laugh with you at absolutely nothing.",
  ],
  psLabel: "P.S.",
  ps: "I lobeee youuuuu hehehhee",
};

/** The pretend ending, just before the last surprise. */
export const almost = {
  end: "The end.",
  wait: "Okay, one more thing, hehe. Click on this",
};

export const finale = {
  heading: ["One more year.", "Still you."],
  text: "No matter how many flowers bloom, you're still my favourite, darling.",
  message: "Happy 2027, Dhanu. ♡",
  signature: "Made with love, by Shashank.",
  background: `${backgrounds}/black-rose-night.png`,
};

/** The little stem at the side of the page. The final screen is left out on purpose. */
export const chapters = [
  { id: "garden", label: "The garden" },
  { id: "gift", label: "What you gave me" },
  { id: "scrapbook", label: "The little things" },
  { id: "winter", label: "Winter morning" },
  { id: "letter", label: "Your letter" },
  { id: "promises", label: "Our 2027" },
];
