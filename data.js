// ============================================================
// MEDU — Egyptian Hieroglyph data
// All glyphs use Unicode block U+13000–U+1342F
// ============================================================

// 24 uniliteral signs — the Egyptian "alphabet"
// Each English letter maps to the closest Egyptian phoneme
window.ALPHABET = [
  { letter: "A", glyph: "𓄿", name: "Vulture",         sound: "ah",  hint: "Egyptian vulture — really a consonant (a glottal stop), used for 'A' today" },
  { letter: "B", glyph: "𓃀", name: "Foot",            sound: "b",   hint: "A single foot — straight 'B'" },
  { letter: "C", glyph: "𓎡", name: "Basket",          sound: "k",   hint: "Egyptian had no soft C — uses K" },
  { letter: "D", glyph: "𓂧", name: "Hand",            sound: "d",   hint: "An open hand — 'D'" },
  { letter: "E", glyph: "𓇋", name: "Reed",            sound: "ee",  hint: "A flowering reed — long E or I" },
  { letter: "F", glyph: "𓆑", name: "Horned viper",    sound: "f",   hint: "A horned viper — 'F'" },
  { letter: "G", glyph: "𓎼", name: "Jar stand",       sound: "g",   hint: "A pottery stand — hard 'G'" },
  { letter: "H", glyph: "𓉔", name: "Reed shelter",    sound: "h",   hint: "A reed shelter seen from above" },
  { letter: "I", glyph: "𓇋", name: "Reed",            sound: "ee",  hint: "Same reed — short or long I" },
  { letter: "J", glyph: "𓆓", name: "Cobra",           sound: "dj",  hint: "A resting cobra — the 'DJ' sound" },
  { letter: "K", glyph: "𓎡", name: "Basket",          sound: "k",   hint: "A handled basket — 'K'" },
  { letter: "L", glyph: "𓃭", name: "Lion",            sound: "l",   hint: "A recumbent lion — used for 'L' in later foreign names like Cleopatra" },
  { letter: "M", glyph: "𓅓", name: "Owl",             sound: "m",   hint: "An owl — 'M'" },
  { letter: "N", glyph: "𓈖", name: "Water ripple",    sound: "n",   hint: "A ripple of water — 'N'" },
  { letter: "O", glyph: "𓅱", name: "Quail chick",     sound: "oo",  hint: "Egyptian used W for O sounds" },
  { letter: "P", glyph: "𓊪", name: "Reed stool",      sound: "p",   hint: "A reed stool — 'P'" },
  { letter: "Q", glyph: "𓈎", name: "Hill slope",      sound: "q",   hint: "A hill slope — deep 'Q'" },
  { letter: "R", glyph: "𓂋", name: "Mouth",           sound: "r",   hint: "A mouth — 'R'" },
  { letter: "S", glyph: "𓋴", name: "Folded cloth",    sound: "s",   hint: "Folded cloth — 'S'" },
  { letter: "T", glyph: "𓏏", name: "Bread loaf",      sound: "t",   hint: "A loaf of bread — 'T'" },
  { letter: "U", glyph: "𓅱", name: "Quail chick",     sound: "oo",  hint: "Same quail chick — 'U' or 'W'" },
  { letter: "V", glyph: "𓆑", name: "Horned viper",    sound: "f",   hint: "No V in Egyptian — uses F" },
  { letter: "W", glyph: "𓅱", name: "Quail chick",     sound: "w",   hint: "A baby quail — 'W' or 'U'" },
  { letter: "X", glyph: "𓐍", name: "Placenta",        sound: "kh",  hint: "Throaty 'KH' — closest to X" },
  { letter: "Y", glyph: "𓇌", name: "Two reeds",       sound: "y",   hint: "Two reeds together — 'Y'" },
  { letter: "Z", glyph: "𓊃", name: "Door bolt",       sound: "z",   hint: "A door bolt — 'Z' or 'S'" },
];

window.DIGRAPHS = [
  { seq: "SH", glyph: "𓈙", name: "Garden pool",     sound: "sh", hint: "A garden pool — 'SH' sound" },
  { seq: "CH", glyph: "𓍿", name: "Tethering rope",  sound: "tj", hint: "Rope for tying animals — 'CH'" },
  { seq: "TH", glyph: "𓍿", name: "Tethering rope",  sound: "tj", hint: "Closest match to 'TH'" },
  { seq: "PH", glyph: "𓆑", name: "Horned viper",    sound: "f",  hint: "PH = F sound" },
  { seq: "CK", glyph: "𓎡", name: "Basket",          sound: "k",  hint: "CK = K sound" },
  { seq: "QU", glyph: "𓈎", name: "Hill slope",      sound: "q",  hint: "QU collapses to Q" },
];

