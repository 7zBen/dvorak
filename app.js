const $ = (id) => document.getElementById(id);
const paths = {
  keyboard:
    "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  chart: "M5 20V11M12 20V4M19 20V8",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17h.01",
  sound: "M11 4 5 9H2v6h3l6 5zM15 9q3 3 0 6M18 5q7 7 0 14",
  mute: "M11 4 5 9H2v6h3l6 5zM16 10l5 5m0-5-5 5",
  gear: "M10 2h4l.7 2.5 2 .9 2.5-.8 2.1 3.6-1.8 2v3.6l1.8 2-2.1 3.6-2.5-.8-2 .9L14 22h-4l-.7-2.5-2-.9-2.5.8-2.1-3.6 1.8-2v-3.6l-1.8-2 2.1-3.6 2.5.8 2-.9zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",
  down: "M6 9l6 6 6-6",
  speed: "M3 18a10 10 0 1 1 18 0zM12 14l5-6",
  target:
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.01",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2",
  hand: "M6 13V6a1.75 1.75 0 0 1 3.5 0v5-7a1.75 1.75 0 0 1 3.5 0v7-5a1.75 1.75 0 0 1 3.5 0v6-3a1.75 1.75 0 0 1 3.5 0v6a7 7 0 0 1-13 4l-5-7q-.5-3 2-2z",
  restart: "M3 11a9 9 0 1 1 2 7M3 5v6h6",
  bulb: "M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4zM10 21h4",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  close: "M6 6l12 12M6 18 18 6",
};
const icon = (name) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
document
  .querySelectorAll("[data-i]")
  .forEach((i) => (i.innerHTML = icon(i.dataset.i)));

const lessons = [
  [
    "Home row",
    "AOEUI DHTNS",
    "the and that an as it is in on to at a he she so do no has had this then these those out into one none ten nine sun sea sand hand seat heat hat tie ant east",
  ],
  [
    "Hand rhythm",
    "Alternating hands",
    "an on it is as at to in no so do us oh ha hi he see sea sat sit set hot hit hut hen tin tan net not dot did dad end send sent stone sound stand",
  ],
  [
    "Top row",
    "Y F G",
    "you yes yet day they say stay toy any eyes fit fog fast fish feet find food often going song night thing again good get guide",
  ],
  [
    "Right reach",
    "C R L",
    "can each catch clear clean call carry care cold city car run red right rain read real rest round road long light line late little learn let all only close story",
  ],
  [
    "Left reach",
    "P J K",
    "people paper pen plan play open stop place step sleep point just join joke jar joy jet key keep kind take look like think knee",
  ],
  [
    "Lower row",
    "M W V",
    "more most made time make home room small move warm water window work world well write when where way wave very voice have live give over every never even",
  ],
  [
    "Outer keys",
    "B X Q Z",
    "book back bring blue body best build above both box next six mix extra text quiet quite quick equal question zoo zero size lazy zip frozen quiz",
  ],
  [
    "Word flow",
    "All letters",
    "the quick brown fox jumps over the lazy dog a quiet breeze moves through the trees while we walk home from the market and talk about our next trip",
  ],
  [
    "Punctuation",
    ", . ’ ;",
    "it's time to rest, then try again. don't look down; let your fingers find the keys. slow, steady strokes build a smooth rhythm.",
  ],
  [
    "Capitals",
    "Shift",
    "Take a deep breath. Keep your wrists relaxed and your eyes on the screen. Can you type this line at a steady pace? Yes, you can!",
  ],
  [
    "Numbers",
    "0–9",
    "12 34 56 78 90 2026 1984 365 247 58 60 123 456 789 0 10 20 30 40 50 60 70 80 90 100",
  ],
  [
    "Symbols",
    "Special keys",
    'one-two a/b 2+2=4 50% $10 #1 @home (yes) "hello" [abc] a_b 3:00 x*y 5>2 1<3 a&b {key} ^ | ~ ` \\',
  ],
  [
    "Speed run",
    "Common words",
    "the of and to a in is you that it he was for on are as with his they at be this have from or one had by word but what some we can out other were all there when up use your how said an each she which do their time if will way about many then them would write like so these her long make thing see him two has look more day could go come did number sound no most people",
  ],
  [
    "Real text",
    "Mixed practice",
    'On the first day of spring, Mia took the 8:15 train to the coast. She packed a notebook, two apples and a map. By noon she could see the bright blue sea. "Where next?" she asked. A small sign pointed west, toward a quiet beach just 3 miles away.',
  ],
  ["Key review", "Personalized", ""],
];
// Keep stored lesson IDs stable even when the visible course is shorter.
// Choose once per load so rotating a phone cannot change an active lesson.
const mobile =
  matchMedia("(pointer: coarse)").matches ||
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
const course = lessons
  .map(([name, focus, sample], id) => {
    if (mobile && name === "Punctuation") {
      focus = ", . ’";
      sample =
        "it's time to rest, then try again. don't rush, just take it slowly. a little practice each day makes a difference.";
    }
    if (mobile && name === "Real text") {
      sample =
        "On the first day of spring, Mia took the early train to the coast. She packed a notebook, two apples and a map. By noon she could see the bright blue sea. Where should she go next? A sign pointed to a quiet beach just three miles away.";
    }
    return { id, name, focus, sample };
  })
  .filter(({ name }) => !mobile || !["Numbers", "Symbols"].includes(name));

