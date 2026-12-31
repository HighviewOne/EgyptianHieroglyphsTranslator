// Helpers shared by desktop.jsx and mobile.jsx (bundled into each by `npm run build`).

// Dialog behaviour for modals and bottom sheets: Esc closes, focus moves into the
// dialog (the element marked data-dialog) and Tab stays inside it, and focus goes
// back to whatever opened it on close.
export function useDialog(open, onClose) {
  const closeRef = React.useRef(onClose);
  closeRef.current = onClose;
  React.useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    const dialog = () => document.querySelector("[data-dialog]");
    const raf = requestAnimationFrame(() => dialog()?.focus());
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); closeRef.current(); return; }
      if (e.key !== "Tab") return;
      const d = dialog();
      if (!d) return;
      const items = Array.from(d.querySelectorAll('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])')).filter(el => !el.disabled);
      if (!items.length) { e.preventDefault(); return; }
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === d)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      if (opener && opener.focus) opener.focus();
    };
  }, [open]);
}

export function speak(text, pitch = 0.95) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.85; u.pitch = pitch;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch {}
}

// Font size for a row of glyphs: long names (Cleopatra has 9 signs) shrink to fit `width` px.
export const fitGlyphs = (glyph, max, width) => Math.min(max, Math.floor(width / Array.from(glyph).length));

// Speech engines read "dj" or "kh" as letter names, so speak each sign's sound as a
// syllable a voice can say. Keys are the `sound` values in data.js.
const SAYABLE = {
  ah: "ah", ee: "ee", oo: "oo", b: "buh", d: "duh", f: "fuh", g: "guh", h: "huh", dj: "juh",
  k: "kuh", kh: "khuh", l: "luh", m: "muh", n: "nuh", p: "puh", q: "kuh", r: "ruh", s: "sss",
  sh: "shh", t: "tuh", tj: "chuh", w: "wuh", y: "yuh", z: "zzz",
};
export function speakSound(sound) {
  speak(SAYABLE[sound] || sound);
}

// Speak a translator token: a letter or digraph by its sound, a sacred word as the word.
export function speakToken(tok) {
  const sign = tok.type === "letter" ? window.ALPHABET.find(a => a.letter === (tok.letter || tok.char.toUpperCase()))
    : tok.type === "digraph" ? window.DIGRAPHS.find(d => d.seq === (tok.seq || tok.char.toUpperCase())) : null;
  if (sign) speakSound(sign.sound); else speak(tok.char);
}

// Completed lessons, shared by the desktop and mobile pages (same site, same storage).
// Older versions kept mobile progress under its own key; merge it in once.
const PROGRESS_KEY = "medu-completed";
function readLessonIds(key) {
  try {
    const ids = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(ids) ? ids.filter(id => window.LESSONS.some(l => l.id === id)) : [];
  } catch { return []; }
}
export function useCompletedLessons() {
  const [completed, setCompleted] = React.useState(() => {
    // Each key is read on its own, so one damaged value can't lose the other's progress.
    const merged = [...new Set([...readLessonIds(PROGRESS_KEY), ...readLessonIds("medu-mobile-completed")])];
    try {
      if (localStorage.getItem("medu-mobile-completed") !== null) {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(merged));
        localStorage.removeItem("medu-mobile-completed");
      }
    } catch {}
    return merged;
  });
  // Keep up with changes made in another tab.
  React.useEffect(() => {
    const onStorage = (e) => { if (e.key === PROGRESS_KEY || e.key === null) setCompleted(readLessonIds(PROGRESS_KEY)); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  const toggle = (id) => setCompleted(prev => {
    const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(next)); } catch {}
    return next;
  });
  return [completed, toggle];
}