window.WORD_GLYPHS = [
  { word: "ANKH",      glyph: "𓋹",   meaning: "Life — the breath of the gods" },
  { word: "LIFE",      glyph: "𓋹",   meaning: "Same glyph as ANKH" },
  { word: "RA",        glyph: "𓇳",   meaning: "Ra — the sun god" },
  { word: "SUN",       glyph: "𓇳",   meaning: "The sun disc" },
  { word: "DJED",      glyph: "𓊽",   meaning: "Stability — spine of Osiris" },
  { word: "EYE",       glyph: "𓂀",   meaning: "Eye of Horus — protection" },
  { word: "HORUS",     glyph: "𓅃",   meaning: "The falcon god Horus" },
  { word: "FALCON",    glyph: "𓅃",   meaning: "The Horus falcon" },
  { word: "NEFER",     glyph: "𓄤",   meaning: "Beautiful, good, perfect" },
  { word: "HOTEP",     glyph: "𓊵",   meaning: "Peace, satisfaction, offering" },
  { word: "SKY",       glyph: "𓇯",   meaning: "The heavens" },
  { word: "STAR",      glyph: "𓇼",   meaning: "A five-pointed star" },
  { word: "WATER",     glyph: "𓈗",   meaning: "Three water ripples = plural water" },
  { word: "HOUSE",     glyph: "𓉐",   meaning: "Plan of a house" },
  { word: "BREAD",     glyph: "𓏏",   meaning: "A loaf of bread" },
  { word: "MOUTH",     glyph: "𓂋",   meaning: "The mouth glyph" },
  { word: "SCARAB",    glyph: "𓆣",   meaning: "Khepri — the rising sun beetle" },
  { word: "GOD",       glyph: "𓊹",   meaning: "Netjer — a deity" },
  { word: "PHARAOH",   glyph: "𓉐𓉻", meaning: "Per-aa — 'great house'" },
  { word: "KING",      glyph: "𓇓",   meaning: "Sedge plant — first sign of nesut, 'king'" },
  { word: "QUEEN",     glyph: "𓇓𓏏𓈞𓏏𓁐", meaning: "Hemet-nesut — 'king's wife', a queen's title (king written first out of respect)" },
  { word: "EGYPT",     glyph: "𓆎𓅓𓏏𓊖", meaning: "Kemet — 'the black land'" },
  { word: "KEMET",     glyph: "𓆎𓅓𓏏𓊖", meaning: "Egypt — 'the black land'" },
  { word: "GOLD",      glyph: "𓋞",   meaning: "Nub — gold collar" },
  { word: "NUB",       glyph: "𓋞",   meaning: "Gold" },
];

window.PHARAOHS = [
  { name: "Tutankhamun", glyph: "𓇋𓏠𓈖𓏏𓅱𓏏𓋹", dates: "Reigned c. 1332 – 1323 BCE", dynasty: "18th Dynasty", title: "The Boy King", fact: "Became pharaoh at age 9. His tomb (KV62) was found nearly untouched in 1922 by Howard Carter — packed with over 5,000 objects including a solid gold coffin and the famous death mask.", color: "#D4A24C" },
  { name: "Cleopatra VII", glyph: "𓈎𓃭𓇋𓍯𓊪𓄿𓂧𓂋𓄿", dates: "Reigned 51 – 30 BCE", dynasty: "Ptolemaic Dynasty", title: "The Last Pharaoh", fact: "Spoke at least 9 languages and was the first Ptolemaic ruler to learn Egyptian. Allied with Julius Caesar and Mark Antony before Egypt fell to Rome.", color: "#B8552E" },
  { name: "Ramses II", glyph: "𓇳𓄟𓋴𓋴", dates: "Reigned c. 1279 – 1213 BCE", dynasty: "19th Dynasty", title: "Ramses the Great", fact: "Reigned 66 years, fathered around 100 children, and built more temples than any other pharaoh — including Abu Simbel, carved into a cliff face.", color: "#8B3A3A" },
  { name: "Hatshepsut", glyph: "𓄂𓏏𓈙𓊪𓋴𓏏", dates: "Reigned c. 1479 – 1458 BCE", dynasty: "18th Dynasty", title: "Foremost of Noble Ladies", fact: "One of ancient Egypt's few female pharaohs. Wore the false beard of kingship and sent trade expeditions to the mysterious Land of Punt.", color: "#2E5C8A" },
  { name: "Khufu", glyph: "𓐍𓅱𓆑𓅱", dates: "Reigned c. 2589 – 2566 BCE", dynasty: "4th Dynasty", title: "Builder of the Great Pyramid", fact: "Commissioned the Great Pyramid of Giza — 2.3 million stone blocks, originally 481 ft tall, the tallest structure on Earth for 3,800 years.", color: "#D4A24C" },
  { name: "Akhenaten", glyph: "𓇋𓏏𓈖𓇳𓅜𓈖", dates: "Reigned c. 1353 – 1336 BCE", dynasty: "18th Dynasty", title: "The Heretic King", fact: "Abandoned Egypt's old gods to worship only the Aten (sun disc). Built a brand-new capital city, Amarna, and was married to the famous Nefertiti.", color: "#E8C36E" },
  { name: "Nefertiti", glyph: "𓄤𓆑𓂋𓏏𓇋𓇋𓏏𓇋", dates: "Queen c. 1353 – 1336 BCE", dynasty: "18th Dynasty", title: "The Beautiful One Has Come", fact: "Queen alongside Akhenaten, possibly co-ruler. Her painted limestone bust, found in 1912, is one of the most copied works of ancient art.", color: "#B8552E" },
  { name: "Thutmose III", glyph: "𓅝𓄟𓋴", dates: "Reigned c. 1479 – 1425 BCE", dynasty: "18th Dynasty", title: "The Napoleon of Egypt", fact: "Led 17 military campaigns over about 20 years and pushed Egypt's empire to its greatest extent. No defeat of his is recorded.", color: "#2E5C8A" },
];