const storageKey = "dvorak.trainer.v1";
let state = {
  lesson: 0,
  results: [],
  misses: {},
  sound: false,
  simulate: false,
  hints: true,
  showKeyboard: true,
  theme: "auto",
  layout: "uk",
};
let persistent = true;
try {
  Object.assign(state, JSON.parse(localStorage.getItem(storageKey)));
} catch {
  persistent = false;
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    persistent = false;
  }
}
const dialog = document.querySelector("dialog");
const codes = [
  "Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal",
  "KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Backslash",
  "KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote",
  "KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash",
];
const input = $("typing");
const fingers = ["pinky", "ring", "middle", "index", "index"];
const physical = new Map();
const hints = new Map();
const targets = new Map();
function configureLayout() {
  const uk = state.layout === "uk";
  $("layoutName").textContent = uk ? "UK Dvorak" : "US Dvorak";
  physical.clear();
  hints.clear();
  targets.clear();
  // UK ISO moves backslash to the extra key beside left Shift.
  const rows = [
    ["`1234567890[]", uk ? '¬!"£$%^&*(){}' : "~!@#$%^&*(){}", -1],
    [
      "',.pyfgcrl/=" + (uk ? "#" : "\\"),
      (uk ? "@" : '"') + "<>PYFGCRL?+" + (uk ? "~" : "|"),
      0,
    ],
    ["aoeuidhtns-", "AOEUIDHTNS_", 0],
    [";qjkxbmwvz", ":QJKXBMWVZ", 0],
  ];
  function register(code, base, upper, n) {
    const hand = n < 5 ? "Left" : "Right";
    const finger = fingers[Math.max(0, Math.min(n, 9 - n))];
    physical.set(code, { base, upper, finger });
    targets.set(base, { code });
    targets.set(upper, { code, shift: n < 5 ? "ShiftRight" : "ShiftLeft" });
    const hint = hand + " " + finger + " finger";
    hints.set(base, hint);
    hints.set(
      upper,
      (n < 5 ? "Right" : "Left") + " Shift + " + hint.toLowerCase(),
    );
  }
  rows.forEach(([base, upper, offset], r) => {
    codes[r]
      .split(" ")
      .forEach((code, i) => register(code, base[i], upper[i], i + offset));
  });
  if (uk) register("IntlBackslash", "\\", "|", 0);
  hints.set(" ", "Either thumb");
  targets.set(" ", { code: "Space" });
  buildKeyboard();
}

