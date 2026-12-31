// Checks for the shared glyph data and translation engine in data.js.
// Run with `npm test` (Node's built-in test runner, no dependencies).
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const window = {};
vm.runInNewContext(fs.readFileSync(path.join(root, "data.js"), "utf8"), { window });
const { ALPHABET, DIGRAPHS, WORD_GLYPHS, PHARAOHS, LESSONS, PRACTICE_DECK, DAILY_GLYPHS } = window;

const toGlyphs = (s) => window.translateToGlyphs(s).map(t => t.glyph).join("");
const isHieroglyph = (ch) => /^[\u{13000}-\u{1342F}]$/u.test(ch);

test("every sign in the data is a real Egyptian hieroglyph code point", () => {
  const sets = [
    ...ALPHABET.map(a => [a.letter, a.glyph]),
    ...DIGRAPHS.map(d => [d.seq, d.glyph]),
    ...WORD_GLYPHS.map(w => [w.word, w.glyph]),
    ...PHARAOHS.map(p => [p.name, p.glyph]),
    ...PRACTICE_DECK.map(c => ["flashcard " + c.answer, c.glyph]),
    ...DAILY_GLYPHS.map(d => [d.name, d.glyph]),
    ...LESSONS.map(l => ["lesson " + l.id, l.icon]),
  ];
  for (const [label, glyph] of sets) {
    for (const ch of Array.from(glyph)) assert.ok(isHieroglyph(ch), `${label}: ${JSON.stringify(ch)} is not a hieroglyph`);
  }
});

test("alphabet covers A–Z exactly once", () => {
  assert.deepEqual(ALPHABET.map(a => a.letter).join(""), "ABCDEFGHIJKLMNOPQRSTUVWXYZ");
});

test("sacred words are unique", () => {
  const words = WORD_GLYPHS.map(w => w.word);
  assert.equal(new Set(words).size, words.length);
});

test("known spellings use the right signs", () => {
  const glyphOf = (l) => ALPHABET.find(a => a.letter === l).glyph;
  assert.equal(glyphOf("Q"), "𓈎", "Q is the sandy hill slope N29");
  assert.equal(DAILY_GLYPHS.find(d => d.name === "Per").glyph, "𓉐", "per (house) is O1");
  assert.equal(PHARAOHS.find(p => p.name === "Khufu").glyph, "𓐍𓅱𓆑𓅱");
  assert.equal(PHARAOHS.find(p => p.name === "Thutmose III").glyph, "𓅝𓄟𓋴");
});

test("English → glyphs", () => {
  assert.equal(toGlyphs("ankh"), "𓋹", "sacred words win over spelling");
  assert.equal(toGlyphs("cat"), "𓎡𓄿𓏏");
  assert.equal(toGlyphs("ship"), "𓈙𓇋𓊪", "SH digraph");
  assert.equal(toGlyphs("I was here"), "𓇋 𓅱𓄿𓋴 𓉔𓇋𓂋𓇋", "everyday 'was' is spelled out, not the sceptre");
  assert.equal(toGlyphs("José"), toGlyphs("Jose"), "accents are dropped, not passed through");
  assert.equal(toGlyphs("Zoë"), "𓊃𓅱𓇋");
  assert.equal(toGlyphs("Mike_1"), "𓅓𓇋𓎡𓇋_𓏺", "underscore is punctuation, not an unknown sign");
});

test("CH reads as K where English says it hard", () => {
  const K = "𓎡", TJ = "𓍿";
  for (const w of ["Chris", "Chloe", "Christina", "Michael", "school", "echo", "chemistry", "stomachs"]) {
    const signs = Array.from(toGlyphs(w));
    assert.ok(signs.includes(K) && !signs.includes(TJ), `${w} uses the basket (K), not the rope`);
  }
  for (const w of ["church", "Charles", "chair", "much"]) {
    assert.ok(Array.from(toGlyphs(w)).includes(TJ), `${w} keeps the CH rope`);
  }
  const tok = window.translateToGlyphs("Chris")[0];
  assert.equal(tok.letter, "K", "the token says which letter to speak");
});

test("glyphs → English", () => {
  const back = window.translateFromGlyphs;
  assert.equal(back("𓎡𓄿𓏏"), "cat", "𓏏 reads as T, not 'bread'");
  assert.equal(back("𓂋𓄿"), "ra", "𓂋 reads as R, not 'mouth'");
  assert.equal(back(toGlyphs("pharaoh")), "pharaoh", "multi-glyph words match first");
  assert.equal(back(toGlyphs("egypt")), "egypt");
  assert.equal(back(toGlyphs("queen")), "queen");
  assert.equal(back(""), "");
  assert.equal(back(toGlyphs("ankh-ra")), "ankh-ra", "no stray spaces around hyphens");
  assert.equal(back(toGlyphs("pharaoh-king")), "pharaoh-king");
  assert.equal(back(toGlyphs("ankh ra")), "ankh ra");
  assert.equal(back(toGlyphs("sun, star!")), "ra, star!");
});