window.LESSONS = [
  { id: 1, title: "What is a hieroglyph?", duration: "1 min", icon: "𓂀", summary: "The basics — pictures that became writing.", content: [{ type: "p", text: "Around 3200 BCE, Egyptian scribes invented one of the world's first writing systems. They called it medu netjer — 'words of the gods.'" }, { type: "p", text: "Each picture, called a hieroglyph, could mean three different things: a sound, an idea, or a hint about what the surrounding word means." }, { type: "showcase", glyphs: ["𓁹", "𓅓", "𓇳", "𓉐"], caption: "Eye, owl, sun, house. Each is a picture AND a sound: in Egyptian the eye sounded like 'ir', the owl 'm', the sun 'ra' and the house 'per'." }, { type: "p", text: "Scribes carved them on tomb walls, painted them on coffins, and brushed them onto papyrus scrolls. For over 3,000 years, only specially trained scribes could read them." }] },
  { id: 2, title: "The 24 sound signs", duration: "1 min", icon: "𓄿", summary: "Hieroglyphs that work like letters of an alphabet.", content: [{ type: "p", text: "Most of the 1,000+ hieroglyphs are complex symbols, but 24 special signs work like our alphabet — each one stands for a single consonant sound." }, { type: "p", text: "Egyptian writing usually skipped vowels (like writing 'CT' for 'CAT'). To write an English name in hieroglyphs today, we borrow these signs to spell out its sounds. That is spelling, not translation: the result is still an English word." }, { type: "showcase", glyphs: ["𓄿", "𓃀", "𓂧", "𓆑", "𓅓", "𓈖", "𓂋", "𓏏"], caption: "Vulture A, foot B, hand D, viper F, owl M, water N, mouth R, bread T — eight of the 24 sound signs." }, { type: "tip", text: "Try the Alphabet tab to see the sign MEDU uses for each English letter — tap any glyph to hear its sound." }] },
  { id: 3, title: "Reading direction", duration: "1 min", icon: "𓅓", summary: "Which way does it read? Look at the animals.", content: [{ type: "p", text: "Hieroglyphs can be read right-to-left, left-to-right, or even top-to-bottom — Egyptian scribes were flexible." }, { type: "p", text: "The secret: look at which way the animals and people face. They always face the START of the line. If the owl faces left, start at the left and read to the right." }, { type: "showcase", glyphs: ["𓅓", "𓆑", "𓃭"], caption: "These animals face left — so this line reads LEFT to RIGHT." }] },
  { id: 4, title: "The cartouche", duration: "1 min", icon: "𓍷", summary: "The oval loop that protects a royal name.", content: [{ type: "p", text: "When scribes wrote a pharaoh's name, they drew an oval loop around it — called a cartouche. The loop was meant to magically protect the name from harm." }, { type: "p", text: "Cartouches helped crack the code. Scholars compared Ptolemy's name on the Rosetta Stone with other royal names, such as Cleopatra's on an obelisk from Philae, and by 1822 they could read the signs." }, { type: "showcase", glyphs: ["𓍷"], caption: "An empty cartouche, ready for a royal name." }, { type: "tip", text: "Try the Cartouche maker to write your own name in a royal oval." }] },
  { id: 5, title: "Sacred symbols", duration: "1 min", icon: "𓋹", summary: "Ankh, Eye of Horus, scarab — what they meant.", content: [{ type: "p", text: "Some hieroglyphs weren't just letters — they were sacred symbols carried as amulets and painted on tombs for protection in the afterlife." }, { type: "glyphCard", glyph: "𓋹", title: "Ankh", text: "Life. The key of life, held by gods to grant immortality." }, { type: "glyphCard", glyph: "𓂀", title: "Eye of Horus", text: "Protection and healing. The eye Horus lost battling his uncle Set." }, { type: "glyphCard", glyph: "𓆣", title: "Scarab", text: "Rebirth. The beetle that rolls the sun across the sky each day." }, { type: "glyphCard", glyph: "𓊽", title: "Djed", text: "Stability. The spine of the god Osiris." }] },
  { id: 6, title: "Cracking the code", duration: "1 min", icon: "𓃭", summary: "How Champollion decoded hieroglyphs from a stone.", content: [{ type: "p", text: "The last known hieroglyphic inscription was carved at Philae in 394 CE. Soon after, no one on Earth could read them — the knowledge was lost for about 1,400 years." }, { type: "p", text: "In 1799, Napoleon's soldiers found a dark grey stone near Rosetta, Egypt. It had the same text carved three times: in Greek, in Demotic, and in hieroglyphs." }, { type: "p", text: "The English scientist Thomas Young worked out some of the signs in the cartouche of 'PTOLEMY.' Building on that, a young Frenchman, Jean-François Champollion, cracked the whole system in 1822." }, { type: "showcase", glyphs: ["𓊪", "𓏏", "𓍯", "𓃭", "𓐝", "𓇌", "𓋴"], caption: "P-T-O-L-M-Y-S — the cartouche that started it all." }] },
  { id: 7, title: "Counting like a scribe", duration: "1 min", icon: "𓆼", summary: "Strokes, coils and lotus plants — Egyptian numbers.", content: [{ type: "p", text: "Egyptians counted in tens, as we do, but they had no zero digit and no place value. Each power of ten had its own sign, written as many times as needed." }, { type: "showcase", glyphs: ["𓏺", "𓎆", "𓍢", "𓆼", "𓂭", "𓆐", "𓁨"], caption: "1, 10, 100, 1,000, 10,000, 100,000 and 1,000,000." }, { type: "p", text: "The signs are pictures: a stroke, a cattle hobble, a coil of rope, a lotus plant, a finger, a tadpole, and Heh, a kneeling god with raised arms whose sign also meant 'millions' or 'eternity.'" }, { type: "p", text: "To read a number, add up the signs. Order doesn't change the value, but scribes wrote the biggest signs first." }, { type: "showcase", glyphs: ["𓆼", "𓆼", "𓎆", "𓎆", "𓏺", "𓏺", "𓏺", "𓏺", "𓏺", "𓏺"], caption: "2,026 = two lotus plants, two hobbles and six strokes." }, { type: "tip", text: "Type any number in the Spell tab to see it written the Egyptian way." }, { type: "link", href: "https://highviewone.github.io/EgyptianMath/#numbers", glyph: "𓍢", title: "Temple of Numbers", text: "Our sister site on Egyptian math: a numeral converter, a reading quiz, then fractions and geometry." }] },
];