// The reference uses the same physical codes as simulation. It never emits input.
const keycaps = new Map();
function buildKeyboard() {
  const guide = $("keyboardGuide");
  guide.hidden = mobile || !state.showKeyboard;
  keycaps.clear();
  $("board").replaceChildren();
  if (guide.hidden) return;

  const uk = state.layout === "uk";
  const qwerty = [
    "`1234567890-=",
    "qwertyuiop[]" + (uk ? "#" : "\\"),
    "asdfghjkl;'",
    "zxcvbnm,./",
  ];
  const labels = new Map([["IntlBackslash", "\\"]]);
  const rows = codes.map((row, i) => {
    const keys = row.split(" ");
    keys.forEach((code, j) => labels.set(code, qwerty[i][j].toUpperCase()));
    return keys;
  });
  if (uk) rows[2].push(rows[1].pop());

  function row() {
    const el = document.createElement("div");
    el.className = "row";
    $("board").append(el);
    return el;
  }
  const pinkyKeys = new Set([
    "CapsLock", "Tab", "ShiftLeft", "ShiftRight", "Backspace", "Enter", "EnterTop",
  ]);
  function cap(parent, code, width = 1, label = code) {
    const el = document.createElement("span");
    const key = physical.get(code);
    el.className = "key " + (key ? key.finger : "mod");
    if (pinkyKeys.has(code)) el.classList.add("pinky");
    if (code === "Space") el.classList.add("thumb");
    el.style.flex = width + " 1 0";
    el.textContent = key ? key.base.toUpperCase() : label;
    if (key && state.simulate) el.dataset.qwerty = labels.get(code);
    if (code === "KeyF" || code === "KeyJ") el.classList.add("bump");
    parent.append(el);
    keycaps.set(code, el);
  }
  const numbers = row();
  rows[0].forEach((code) => cap(numbers, code));
  cap(numbers, "Backspace", 2, "⌫");
  const top = row();
  cap(top, "Tab", 1.5);
  rows[1].forEach((code) => cap(top, code, code === "Backslash" ? 1.5 : 1));
  if (uk) cap(top, "EnterTop", 1.5, "");
  const home = row();
  cap(home, "CapsLock", 1.75, "Caps");
  rows[2].forEach((code) => cap(home, code));
  cap(home, "Enter", uk ? 1.25 : 2.25);
  if (uk) {
    keycaps.get("EnterTop").classList.add("enterTop");
    keycaps.get("Enter").classList.add("enterBottom");
  }
  const lower = row();
  cap(lower, "ShiftLeft", uk ? 1.25 : 2.25, "Shift");
  if (uk) cap(lower, "IntlBackslash");
  rows[3].forEach((code) => cap(lower, code));
  cap(lower, "ShiftRight", 2.75, "Shift");
  const bottom = row();
  for (const label of [
    "Ctrl",
    "Fn",
    "Alt",
    "Space",
    uk ? "AltGr" : "Alt",
    "Menu",
    "Ctrl",
  ]) {
    cap(bottom, label, label === "Space" ? 7.5 : 1.25);
  }
}
function highlightKey(ch) {
  if (!keycaps.size) return;
  for (const cap of $("board").querySelectorAll(".active")) {
    cap.classList.remove("active");
    if (cap.dataset.base) cap.textContent = cap.dataset.base;
  }
  const target = targets.get(ch);
  if (!target) return;
  const cap = keycaps.get(target.code);
  cap.classList.add("active");
  if (target.shift) {
    keycaps.get(target.shift).classList.add("active");
    cap.dataset.base = cap.textContent;
    cap.textContent = ch;
  }
}
function sampleFor({ sample }) {
  return state.layout === "uk" ? sample.replace("$10", "£10 $5") : sample;
}
configureLayout();
let text, chars, pos, errors, elapsed, last, finished, sessionMisses;
const pad = (n) => String(n).padStart(2, "0");
function weakKeys() {
  const available = new Set(course.map(sampleFor).join(" "));
  return Object.keys(state.misses)
    .filter((k) => state.misses[k] > 0 && available.has(k))
    .sort((a, b) => state.misses[b] - state.misses[a])
    .slice(0, 5);
}
function review() {
  const weak = weakKeys();
  if (!weak.length) return lessons[0][2];
  const pool = course.flatMap((lesson) => sampleFor(lesson).split(" "));
  return Array.from({ length: 25 }, (_, i) => {
    const ch = weak[i % weak.length];
    const choices = pool.filter((w) => w.includes(ch));
    return choices[Math.floor(Math.random() * choices.length)] || ch;
  }).join(" ");
}
function start(index = state.lesson, repeat = false) {
  // A saved Numbers or Symbols session resumes at Speed run on mobile.
  const lesson = course.find(({ id }) => id >= index) ?? course[0];
  state.lesson = lesson.id;
  save();
  $("title").textContent = lesson.name;
  $("label").textContent = "Lesson " + pad(course.indexOf(lesson) + 1);
  if (!repeat) text = sampleFor(lesson) || review();
  pos = errors = elapsed = last = 0;
  finished = false;
  sessionMisses = {};
  input.value = "";
  chars = [...text].map((ch) => {
    const span = document.createElement("span");
    span.textContent = ch;
    return span;
  });
  $("words").replaceChildren(...chars);
  $("exercise").scrollTop = 0;
  refresh();
  stats();
}
function refresh(wrong = false) {
  $("meter").style.width = (pos / text.length) * 100 + "%";
  highlightKey(text[pos]);
  if (pos === text.length) return;
  chars[pos].className = wrong ? "current error" : "current";
  const ch = text[pos];
  const box = $("exercise");
  const y =
    chars[pos].getBoundingClientRect().top - box.getBoundingClientRect().top;
  const line = parseFloat(getComputedStyle(box).lineHeight);
  if (y < 0 || y + chars[pos].offsetHeight > box.clientHeight + 1) {
    box.scrollTop += Math.round(y - line * 1.15);
  }
  const target = ch === " " ? "Space" : ch;
  $("mobileCue").textContent = wrong
    ? "Try " + target + " again"
    : pos + " / " + text.length + " characters";
  const hint = state.hints
    ? hints.get(ch) || "Use your device keyboard"
    : "Keep a steady rhythm";
  const qwerty = keycaps.get(targets.get(ch)?.code)?.dataset.qwerty;
  $("cue").textContent =
    (wrong ? "Try " + target + " again · " : "") +
    hint +
    (!mobile && state.simulate ? " · QWERTY " + (qwerty || "mode") : "");
}
function stats() {
  const sec = Math.floor(elapsed / 1000);
  $("time").textContent = Math.floor(sec / 60) + ":" + pad(sec % 60);
  $("wpm").textContent =
    elapsed >= 1000 ? Math.round((pos * 12000) / elapsed) : 0;
  $("accuracy").textContent =
    (pos + errors ? Math.round((100 * pos) / (pos + errors)) : 100) + "%";
}
function tick() {
  if (!last) return;
  const now = performance.now();
  elapsed += now - last;
  last = now;
  stats();
}
setInterval(tick, 250);
function pause() {
  tick();
  last = 0;
}
window.addEventListener("blur", pause);
document.addEventListener("visibilitychange", pause);
// iOS can shrink only the visual viewport when the native keyboard opens.
const viewport = window.visualViewport;
const card = document.querySelector(".card");
function fitPractice() {
  const height = viewport?.height ?? innerHeight;
  const focused = document.activeElement === input;
  // Leave room to scroll when the keyboard overlays the layout viewport.
  $("trainer").style.paddingBottom =
    focused && height < innerHeight ? innerHeight - height + "px" : "";
  document.body.classList.toggle("compactTyping", focused && height < 420);
  if ($("trainer").hidden || finished) return;
  refresh(chars[pos].classList.contains("error"));
  if (!focused || (viewport && viewport.scale > 1)) return;
  const top = viewport?.offsetTop ?? 0;
  const rect = card.getBoundingClientRect();
  const bottom = top + height - 12;
  if (rect.bottom > bottom || rect.top < top) {
    window.scrollBy(
      0,
      rect.top - top - Math.max(0, (height - rect.height) / 2),
    );
  }
}
function scheduleFit() {
  requestAnimationFrame(fitPractice);
}
window.addEventListener("resize", scheduleFit);
viewport?.addEventListener("resize", scheduleFit);
input.addEventListener("focus", scheduleFit);
input.addEventListener("blur", scheduleFit);
let audio;
function beep(ok) {
  if (!state.sound || !window.AudioContext) return;
  audio ||= new AudioContext();
  const tone = audio.createOscillator(),
    gain = audio.createGain();
  tone.frequency.value = ok ? 620 : 180;
  gain.gain.setValueAtTime(0.07, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.09);
  tone.connect(gain).connect(audio.destination);
  tone.start();
  tone.stop(audio.currentTime + 0.1);
}
function type(ch) {
  if (dialog.open || finished) return;
  tick();
  last = performance.now();
  const expected = text[pos],
    ok = expected === ch;
  beep(ok);
  if (ok) {
    chars[pos++].className = "done";
    if (state.misses[ch])
      state.misses[ch] = Math.max(0, state.misses[ch] - 0.25);
  } else {
    errors++;
    sessionMisses[expected] = (sessionMisses[expected] || 0) + 1;
    state.misses[expected] = (state.misses[expected] || 0) + 1;
  }
  stats();
  refresh(!ok);
  if (pos === text.length) complete();
}
document.addEventListener("keydown", (e) => {
  if (
    $("trainer").hidden ||
    dialog.open ||
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    e.isComposing
  )
    return;
  if (e.key === "Escape") {
    restart();
    return;
  }
  if (e.key.length !== 1) return;
  // Soft keyboards may send a placeholder keydown before the actual input.
  if (e.target === input && (!e.code || e.keyCode === 229)) return;
  if (
    e.key === " " &&
    e.target.matches("button:focus-visible,a:focus-visible") &&
    !last
  )
    return;
  e.preventDefault();
  if (e.repeat) return;
  const key = !mobile && state.simulate && physical.get(e.code);
  type(key ? (e.shiftKey ? key.upper : key.base) : e.key);
});