test("signs with several letters decode to real words", () => {
  const roundTrip = (s) => window.translateFromGlyphs(toGlyphs(s));
  for (const s of ["you were wow", "i was here", "thanks for the fish", "the quick fox", "kick the ball", "now go"]) {
    assert.equal(roundTrip(s), s);
  }
  assert.equal(window.translateFromGlyphs("𓅱"), "w", "a lone quail chick at a word start reads as W");
});

test("every flashcard has exactly one correct option", () => {
  for (const card of PRACTICE_DECK) {
    assert.ok(card.options.includes(card.answer), `${card.answer} missing from its own options`);
    const correct = card.options.filter(o => ALPHABET.find(a => a.letter === o)?.glyph === card.glyph);
    assert.equal(correct.join(","), card.answer, `card ${card.glyph}: options ${card.options} share its sign`);
  }
});

test("memory-match boards never repeat a sign", () => {
  for (let run = 0; run < 200; run++) {
    const tiles = window.makeMatchBoard(8);
    const glyphs = tiles.filter(t => t.kind === "glyph").map(t => t.value);
    assert.equal(glyphs.length, 8);
    assert.equal(new Set(glyphs).size, 8);
  }
});

test("lessons are numbered 1..n and every block type is one the apps render", () => {
  assert.equal(LESSONS.map(l => l.id).join(), LESSONS.map((_, i) => i + 1).join());
  const known = new Set(["p", "tip", "showcase", "glyphCard", "link"]);
  for (const l of LESSONS) for (const b of l.content) assert.ok(known.has(b.type), `lesson ${l.id}: unknown block ${b.type}`);
  const links = LESSONS.flatMap(l => l.content).filter(b => b.type === "link");
  assert.ok(links.some(b => b.href.startsWith("https://highviewone.github.io/EgyptianMath/")), "the numerals lesson links to Temple of Numbers");
  for (const b of links) {
    assert.match(b.href, /^https:\/\//);
    assert.ok(b.title && b.text && isHieroglyph(b.glyph));
  }
  const src = (f) => fs.readFileSync(path.join(root, "src", f), "utf8");
  for (const f of ["desktop.jsx", "mobile.jsx"]) assert.ok(/type === "link"/.test(src(f)), `${f} renders link blocks`);
});

test("both pages load data.js and their compiled bundle", () => {
  for (const [html, bundle] of [["index.html", "dist/desktop.js"], ["Medu Mobile.html", "dist/mobile.js"]]) {
    const src = fs.readFileSync(path.join(root, html), "utf8");
    assert.match(src, /<script src="data\.js"><\/script>/, `${html} loads data.js`);
    assert.ok(src.includes(`<script src="${bundle}"></script>`), `${html} loads ${bundle}`);
    assert.ok(fs.existsSync(path.join(root, bundle)), `${bundle} exists — run npm run build`);
    assert.doesNotMatch(src, /text\/babel|babel\.min\.js/, `${html} no longer needs Babel in the browser`);
  }
});

test("offline cache lists only files that exist, including every page script", () => {
  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  const own = JSON.parse(sw.match(/const OWN_FILES = (\[[\s\S]*?\]);/)[1].replace(/,\s*\]/, "]"));
  for (const f of own) {
    if (f === "./") continue;
    assert.ok(fs.existsSync(path.join(root, decodeURIComponent(f))), `sw.js caches missing file ${f}`);
  }
  for (const html of ["index.html", "Medu Mobile.html"]) {
    const src = fs.readFileSync(path.join(root, html), "utf8");
    for (const [, s] of src.matchAll(/<script src="([^"]+)"/g)) {
      assert.ok(own.includes(s) || sw.includes(s), `${html} loads ${s} but sw.js doesn't cache it`);
    }
  }
});

test("pharaoh dates all say whether they are a reign or a queenship", () => {
  for (const p of PHARAOHS) assert.match(p.dates, /^(Reigned|Queen) /, p.name);
});

test("numbers become Egyptian numerals and decode back", () => {
  assert.equal(toGlyphs("2026"), "𓆼𓆼𓎆𓎆𓏺𓏺𓏺𓏺𓏺𓏺", "largest signs first, each repeated");
  assert.equal(toGlyphs("1,000,000"), "𓁨", "thousands separators don't split the number");
  assert.equal(toGlyphs("1,2,3"), "𓏺,𓏺𓏺,𓏺𓏺𓏺", "a plain list keeps its commas");
  assert.equal(toGlyphs("0"), "0", "no zero sign, so zero stays a digit");
  assert.equal(toGlyphs("12345678"), "12345678", "past 9,999,999 stays digits");
  const back = (s) => window.translateFromGlyphs(toGlyphs(s));
  for (const s of ["2026", "year 1922", "mike1", "ankh 3", "9999999", "7 cats"]) assert.equal(back(s), s);
  assert.equal(window.translateFromGlyphs("𓏺𓏺𓎆"), "12", "order doesn't change the value");
  assert.equal(window.translateFromGlyphs("𓆼𓆼𓍢𓎆𓎆𓎆𓏤𓏤𓏤𓏤𓏤"), "2135", "Temple of Numbers' 𓏤 stroke counts as 1");
  const tok = window.translateToGlyphs("100")[0];
  assert.equal(tok.type, "num");
  assert.equal(tok.char, "100");
  for (const n of window.NUMERALS) assert.ok(isHieroglyph(n.glyph), n.name);
});