// One tap-the-sign question at the end of each lesson, by lesson id. The first option is the answer;
// the apps shuffle them unless `inOrder` is set (when the order on screen is the point of the question).
window.LESSON_QUESTIONS = {
  1: { ask: "Which sign made the sound 'm'?", why: "Yes! The owl is a picture and also the sound 'm'.",
       options: [{ glyph: "𓅓", name: "Owl" }, { glyph: "𓉐", name: "House" }, { glyph: "𓇳", name: "Sun" }] },
  2: { ask: "Which sign would you use for B?", why: "Yes! The foot stands for the sound B.",
       options: [{ glyph: "𓃀", name: "Foot" }, { glyph: "𓂧", name: "Hand" }, { glyph: "𓈖", name: "Water" }] },
  3: { ask: "These animals all face left. Which sign do you read first?", why: "Yes! They face the start of the line, so you begin at the left with the owl.", inOrder: true,
       options: [{ glyph: "𓅓", name: "Owl" }, { glyph: "𓆑", name: "Horned viper" }, { glyph: "𓃭", name: "Lion" }] },
  4: { ask: "Which sign shows the loop drawn around a royal name?", why: "Yes! That's a cartouche, the loop that protected a pharaoh's name.",
       options: [{ glyph: "𓍷", name: "Cartouche" }, { glyph: "𓉐", name: "House" }, { glyph: "𓆣", name: "Scarab" }] },
  5: { ask: "Which symbol means life?", why: "Yes! The ankh means life.",
       options: [{ glyph: "𓋹", name: "Ankh" }, { glyph: "𓊽", name: "Djed" }, { glyph: "𓆣", name: "Scarab" }] },
  6: { ask: "Which sign stands for L in Ptolemy's name?", why: "Yes! The lion is the L in Ptolemy, and in Cleopatra too.",
       options: [{ glyph: "𓃭", name: "Lion" }, { glyph: "𓊪", name: "Reed stool" }, { glyph: "𓋴", name: "Folded cloth" }] },
  7: { ask: "Which sign is worth 100?", why: "Yes! The coil of rope is worth 100.",
       options: [{ glyph: "𓍢", name: "Coil of rope" }, { glyph: "𓎆", name: "Cattle hobble" }, { glyph: "𓆼", name: "Lotus plant" }] },
};
window.lessonOptions = (id) => {
  const { options, inOrder } = window.LESSON_QUESTIONS[id];
  const marked = options.map((o, i) => ({ ...o, correct: i === 0 }));
  return inOrder ? marked : shuffled(marked);
};