// Never let the device edit the scored text. Only accept individual keystrokes.
function acceptCharacter(value) {
  if (value.length === 1)
    type(value.replace(/[‘’]/g, "'").replace(/[“”]/g, '"'));
}
// Some Android keyboards compose a whole word, reporting each growing prefix.
let composition = "";
function updateComposition(value) {
  const previous = composition;
  composition = value;
  if (value.startsWith(previous)) acceptCharacter(value.slice(previous.length));
}
input.addEventListener("compositionstart", () => {
  composition = "";
});
input.addEventListener("beforeinput", (e) => {
  if (e.cancelable && e.inputType !== "insertText" && !e.isComposing)
    e.preventDefault();
});
input.addEventListener("input", (e) => {
  if (e.isComposing) {
    updateComposition(input.value);
    return;
  }
  const value = input.value;
  input.value = "";
  if (e.inputType === "insertText") acceptCharacter(e.data ?? value);
});
input.addEventListener("compositionend", (e) => {
  input.value = "";
  updateComposition(e.data || "");
  composition = "";
});
input.addEventListener("blur", pause);
$("begin").onclick = () => input.focus();
function show(title, html) {
  pause();
  $("heading").textContent = title;
  $("content").innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function select(index) {
  dialog.close();
  returnToPractice();
  start(index);
  input.focus({ preventScroll: true });
}
function restart() {
  start(state.lesson, true);
  input.focus({ preventScroll: true });
}
$("restart").onclick = restart;
$("practice").onclick = () => {
  returnToPractice();
  if (finished) restart();
  input.focus();
};
$("close").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  if (e.target !== dialog) return;
  const b = dialog.getBoundingClientRect();
  if (
    e.clientX < b.left ||
    e.clientX > b.right ||
    e.clientY < b.top ||
    e.clientY > b.bottom
  )
    dialog.close();
});
dialog.onclose = () => {
  if (finished) restart();
};
function complete() {
  pause();
  finished = true;
  const i = state.lesson;
  const result = {
    i,
    wpm: Number($("wpm").textContent),
    accuracy: parseInt($("accuracy").textContent),
    date: Date.now(),
  };
  state.results.push(result);
  save();
  const next = course.find(({ id }) => id > i) ?? course[0];
  const missed = Object.keys(sessionMisses)
    .sort((a, b) => sessionMisses[b] - sessionMisses[a])
    .slice(0, 5);
  show(
    "Lesson complete",
    `<h3>${lessons[i][0]}</h3>
    <p>${result.wpm} WPM · ${result.accuracy}% accuracy · ${$("time").textContent}</p>
    <p>${result.accuracy >= 95 ? "Great accuracy. Try keeping that rhythm in the next lesson." : "Slow down and aim for 95% accuracy before moving on."}</p>
    <p id="missed"></p><button class="primary" id="next">Next · ${next.name}</button>
    <button class="secondary" id="again">Repeat</button>${missed.length ? '<button class="secondary" id="review">Review keys</button>' : ""}`,
  );
  $("missed").textContent = missed.length
    ? "Practice these keys again — " +
      missed.map((c) => (c === " " ? "Space" : c)).join("  ")
    : "Perfect run!";
  $("next").onclick = () => select(next.id);
  $("again").onclick = () => dialog.close();
  if (missed.length) $("review").onclick = () => select(lessons.length - 1);
}
$("lessons").onclick = $("choose").onclick = () => {
  show(
    "Lessons",
    "<p>Start on the home row. Aim for 95% accuracy twice in a row before adding speed.</p>" +
      course
        .map(
          ({ name, focus, id }, i) =>
            `<button class="item" data-index="${id}"><span>${pad(i + 1)} &nbsp; ${name} ${state.results.some((r) => r.i === id && r.accuracy >= 95) ? "✓" : ""}</span><small>${focus}</small></button>`,
        )
        .join(""),
  );
  dialog
    .querySelectorAll(".item")
    .forEach((b) => (b.onclick = () => select(+b.dataset.index)));
};
$("progress").onclick = () => {
  const results = state.results;
  const best = results.reduce(
    (best, r) => (r.accuracy >= 95 ? Math.max(best, r.wpm) : best),
    0,
  );
  show(
    "Progress",
    `<p>${persistent ? "Your lesson, results and settings are saved in this browser. Clearing site data erases them." : "Storage unavailable. Results last for this visit only."}</p>
    <h3>${results.length} runs · ${best} best WPM</h3><p>Best speed counts runs with at least 95% accuracy.</p>
    <p id="weak"></p><button class="primary" id="train">${weakKeys().length ? "Review weak keys" : "Continue practice"}</button>
    <h3>Recent runs</h3>${
      results
        .slice(-10)
        .reverse()
        .map(
          (r) =>
            `<div class="item"><span>${lessons[r.i][0]}<br><small>${new Date(r.date).toLocaleDateString()}</small></span>${r.wpm} WPM · ${r.accuracy}%</div>`,
        )
        .join("") || "<p>Finish a lesson to see your results here.</p>"
    }`,
  );
  $("weak").textContent = weakKeys().length
    ? "Focus keys — " +
      weakKeys()
        .map((c) => (c === " " ? "Space" : c))
        .join("  ")
    : "";
  $("train").onclick = () => {
    if (weakKeys().length) return select(lessons.length - 1);
    dialog.close();
    $("practice").click();
  };
};
function soundIcon() {
  $("sound").innerHTML = icon(state.sound ? "sound" : "mute");
  $("sound").title = state.sound
    ? "Mute typing sounds"
    : "Enable typing sounds";
  $("sound").setAttribute("aria-label", $("sound").title);
}
$("sound").onclick = () => {
  state.sound = !state.sound;
  save();
  soundIcon();
  beep(true);
};
$("settings").onclick = () => {
  show(
    "Settings",
    `<label>Layout
    <select id="layoutChoice">
      <option value="uk">UK Dvorak</option>
      <option value="us">US Dvorak</option>
    </select>
  </label>
  <p>${mobile ? "Mobile lessons skip Numbers and Symbols. Select Dvorak in your device’s keyboard settings to change the keyboard you type on." : "This sets symbol practice and physical keyboard simulation. Choose Dvorak separately on your device."}</p>
  <label>Theme
    <select id="theme">
      <option value="auto">Automatic (device)</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  </label>
  ${mobile ? "" : `<label>Simulate Dvorak on QWERTY<input type="checkbox" id="simulate"></label>
  <p>Simulation uses physical key positions. For example, the QWERTY K key types T. Turn this off if your device already uses Dvorak.</p>
  <label>Show keyboard guide<input type="checkbox" id="showKeyboard"></label>`}
  <label class="desktopHint">Show finger hints<input type="checkbox" id="hints"></label>
  <label>Typing sounds<input type="checkbox" id="tones"></label>`,
  );
  $("layoutChoice").value = state.layout;
  $("layoutChoice").onchange = () => {
    state.layout = $("layoutChoice").value;
    configureLayout();
    save();
    if (lessons[state.lesson][0] === "Symbols") start();
    else refresh();
  };
  $("theme").value = state.theme;
  $("theme").onchange = () => {
    state.theme = $("theme").value;
    document.documentElement.style.colorScheme =
      state.theme === "auto" ? "" : state.theme;
    save();
  };
  for (const [id, field] of [
    ["simulate", "simulate"],
    ["showKeyboard", "showKeyboard"],
    ["hints", "hints"],
    ["tones", "sound"],
  ]) {
    if (!$(id)) continue;
    $(id).checked = state[field];
    $(id).onchange = () => {
      state[field] = $(id).checked;
      if (id === "simulate" || id === "showKeyboard") buildKeyboard();
      save();
      soundIcon();
      refresh();
    };
  }
};
$("layout").onclick = $("settings").onclick;
$("setup").onclick = $("settings").onclick;
$("resume").onclick = $("practice").onclick;

function renderPage() {
  const reading = location.hash === "#how-it-works";
  if (dialog.open) dialog.close();
  pause();
  $("trainer").hidden = reading;
  $("instructions").hidden = !reading;
  $("guide").removeAttribute("aria-current");
  $("practice").removeAttribute("aria-current");
  $(reading ? "guide" : "practice").setAttribute("aria-current", "page");
  document.title = reading
    ? "How it works — Learn Dvorak"
    : "Learn Dvorak — Touch typing practice";
  if (reading) $("guideTitle").focus({ preventScroll: true });
  else refresh(chars[pos]?.classList.contains("error"));
  window.scrollTo(0, 0);
}
function returnToPractice() {
  if (!$("trainer").hidden) return;
  history.pushState(null, "", location.pathname + location.search);
  renderPage();
}
window.addEventListener("hashchange", renderPage);
soundIcon();
start();
renderPage();
