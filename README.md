![MEDU Banner](https://capsule-render.vercel.app/api?type=waving&color=0E0A05,251B0F,8C6A2A,D4A24C&height=200&section=header&text=𓂀%20MEDU&fontSize=80&fontColor=D4A24C&animation=fadeIn&fontAlignY=42&desc=Words%20of%20the%20Gods%20%E2%80%94%20Spell%20English%20in%20Egyptian%20Hieroglyphs&descAlignY=68&descAlign=50&descSize=16)

<div align="center">

[![GitHub Pages](https://img.shields.io/github/deployments/HighviewOne/EgyptianHieroglyphsTranslator/github-pages?label=live%20app&color=D4A24C&logo=github&logoColor=white)](https://highviewone.github.io/EgyptianHieroglyphsTranslator/)
[![Last Commit](https://img.shields.io/github/last-commit/HighviewOne/EgyptianHieroglyphsTranslator?color=8C6A2A&label=last%20update)](https://github.com/HighviewOne/EgyptianHieroglyphsTranslator/commits/main)
[![Repo Size](https://img.shields.io/github/repo-size/HighviewOne/EgyptianHieroglyphsTranslator?color=251B0F&label=size)](https://github.com/HighviewOne/EgyptianHieroglyphsTranslator)
[![License: MIT](https://img.shields.io/badge/license-MIT-E8C36E)](LICENSE)

**[🏛 Launch Desktop App](https://highviewone.github.io/EgyptianHieroglyphsTranslator/) · [📱 Launch Mobile App](https://highviewone.github.io/EgyptianHieroglyphsTranslator/Medu%20Mobile.html)**

</div>

---

## What is MEDU?

**MEDU** (𓅓𓂧𓅱) means *"words"* in Ancient Egyptian — the root of *Medu Netjer*, "words of the gods," the name Egyptians gave their hieroglyphic script.

This app lets you spell English words in hieroglyphs, learn the alphabet, build your name in a royal cartouche, study the pharaohs, and practice with flashcards — all styled like a tomb wall.

> **Spelling, not translation.** MEDU writes English *sounds* with hieroglyph signs — the same trick Ptolemaic scribes used for foreign names like Cleopatra. It does not translate English into the ancient Egyptian language, which had its own words and grammar. A handful of common words (ankh, nefer, pharaoh…) use their Egyptian word-signs or symbols instead — EYE, for example, gives the Eye of Horus 𓂀.

---

## Features

### 🖥 Desktop (`index.html`)

| Tab | What you can do |
|---|---|
| 𓂀 **Spell** | Type English → see it spelled in animated hieroglyphs. Tap any glyph for its name. Read hieroglyphs back → English. Speak aloud. Copy to clipboard. |
| 𓄿 **Alphabet** | 26 tiles, one per English letter, showing the sign MEDU uses for it. Tap to hear the sound and see full detail. |
| 𓏣 **Cartouche** | Generate your name inside a royal oval, just like the pharaohs. Save as PNG or print. |
| 𓏠 **Lessons** | 7 short lessons, from "What is a hieroglyph?" to Egyptian numbers, each ending with a tap-the-sign question. Progress saved automatically. |
| 𓉐 **Pharaohs** | 8 legendary rulers with their cartouche glyphs and full bio cards. |
| 𓆣 **Practice** | Flashcards with streak counter + a 4×4 memory-match card game. |

### 📱 Mobile (`Medu Mobile.html`)

A touch-first version with four tabs and bottom sheets. On a phone it fills the screen like a native app; on a bigger screen it's shown inside an iPhone mockup.

### 📲 Install it

Both pages can be installed like an app and work offline after your first visit. On iPhone: Share → **Add to Home Screen**. On Android or desktop Chrome/Edge: the **Install** option in the browser menu or address bar. Lesson progress is shared between the desktop and mobile pages.

---

## How It Works

No server needed — open either HTML file directly in any browser. The app code is precompiled, so pages load fast with no in-browser compiling.

- **React 18** (production build) with JSX precompiled by **esbuild**
- **Unicode hieroglyphs** from the U+13000–U+1342F block
- **Noto Sans Egyptian Hieroglyphs** font, cached for offline use, so every sign renders
- Spelling engine: whole-word sacred glyph lookup → digraph scan → letter-by-letter fallback; reading back uses longest-match
- Progress persists in `localStorage`

---

## Sacred Words

MEDU writes 25 words with their own Egyptian signs instead of spelling them letter by letter:

𓋹 ANKH · 𓉐𓉻 PHARAOH · 𓆎𓅓𓏏𓊖 EGYPT · 𓇳 RA · 𓂀 EYE · 𓅃 FALCON · 𓄤 NEFER · 𓊵 HOTEP · 𓈗 WATER · 𓋞 GOLD · *…and more*

---

## Design

Inspired by tomb-wall carvings — deep midnight background, gold accents, and the Cinzel display font, with a `glyphCarveIn` reveal animation on every result.

| Token | Hex | Role |
|---|---|---|
| `--bg-deep` | `#0E0A05` | Deep midnight background |
| `--gold` | `#D4A24C` | Warm sarcophagus gold |
| `--papyrus` | `#F4E8C8` | Papyrus cream text |

---

## Run Locally

```bash
git clone https://github.com/HighviewOne/EgyptianHieroglyphsTranslator.git
cd EgyptianHieroglyphsTranslator
open index.html          # desktop
open "Medu Mobile.html"  # mobile app
```

No install needed just to use it — just open and learn.

Offline mode and install-as-app only work when the pages are served over http(s), not opened as files. To try them locally, run `python3 -m http.server` in the folder and open http://localhost:8000/.

## Project Layout

| Path | What it is |
|---|---|
| `data.js` | Glyph data + spelling engine, shared by both pages |
| `src/desktop.jsx`, `src/mobile.jsx` | App code for each page (edit these) |
| `src/shared.jsx` | Helpers both apps use (dialogs, speech) |
| `dist/` | Compiled app code the pages load — generated, don't edit |
| `vendor/` | React 18.3.1, served from this site so offline mode always has it |
| `tests/` | Checks for the data and speller |
| `sw.js`, `manifest*.webmanifest`, `icons/` | Offline support and install-as-app |

## Making Changes

```bash
npm install        # once
npm run build      # after editing anything in src/ — then commit dist/ too
npm test           # data + speller checks
```

`data.js`, the HTML and CSS need no build. If you add a new file that the pages load, add it to `OWN_FILES` in `sw.js` (a test checks this). CI runs the tests and fails if `dist/` wasn't rebuilt after a `src/` change.

---

![Footer](https://capsule-render.vercel.app/api?type=waving&color=0E0A05,251B0F,8C6A2A,D4A24C&height=100&section=footer)

*Built with ♥ for young explorers of ancient worlds.*