window.PRACTICE_DECK = [
  { glyph: "𓄿", answer: "A", options: ["A", "E", "I", "O"] },
  { glyph: "𓅓", answer: "M", options: ["M", "N", "W", "B"] },
  { glyph: "𓈖", answer: "N", options: ["N", "M", "S", "R"] },
  { glyph: "𓂋", answer: "R", options: ["R", "L", "D", "T"] },
  { glyph: "𓏏", answer: "T", options: ["T", "B", "P", "D"] },
  { glyph: "𓆑", answer: "F", options: ["F", "P", "B", "S"] },
  { glyph: "𓊪", answer: "P", options: ["P", "B", "T", "K"] },
  { glyph: "𓋴", answer: "S", options: ["S", "Z", "X", "T"] },
  { glyph: "𓎡", answer: "K", options: ["K", "G", "Q", "T"] },
  { glyph: "𓇋", answer: "I", options: ["I", "Y", "A", "H"] },
  { glyph: "𓅱", answer: "W", options: ["W", "M", "B", "V"] },
  { glyph: "𓃭", answer: "L", options: ["L", "R", "N", "M"] },
  { glyph: "𓂧", answer: "D", options: ["D", "T", "B", "P"] },
  { glyph: "𓃀", answer: "B", options: ["B", "P", "D", "F"] },
  { glyph: "𓇌", answer: "Y", options: ["Y", "I", "E", "J"] },
];

window.DAILY_GLYPHS = [
  { glyph: "𓋹", name: "Ankh",    meaning: "Life",           fact: "Carried by gods as a key — said to unlock the door to the afterlife." },
  { glyph: "𓂀", name: "Wedjat",  meaning: "Eye of Horus",   fact: "A popular tradition links each part of the eye to a fraction, from 1/2 down to 1/64, though historians now doubt the connection." },
  { glyph: "𓆣", name: "Kheper",  meaning: "Scarab beetle",  fact: "Egyptians saw beetles rolling dung balls and imagined the sun being rolled across the sky." },
  { glyph: "𓊽", name: "Djed",    meaning: "Stability",      fact: "Represented the backbone of the god Osiris — symbol of standing firm." },
  { glyph: "𓇳", name: "Ra",      meaning: "The sun",        fact: "The sun god sailed across the sky in a golden boat by day and fought the serpent Apophis by night." },
  { glyph: "𓅃", name: "Heru",    meaning: "Horus",          fact: "The falcon god of the sky — his right eye was the sun, his left eye the moon." },
  { glyph: "𓉐", name: "Per",     meaning: "House",          fact: "Combined with 'great' (aa), per-aa became 'pharaoh' — literally 'great house.'" },
  { glyph: "𓍷", name: "Shenu",   meaning: "Cartouche",      fact: "An endless loop of rope — symbolizing eternal protection around a royal name." },
  { glyph: "𓄤", name: "Nefer",   meaning: "Beautiful",      fact: "Also meant 'good' and 'perfect' — the root of names like Nefertiti and Nefertari." },
  { glyph: "𓊵", name: "Hotep",   meaning: "Peace",          fact: "An offering table piled with bread — meant 'at peace,' 'satisfied,' or 'offering.'" },
  { glyph: "𓌀", name: "Was",     meaning: "Power",          fact: "A scepter held by gods — topped with the head of a mysterious animal no one has identified." },
  { glyph: "𓇼", name: "Seba",    meaning: "Star",           fact: "Egyptians believed the stars were the souls of pharaohs sailing through the night sky." },
];

// Egyptian numerals: one sign per power of ten, repeated as often as needed (no zero,
// no place value). Written largest first, so 2026 = 𓆼𓆼 𓎆𓎆 𓏺𓏺𓏺𓏺𓏺𓏺.
window.NUMERALS = [
  { value: 1000000, glyph: "𓁨", name: "Heh, god of millions" },
  { value: 100000,  glyph: "𓆐", name: "Tadpole" },
  { value: 10000,   glyph: "𓂭", name: "Finger" },
  { value: 1000,    glyph: "𓆼", name: "Lotus plant" },
  { value: 100,     glyph: "𓍢", name: "Coil of rope" },
  { value: 10,      glyph: "𓎆", name: "Cattle hobble" },
  { value: 1,       glyph: "𓏺", name: "Stroke" },
];
const NUMERAL_MAX = 9999999;
// Other ways to write the same values that reverse translation should accept
// (Temple of Numbers and many books write 1 with the plain stroke 𓏤).
const NUMERAL_ALIASES = { "𓏤": 1 };