// Save the cartouche SVG as a PNG. With `share`, phones that can share files get the share
// sheet (which includes "Save Image"); everything else downloads the file. Returns "saved", "shared", or false if neither happened.
export async function saveCartoucheImage(svg, name, share = false) {
  if (!svg) return false;
  // An SVG drawn as an <img> can't use the page's web fonts, so draw the shapes from the SVG
  // and paint the glyphs onto the canvas ourselves with the loaded Noto font.
  const vb = svg.viewBox.baseVal;
  const scale = Math.max(2, 1280 / vb.height);
  const texts = Array.from(svg.querySelectorAll("text"));
  const shapes = svg.cloneNode(true);
  shapes.querySelectorAll("text").forEach(t => t.remove());
  // Firefox won't draw an SVG image that has no size of its own.
  shapes.removeAttribute("style");
  shapes.setAttribute("width", vb.width);
  shapes.setAttribute("height", vb.height);
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(shapes)], { type: "image/svg+xml" }));
  const img = new Image();
  img.src = url;
  try { await img.decode(); } catch { return false; } finally { URL.revokeObjectURL(url); }
  const canvas = document.createElement("canvas");
  canvas.width = vb.width * scale;
  canvas.height = vb.height * scale;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0E0A05";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  try { await document.fonts.load(`64px "Noto Sans Egyptian Hieroglyphs"`, texts.map(t => t.textContent).join("")); } catch {}
  ctx.textAlign = "center";
  for (const t of texts) {
    const cs = getComputedStyle(t);
    ctx.font = `${parseFloat(cs.fontSize) * scale}px ${cs.fontFamily}`;
    ctx.fillStyle = t.getAttribute("fill") || "#E8C36E";
    ctx.fillText(t.textContent, Number(t.getAttribute("x")) * scale, Number(t.getAttribute("y")) * scale);
  }
  const blob = await new Promise(done => canvas.toBlob(done));
  if (!blob) return false;
  const filename = `cartouche-${name.trim().replace(/[\\/:*?"<>|]+/g, "-") || "royal"}.png`;
  if (share && navigator.canShare) {
    const files = [new File([blob], filename, { type: "image/png" })];
    if (navigator.canShare({ files })) {
      try { await navigator.share({ files }); return "shared"; }
      catch (e) { if (e.name === "AbortError") return false; } // closed the share sheet; other errors fall back to a download
    }
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  return "saved";
}

// The longest name a cartouche holds. The input stops there, so say so.
export const CARTOUCHE_MAX = 14;
export const cartoucheLimitText = (name) => name.length >= CARTOUCHE_MAX
  ? `${CARTOUCHE_MAX} letters is the most that fits` : `${name.length}/${CARTOUCHE_MAX} letters`;
// A name typed in Spell carries over to the cartouche; a longer message doesn't.
export const asCartoucheName = (text) => text.length <= CARTOUCHE_MAX ? text.toUpperCase() : "";

// The question at the end of a lesson. Wrong taps name the sign and allow another try;
// the right one calls onSolved, which unlocks "Mark complete". Give it a `key` per lesson.
export function LessonQuestion({ lessonId, onSolved }) {
  const { ask, why } = window.LESSON_QUESTIONS[lessonId];
  const [options] = React.useState(() => window.lessonOptions(lessonId));
  const [tried, setTried] = React.useState([]); // indexes tapped so far, latest last
  const last = options[tried[tried.length - 1]];
  const solved = !!last?.correct;
  const pick = (i) => {
    if (solved || tried.includes(i)) return;
    setTried([...tried, i]);
    if (options[i].correct) onSolved();
  };
  const look = (o, i) => !tried.includes(i) ? {}
    : o.correct ? { border: "1px solid var(--gold)", background: "rgba(212,162,76,0.22)" }
    : { border: "1px solid var(--terracotta)", background: "rgba(184,85,46,0.18)" };
  return (
    <section aria-labelledby="lesson-question" style={{ margin: "24px 0 8px", padding: "18px 16px", textAlign: "center", border: "1px solid var(--hairline-strong)", borderRadius: 12, background: "rgba(212,162,76,0.05)" }}>
      <h3 id="lesson-question" style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.45, color: "var(--papyrus)", marginBottom: 14 }}>{ask}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10, maxWidth: 420, margin: "0 auto" }}>
        {options.map((o, i) => (
          <button key={i} onClick={() => pick(i)} aria-label={o.name} aria-disabled={solved || tried.includes(i)}
            style={{ minHeight: 88, display: "grid", placeItems: "center", border: "1px solid var(--hairline-strong)", borderRadius: 10, background: "var(--bg-deep)", ...look(o, i) }}>
            <span className="glyph" aria-hidden="true" style={{ fontSize: 44, color: "var(--gold-bright)" }}>{o.glyph}</span>
          </button>
        ))}
      </div>
      <div role="status" style={{ minHeight: 44, display: "grid", placeItems: "center", marginTop: 10, fontSize: 14, lineHeight: 1.45, color: "var(--papyrus)" }}>
        {last && (solved ? why : `Not quite. That's the ${last.name.toLowerCase()}. Try another sign.`)}
      </div>
    </section>
  );
}
