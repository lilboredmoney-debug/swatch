export const CONTRACT_ADDRESS = "FRZdAqPfrTbx264tRhVDSoGExUvYg5C6wwZSzCqypump";

const SWATCH_IMAGE_BASE = "/images/swatch";
const SWATCH_HERO_IMAGE = "/images/swatch/swatch-hero.png";

const swatchImage = (filename: string) => `${SWATCH_IMAGE_BASE}/${filename}`;

export const swatchImageFiles = {
  hero: SWATCH_HERO_IMAGE,
  one: swatchImage("swatch-1.png"),
  two: swatchImage("swatch-2.png"),
  three: swatchImage("swatch-3.png"),
  four: swatchImage("swatch-4.png"),
  five: swatchImage("swatch-5.png"),
  six: swatchImage("swatch-6.png"),
  seven: swatchImage("swatch-7.png"),
  eight: swatchImage("swatch-8.png"),
  nine: swatchImage("swatch-9.png"),
  ten: swatchImage("swatch-10.png")
};

export const swatchImages = {
  hero: swatchImageFiles.hero,
  floating: {
    topRight: swatchImageFiles.two,
    bottomLeft: swatchImageFiles.three
  },
  memeCards: [swatchImageFiles.one, swatchImageFiles.ten, swatchImageFiles.five, swatchImageFiles.six],
  gallery: [
    { src: swatchImageFiles.one, caption: "SWATCH MODE" },
    { src: swatchImageFiles.two, caption: "CHART WATCHER" },
    { src: swatchImageFiles.five, caption: "TIMELINE CHAOS" },
    { src: swatchImageFiles.six, caption: "CANDLE STARE" },
    { src: swatchImageFiles.ten, caption: "OFFICIAL FLEX" },
    { src: swatchImageFiles.eight, caption: "YELLOW CANDLES" }
  ],
  available: [
    swatchImageFiles.one,
    swatchImageFiles.two,
    swatchImageFiles.three,
    swatchImageFiles.four,
    swatchImageFiles.five,
    swatchImageFiles.six,
    swatchImageFiles.seven,
    swatchImageFiles.eight,
    swatchImageFiles.nine,
    swatchImageFiles.ten
  ]
};

export const dexScreener = {
  pairUrl: "https://dexscreener.com/solana/dnaqqhkpqgxm3wpyhunzb69ct8oazxaxf1mrxyqujfam",
  embedUrl:
    "https://dexscreener.com/solana/dnaqqhkpqgxm3wpyhunzb69ct8oazxaxf1mrxyqujfam?embed=1&theme=light&trades=0&info=0"
};