// Tokens for a run of digits. Zero and numbers past 9,999,999 had no Egyptian
// numeral, so they stay as plain digits.
function numberTokens(digits) {
  if (digits.includes(".")) return [{ char: digits, glyph: digits, name: "Egyptian numerals had no decimal point", type: "num" }];
  if (/^0+[1-9]/.test(digits)) return [{ char: digits, glyph: digits, name: "Egyptian numerals had no leading zeros", type: "num" }];
  const n = Number(digits);
  if (n === 0) return [{ char: digits, glyph: digits, name: "Zero (Egyptian numerals had no zero sign)", type: "num" }];
  if (n > NUMERAL_MAX) return [{ char: digits, glyph: digits, name: "Too big for Egyptian numerals", type: "num" }];
  const tokens = [];
  let rest = n;
  for (const sign of window.NUMERALS) {
    const count = Math.floor(rest / sign.value);
    rest -= count * sign.value;
    for (let k = 0; k < count; k++) tokens.push({ char: sign.value.toLocaleString("en-US"), glyph: sign.glyph, name: sign.name, type: "num", value: sign.value });
  }
  return tokens;
}

// Words where English CH is a hard K. Not Rachel: English says it with a soft CH.
window.CH_AS_K = new Set(`
ache anchor chasm chaos christ echo epoch loch
antioch archimedes bach enoch malachi michael michaela munich nicholas zach zachariah zachary
`.trim().split(/\s+/).map(w => w.toUpperCase()));
// Greek roots that keep the hard K in every form: monarchy, architecture, psychologist, stomachache.
const HARD_CH_ROOT = /ARCHANGEL|ARCHAE|ARCHEO|ARCHIT|ARCHIV|(MON|AN|HIER|PATRI|MATRI|OLIG)ARCH|MECHAN|PSYCH|ORCHEST|ORCHID|CHEMIST|CHEMIC|STOMACH|CHAOT|CHARACTER|CHORUS|CHORD|CHORAL|CHOREO|CHOIR|(HEAD|TOOTH|HEART|BACK|EAR|BELLY)ACHE/;
// S and CH that belong to different parts of the word, or are simply said "s-ch".
const SOFT_SCH = /MISCHIE|DISCHARG|ESCHEW/;
// CH before R, L, N, M or T, or in a final CHS, is hard (Chris, Chloe, technology, Fuchs) unless the next letters start
// an ending or a second word (richly, lunchtime, lunchroom).
const HARD_CH_NEXT = /^(R(?!OOM|IVAL)|L(?!Y|ESS|I[FKN]E|IGHT|AND)|N(?!ESS|EMESIS|UT)|M(?!ENT|[AE]N|OND|ARK|ATE)|T(?!IME|ABLE|OWN|OP)|S$)/;
const chIsK = (word, i) => {
  if (word[i - 1] === "T") return false;
  const stem = word.replace(/(ES|S|ED|ING)$/, ""); // aching → ACH, so try ACHE too
  if ([word, stem, stem + "E"].some(w => window.CH_AS_K.has(w)) || HARD_CH_ROOT.test(word)) return true;
  if (word[i - 1] === "S") return !SOFT_SCH.test(word);
  return HARD_CH_NEXT.test(word.slice(i + 2));
};

// Latin letters that Unicode doesn't split into a plain letter plus an accent.
const LATIN_SPELLINGS = { "Ł": "L", "Ø": "O", "Đ": "D", "Ð": "TH", "Þ": "TH", "Æ": "AE", "Œ": "OE" };
// Whole characters as people see them, so an emoji stays in one piece.
const graphemes = (text) => typeof Intl !== "undefined" && Intl.Segmenter
  ? Array.from(new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text), s => s.segment) : Array.from(text);