test("flashcards shuffle their options and keep the right answer", () => {
  const spots = new Set();
  for (let round = 0; round < 40; round++) {
    const deck = window.makeFlashDeck();
    assert.equal(deck.length, PRACTICE_DECK.length);
    for (const card of deck) {
      const original = PRACTICE_DECK.find(c => c.glyph === card.glyph);
      assert.equal([...card.options].sort().join(), [...original.options].sort().join());
      assert.equal(card.answer, original.answer);
      spots.add(card.options.indexOf(card.answer));
    }
  }
  assert.equal(spots.size, 4, "the answer should turn up in every position");
});

test("CH follows the word's ending, and digits don't make it hard", () => {
  const ch = (w) => window.translateToGlyphs(w).find(t => t.char === "ch");
  for (const w of ["aches", "aching", "archived", "Nicholas", "Michaela", "Zach", "Christmas", "technology", "school", "Chloe", "Fuchs",
    "stomachache", "monarchy", "architecture", "mechanical", "psychologist", "orchestrated", "alchemist", "headache", "scheme", "Archimedes", "Zachariah", "archangel"])
    assert.equal(ch(w).letter, "K", w);
  for (const w of ["arching", "beach2", "enrichment", "Richmond", "richly", "watchman", "Richard", "Charles", "matches", "Rachel", "Rachael",
    "mischief", "discharge", "eschew", "lunchtime", "archway", "archduke", "beachfront", "beechnut", "archbishop", "Apache", "Churchill"])
    assert.equal(ch(w).type, "digraph", w);
});

test("letters like Ł and Ø get signs; emoji and other scripts stay whole", () => {
  assert.equal(toGlyphs("Łukasz"), toGlyphs("Lukasz"));
  assert.equal(toGlyphs("Søren"), toGlyphs("Soren"));
  assert.equal(toGlyphs("José"), toGlyphs("Jose"));
  for (const s of ["😀", "👍🏽", "🇪🇬"]) assert.equal(window.translateToGlyphs(s).map(t => t.char).join("|"), s);
  assert.equal(toGlyphs("민지"), "민지");
  assert.equal(toGlyphs("Νίκος"), "Νίκος");
  assert.equal(toGlyphs("Иван"), "Иван");
});

test("German SCH names start with the SH sign", () => {
  for (const w of ["Schmidt", "Schneider", "Schwartz"]) assert.equal(window.translateToGlyphs(w)[0].glyph, toGlyphs("sh"), w);
});

test("decimals and leading zeros stay as digits", () => {
  for (const s of ["3.14", "0.5", "007"]) assert.equal(toGlyphs(s), s);
  assert.equal(toGlyphs("Room 3."), toGlyphs("Room 3") + ".");
});

test("memory match uses the letter the flashcards teach for a shared sign", () => {
  for (let round = 0; round < 60; round++) {
    const tiles = window.makeMatchBoard(8);
    assert.equal(tiles.length, 16);
    for (const g of tiles.filter(t => t.kind === "glyph")) {
      const letter = tiles.find(t => t.kind === "letter" && t.pairId === g.pairId).value;
      const card = PRACTICE_DECK.find(c => c.glyph === g.value);
      if (card) assert.equal(letter, card.answer);
    }
  }
});

test("every lesson has a question with one right answer, built from real signs", () => {
  assert.deepEqual(Object.keys(window.LESSON_QUESTIONS).map(Number), Array.from(LESSONS, l => l.id));
  for (const l of LESSONS) {
    const q = window.LESSON_QUESTIONS[l.id];
    assert.ok(q.ask.endsWith("?") && q.why, `lesson ${l.id}`);
    assert.equal(new Set(q.options.map(o => o.glyph)).size, 3);
    for (const o of q.options) assert.ok(isHieroglyph(o.glyph) && o.name);
    // The lesson itself must show the sign it asks about.
    assert.ok(JSON.stringify(l.content).includes(q.options[0].glyph), `lesson ${l.id} never shows its answer`);
    const shown = window.lessonOptions(l.id);
    assert.equal(shown.filter(o => o.correct).length, 1);
    if (q.inOrder) assert.equal(shown[0].glyph, q.options[0].glyph);
  }
});