window.translateToGlyphs = function(input) {
  // José → JOSE: drop accents so every Latin letter gets a sign.
  // 1,000,000 → 1000000 so thousands separators don't split a number.
  const text = (input || "").normalize("NFD").replace(/([A-Za-z])[\u0300-\u036f]+/g, "$1").normalize("NFC")
    .replace(/\p{Script=Latin}+/gu, w => w.toUpperCase()) // other scripts stay as typed
    .replace(/[ŁØĐÐÞÆŒ]/g, c => LATIN_SPELLINGS[c])
    .replace(/(\d),(?=\d{3}(?!\d))/g, "$1");
  const tokens = [];
  const words = text.split(/(\s+|\d+(?:\.\d+)+|[^A-Z0-9\s]+)/);
  for (const word of words) {
    if (!word) continue;
    if (/^\s+$/.test(word)) { tokens.push({ char: " ", glyph: " ", name: "space", type: "space" }); continue; }
    if (/^[^A-Z0-9]/.test(word)) { for (const g of graphemes(word)) tokens.push({ char: g, glyph: g, name: "punctuation", type: "punct" }); continue; }
    if (/^\d+\./.test(word)) { tokens.push(...numberTokens(word)); continue; }
    const wordMatch = window.WORD_GLYPHS.find(w => w.word === word);
    if (wordMatch) { tokens.push({ char: word.toLowerCase(), glyph: wordMatch.glyph, name: wordMatch.meaning, type: "word" }); continue; }
    let i = 0;
    while (i < word.length) {
      // Schmidt, Schwartz: SCH before a consonant opens German names with an SH sound.
      if (i === 0 && /^SCH[LMNRTW]/.test(word)) {
        const sh = window.DIGRAPHS.find(d => d.seq === "SH");
        tokens.push({ char: "sch", glyph: sh.glyph, name: sh.name, type: "digraph", seq: "SH" }); i += 3; continue;
      }
      const two = word.slice(i, i + 2);
      if (two === "CH" && chIsK(word, i)) {
        const k = window.ALPHABET.find(a => a.letter === "K");
        tokens.push({ char: "ch", glyph: k.glyph, name: k.name, type: "letter", letter: "K" }); i += 2; continue;
      }
      const dig = window.DIGRAPHS.find(d => d.seq === two);
      if (dig) { tokens.push({ char: two.toLowerCase(), glyph: dig.glyph, name: dig.name, type: "digraph" }); i += 2; continue; }
      const ch = word[i];
      const letter = window.ALPHABET.find(a => a.letter === ch);
      if (letter) { tokens.push({ char: ch.toLowerCase(), glyph: letter.glyph, name: letter.name, type: "letter" }); }
      else if (/\d/.test(ch)) { const digits = word.slice(i).match(/^\d+/)[0]; tokens.push(...numberTokens(digits)); i += digits.length; continue; }
      else { tokens.push({ char: ch, glyph: "·", name: "unknown", type: "unknown" }); }
      i += 1;
    }
  }
  return tokens;
};

// Common English words, used to pick the right letter when one sign stands for
// several (𓅱 = O/U/W, 𓇋 = E/I, 𓎡 = C/K, 𓆑 = F/V/PH, 𓍿 = CH/TH, 𓈎 = Q/QU).
window.COMMON_WORDS = new Set(`
a about after again all also am an and any are as ask at away back bad be because bed been before being best big bird
black blue boat book both box boy bring brother but buy by call came can cat chair child city close cold come cook could
cool cow cut dad day did do does dog done door down draw drink each eat egg end even ever every eye face fall far fast
father feet few find fine fire first fish five fly food foot for four friend from fun game gave get girl give go god
going gold good got great green had hand happy has hat have he head hear help her here hi high him his home hope horse
hot house how i if in into is it its jump just keep kick kid kind king know last laugh learn left let life like line lion
little live long look lot love made make man many may me mom moon more most mother move much must my name need never
new next nice night no not now of off oh old on once one only open or other our out over own page park people pick
place play please pretty put queen quick quiet quite rain read red ride right river road rock room run said same sat
saw say school sea see seven she ship shop show sing sister sit six sky sleep small snake so some song soon star stay
still stop sun swim table take talk tell ten than thank thanks that the their them then there these they thing think
this those three through time to today together too took tree try two under up us use very wait walk want warm was
watch water way we well went were what when where which while white who why will wind window wish with woman word
work world would write year yes yet you young your
`.trim().split(/\s+/));

// The letters each sign can stand for, most likely first.
function glyphReadings(ch) {
  const letters = window.ALPHABET.filter(a => a.glyph === ch).map(a => a.letter.toLowerCase());
  const digraphs = window.DIGRAPHS.filter(d => d.glyph === ch).map(d => d.seq.toLowerCase());
  const all = [...letters, ...digraphs];
  if (all.includes("th")) all.sort((x, y) => (y === "th") - (x === "th")); // TH is commoner than CH
  return all;
}

// Choose letters for one run of signs: a dictionary word if any reading makes one,
// otherwise rules of thumb by position.
function resolveRun(options) {
  const combos = [];
  const build = (i, acc) => {
    if (combos.length >= 2048) return;
    if (i === options.length) { combos.push(acc); return; }
    for (const o of options[i]) build(i + 1, acc + o);
  };
  build(0, "");
  const hit = combos.find(w => window.COMMON_WORDS.has(w)) ||
              combos.find(w => w.endsWith("s") && window.COMMON_WORDS.has(w.slice(0, -1)));
  if (hit) return hit;
  const vowelSign = (opts) => opts && opts.some(o => "aei".includes(o) && o.length === 1);
  let out = "";
  options.forEach((opts, i) => {
    if (opts.length === 1) { out += opts[0]; return; }
    const first = i === 0, last = i === options.length - 1, next = options[i + 1];
    let pick = opts[0];
    if (opts.includes("w")) pick = first || vowelSign(next) || (last && /[aeiou]$/.test(out)) ? "w" : "o";
    else if (opts.includes("i")) pick = options.length === 1 ? "i" : last ? "e" : "i";
    else if (opts.includes("k")) pick = first ? "c" : "k";
    else if (opts.includes("qu")) pick = next && next.includes("w") ? "q" : "qu";
    out += pick;
  });
  return out;
}

// Longest-match scan. Multi-glyph words (EGYPT, PHARAOH) win over their
// parts; single glyphs that are also letters (𓏏 T, 𓂋 R) read as letters.
window.translateFromGlyphs = function(input) {
  if (!input) return "";
  const glyphs = Array.from(input);
  const words = window.WORD_GLYPHS
    .map(w => ({ glyphs: Array.from(w.glyph), text: w.word.toLowerCase() }))
    .filter(w => w.glyphs.length > 1)
    .sort((a, b) => b.glyphs.length - a.glyphs.length);
  const numeralValue = { ...NUMERAL_ALIASES, ...Object.fromEntries(window.NUMERALS.map(n => [n.glyph, n.value])) };
  let out = "";
  let run = [];
  let total = 0;
  const flushNumber = () => { if (total) out += String(total); total = 0; };
  const flush = () => { flushNumber(); if (run.length) out += resolveRun(run); run = []; };
  let i = 0;
  while (i < glyphs.length) {
    const ch = glyphs[i];
    if (/\s/.test(ch)) { flush(); out += " "; i += 1; continue; }
    if (numeralValue[ch]) { if (run.length) flush(); total += numeralValue[ch]; i += 1; continue; }
    const multi = words.find(w => w.glyphs.every((g, k) => glyphs[i + k] === g));
    if (multi) { flush(); out += `\0${multi.text}\0`; i += multi.glyphs.length; continue; }
    i += 1;
    const readings = glyphReadings(ch);
    if (readings.length) { flushNumber(); run.push(readings); continue; }
    flush();
    const word = window.WORD_GLYPHS.find(w => w.glyph === ch);
    if (word) { out += `\0${word.word.toLowerCase()}\0`; continue; }
    out += /[\u{13000}-\u{1342F}]/u.test(ch) ? "?" : ch;
  }
  flush();
  // A marker becomes a space only between two words, never next to a space or punctuation.
  return out.replace(/\0+/g, "\0")
    .replace(/(^|[\s\p{P}])\0|\0(?=[\s\p{P}]|$)/gu, "$1")
    .replace(/\0/g, " ")
    .replace(/\s+/g, " ").replace(/ ([,.!;:])/g, "$1").trim();
};

// Flashcards in random order, each with its options shuffled (PRACTICE_DECK lists the answer first).
window.makeFlashDeck = function() {
  return shuffled(window.PRACTICE_DECK).map(c => ({ ...c, options: shuffled(c.options) }));
};
window.VOWEL_NOTE = "Egyptians mostly didn't write vowels. A and I here are borrowed signs, and some signs stand for several English letters.";
// "Foot" for "B": the picture name shown after an answer or a matched pair.
window.signName = (letter) => window.ALPHABET.find(a => a.letter === letter)?.name || "";

// Memory-match board: `pairs` letters with distinct glyphs (C/K, E/I, F/V and
// O/U/W share a glyph, so two of them on one board would be indistinguishable).
window.makeMatchBoard = function(pairs) {
  const seen = new Set();
  // For a shared sign, use the letter the flashcards teach (reed I, basket K), so the two games agree.
  const taught = (a) => window.PRACTICE_DECK.find(c => c.glyph === a.glyph)?.answer || a.letter;
  const pool = shuffled(window.ALPHABET).filter(a => a.letter === taught(a)).filter(a => !seen.has(a.glyph) && seen.add(a.glyph)).slice(0, pairs);
  const tiles = [];
  pool.forEach((a, i) => { tiles.push({ pairId: i, kind: "glyph", value: a.glyph }); tiles.push({ pairId: i, kind: "letter", value: a.letter }); });
  return shuffled(tiles);
};

function shuffled(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

window.getDailyGlyph = function() {
  const now = new Date();
  const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  return window.DAILY_GLYPHS[dayOfYear % window.DAILY_GLYPHS.length];
};
