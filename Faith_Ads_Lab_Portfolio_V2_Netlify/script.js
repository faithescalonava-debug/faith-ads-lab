/* EDIT YOUR PORTFOLIO HERE.
   Each video lives in assets/work/ as three files:
     <id>.mp4          full ad with sound (720p, volume evened to -14 LUFS)
     <id>-preview.mp4  first 4 seconds, silent, loops in the carousel
     <id>.jpg          poster frame
   To add an ad: put its three files in assets/work/ and add one entry below.
   category: "ugc", "vsl" or "story" (animation). client: "canbloom" marks CanBloom work.
*/
const CALENDLY_URL = "https://calendly.com/faith-escalona-va"; // paste your Calendly link here, e.g. "https://calendly.com/your-name/15min"

const projects = [
  { id: "c0011", client: "canbloom", category: "ugc", type: "AI UGC · CANBLOOM", len: "0:30",
    title: "IF YOUR DOG SCRATCHES AT NIGHT.",
    hook: "The problem lands in the first two seconds, told by a creator in a real-feeling kitchen.",
    idea: "Creator-style AI UGC that sells through a relatable moment with the dog.",
    execution: "AI UGC scenes, consistent characters, captions and short-form pacing." },
  { id: "c2v07", client: "canbloom", category: "story", type: "3D ANIMATION · CANBLOOM", len: "1:53",
    title: "STILL SCRATCHING ON APOQUEL?",
    hook: "An X-ray style 3D dog that shows the itch from the inside. Stops the scroll on look alone.",
    idea: "Make an invisible problem visible, then bring in the product as the fix.",
    execution: "3D animated scenes, mechanism visuals, voiceover and captions." },
  { id: "c0003", client: "canbloom", category: "ugc", type: "OFFER AD · CANBLOOM", len: "1:01",
    title: "WE JUST CUT THE PRICE IN HALF.",
    hook: "A knife goes through the bottle, and it turns out to be cake. The offer becomes the scroll-stopper.",
    idea: "Take a price cut literally, then explain the reason behind it.",
    execution: "AI product visuals, B-roll, bold offer text and captions." },
  { id: "stopmotion", category: "story", type: "3D STOP-MOTION STYLE", len: "0:56",
    title: "MY NEUROPATHY STORY.",
    hook: "Opens on a personal, emotional line, told in a handmade 3D look that doesn't feel like an ad.",
    idea: "A first-person story ad: the pain, the nights, then the turn.",
    execution: "AI-assisted 3D scenes, consistent characters, captions and story pacing." },
  { id: "c0001", client: "canbloom", category: "story", type: "3D ANIMATION · CANBLOOM", len: "1:22",
    title: "ALL SHE WANTED WAS ANOTHER CHANCE.",
    hook: "A sad-eyed dog looks straight at the viewer under one emotional line.",
    idea: "Let the dog tell the story, from slowing down to enjoying walks again.",
    execution: "3D character animation, consistent characters, captions and story pacing." },
  { id: "c0012", client: "canbloom", category: "vsl", type: "VSL · CANBLOOM", len: "2:03",
    title: "IF YOU THINK LIQUID COLLAGEN IS A SCAM.",
    hook: "Opens by saying the viewer's objection out loud.",
    idea: "An expert talking head who meets the doubt head-on, then walks through the mistakes.",
    execution: "AI talking head, supporting B-roll, captions and direct-response structure." },
  { id: "swarva", category: "ugc", type: "UGC TALKING HEAD", len: "0:34",
    title: "WHY SHOWERS AREN'T ENOUGH AFTER 70.",
    hook: "A birthday cake and a surprising line that opens a question right away.",
    idea: "A daughter tells a personal story, so a sensitive topic feels safe to talk about.",
    execution: "AI talking head, matching B-roll, hook text and word-by-word captions." },
  { id: "kidney", category: "ugc", type: "AI UGC AD", len: "0:52",
    title: "A MAN WITH DECLINING KIDNEY FUNCTION.",
    hook: "Names the viewer's problem in the first line, with the product already on the counter.",
    idea: "Problem-first AI UGC with a clear before and after.",
    execution: "AI-generated creator scenes, keyword captions, B-roll and short-form pacing." },
  { id: "c0004", client: "canbloom", category: "story", type: "3D ANIMATION · CANBLOOM", len: "1:07",
    title: "YOUR DOG'S HOTSPOTS KEEP COMING BACK?",
    hook: "Asks the owner's question, then dives under the fur to show what may be happening.",
    idea: "Turn the itch-lick cycle into something you can see and understand.",
    execution: "3D characters, mechanism visuals, voiceover and captions." },
  { id: "c1", client: "canbloom", category: "story", type: "ANIMATED STORY · CANBLOOM", len: "2:46",
    title: "SAME DAY. A YEAR LATER.",
    hook: "Two dogs, one choice, a year apart.",
    idea: "A story ad that sells by contrast instead of claims.",
    execution: "Animated scenes, split-time storytelling, voiceover and music-led edit." },
  { id: "sale70", client: "canbloom", category: "ugc", type: "UGC SALE AD · CANBLOOM", len: "2:00",
    title: "I'M NOT MISSING IT THIS TIME.",
    hook: "An excited unboxing, then a cut to black and white for the regret of missing the last sale.",
    idea: "A customer who missed out before makes the offer feel urgent and personal.",
    execution: "AI UGC talking head, product B-roll, highlighted captions and offer text." },
  { id: "looseskin", category: "ugc", type: "FAST-PACED UGC", len: "0:43",
    title: "HOW TO GET RID OF LOOSE SKIN FAST.",
    hook: "Bold hook text and a close-up problem shot in the first second.",
    idea: "Explain the mechanism simply, then hand over to a trusted face.",
    execution: "Fast cuts, mechanism visuals, talking head and punchy captions." },
  { id: "c4h01", client: "canbloom", category: "story", type: "ILLUSTRATED EXPLAINER · CANBLOOM", len: "2:13",
    title: "WHY FARM DOGS NEVER NEEDED ALLERGY PILLS.",
    hook: "A curious history question, explained like you're five.",
    idea: "Use a vintage storybook to teach the idea before the product ever appears.",
    execution: "Hand-drawn style illustrations, animated scenes, voiceover and captions." },
  { id: "c0014", client: "canbloom", category: "ugc", type: "UGC + COMPARISON · CANBLOOM", len: "1:43",
    title: "BUYING LIQUID COLLAGEN FROM AMAZON?",
    hook: "Opens on a buying decision the viewer is already making.",
    idea: "The creator walks through competitor listings on screen, then makes the switch.",
    execution: "AI UGC, screen-capture comparisons, captions and pacing." },
  { id: "c0010", client: "canbloom", category: "ugc", type: "COMMENT REPLY AD · CANBLOOM", len: "1:03",
    title: "MAKE IT CHEAPER, AND I'LL BUY IT.",
    hook: "Opens on a customer-style comment and answers it right away.",
    idea: "Turn the price objection into the reason to look at the offer.",
    execution: "Comment-reply format, AI product B-roll, captions and a clear CTA." },
  { id: "pixar", category: "story", type: "PIXAR-STYLE ANIMATION + SONG", len: "3:48",
    title: "I WAS A HOUSEKEEPER IN BEVERLY HILLS.",
    hook: "A story-song opening that feels like a short film, not an ad.",
    idea: "Animated storytelling with an original song. Also delivered in Italian.",
    execution: "AI-assisted character animation, music-led editing and lyric captions." },
  { id: "c0005", client: "canbloom", category: "ugc", type: "UGC STORY · CANBLOOM", len: "1:01",
    title: "WE TRIED EVERYTHING FOR ALMOST A YEAR.",
    hook: "Lines up every product the owner already tried, one after another.",
    idea: "Agree with the viewer's frustration first, then show what was missing.",
    execution: "AI B-roll, mechanism visuals, voiceover and captions." },
  { id: "c5", client: "canbloom", category: "vsl", type: "VSL · CANBLOOM", len: "3:05",
    title: "EVERY GOLDEN OWNER MISSES THIS.",
    hook: "A breed-specific call-out over a close-up of the problem.",
    idea: "Speak to one breed's owners so the ad feels personal.",
    execution: "Talking head, close-up B-roll with pointers, captions and VSL pacing." },
  { id: "skeleton", category: "story", type: "3D SKELETON ANIMATION", len: "2:49",
    title: "TWO MEN. SAME DAY. DIFFERENT MORNINGS.",
    hook: "Two skeletons side by side, so the comparison is clear before a word is said.",
    idea: "A side-by-side story that shows what happens inside the body.",
    execution: "3D character animation, mechanism visuals, voiceover and bold captions." },
  { id: "cholesterol", category: "vsl", type: "VSL / TALKING HEAD", len: "1:39",
    title: "CLEAR THE CHOLESTEROL OUT OF YOUR BLOOD.",
    hook: "A doctor and a visual demo that makes a hidden problem visible.",
    idea: "Expert-led VSL that pairs every claim with something to look at.",
    execution: "AI talking head, demo B-roll, captions and direct-response structure." },
  { id: "c0006", client: "canbloom", category: "ugc", type: "UGC PRODUCT AD · CANBLOOM", len: "1:25",
    title: "I'LL NEVER GO BACK TO COLLAGEN CHEWS.",
    hook: "A strong opinion in the first line, with the product already in hand.",
    idea: "A simple daily routine that compares drops with chews.",
    execution: "AI product shots, dog B-roll, voiceover and captions." },
  { id: "c0013", client: "canbloom", category: "ugc", type: "AI UGC TESTIMONIAL · CANBLOOM", len: "0:52",
    title: "SO WE DECIDED TO GIVE IT A SHOT.",
    hook: "Starts mid-story, like a friend telling you what happened.",
    idea: "A warm testimonial with real-feeling emotion and a clean product moment.",
    execution: "AI UGC testimonial, B-roll with the dog, captions and pacing." },
  { id: "gut", category: "story", type: "3D ANATOMY ANIMATION", len: "1:58",
    title: "WHAT TWO GUMMIES A DAY DO INSIDE.",
    hook: "A see-through character that shows the gut at work. Hard to scroll past.",
    idea: "Make an awkward topic easy to watch with humor and clear visuals.",
    execution: "3D character animation, mechanism visuals, voiceover and one-word captions." },
  { id: "clay41", client: "canbloom", category: "story", type: "CLAYMATION SALE AD · CANBLOOM", len: "0:24",
    title: "LAST CHANCE: THE SALE ENDS TODAY.",
    hook: "A claymation doctor with an urgent message.",
    idea: "An urgency ad made for the final hours of a sale.",
    execution: "Claymation-style animation, offer text and a hard CTA." }
];

const TABS = [["all", "ALL"], ["ugc", "UGC"], ["vsl", "VSL"], ["story", "ANIMATION"], ["canbloom", "CANBLOOM"]];
const media = (p, kind) => `assets/work/${p.id}${kind === "preview" ? "-preview.mp4" : kind === "poster" ? ".jpg" : ".mp4"}`;
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const still = window.matchMedia("(prefers-reduced-motion: reduce)");
const matches = (p, tab) => tab === "all" || p.category === tab || p.client === tab;

const carousel = document.getElementById("carousel");
const tabsEl = document.getElementById("tabs");
const dialog = document.getElementById("project-dialog");
const dialogContent = document.getElementById("dialog-content");
let currentTab = "all";
let shown = projects;

/* ---------- Carousel ---------- */
const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting && !still.matches && !document.hidden) { v.preload = "auto"; const p = v.play(); if (p && p.catch) p.catch(() => {}); }
    else v.pause();
  });
}, { rootMargin: "0px 200px" }) : null;

function card(p) {
  return `<button class="reel-clip" type="button" data-project="${p.id}" aria-label="Play ${escapeHTML(p.title)} with sound"><video data-preview muted loop playsinline preload="none" poster="${media(p, "poster")}" src="${media(p, "preview")}" aria-hidden="true"></video><span class="reel-type">${escapeHTML(p.type)}</span><span class="reel-len">${escapeHTML(p.len)}</span><span class="reel-info"><strong>${escapeHTML(p.title)}</strong><em>▶ WATCH WITH SOUND</em></span></button>`;
}
function drawTabs() {
  tabsEl.innerHTML = TABS.map(([key, label]) => {
    const n = projects.filter(p => matches(p, key)).length;
    if (!n) return "";
    const on = key === currentTab;
    return `<button class="tab${on ? " active" : ""}" type="button" data-tab="${key}" aria-pressed="${on}">${label} <span>${n}</span></button>`;
  }).join("");
}
function drawCarousel() {
  shown = projects.filter(p => matches(p, currentTab));
  const once = shown.map(card).join("");
  carousel.innerHTML = once + once.replace(/aria-label="[^"]*"/g, 'tabindex="-1" aria-hidden="true"');
  carousel.scrollLeft = 0;
  if (io) carousel.querySelectorAll("video[data-preview]").forEach(v => io.observe(v));
}
function setTab(key) { currentTab = key; drawTabs(); drawCarousel(); }

/* Continuous glide. The list is drawn twice so it can loop without a jump.
   It pauses while the visitor hovers, touches, drags or focuses inside, while the player is open,
   while it is off screen, and for anyone who asks for reduced motion. Swiping still works. */
const SPEED = 38; // pixels per second
let paused = false, onScreen = false, last = 0, pos = 0;
function glide(now) {
  const dt = last ? Math.min(64, now - last) : 0; last = now;
  const half = carousel.scrollWidth / 2;
  if (!paused && onScreen && !still.matches && !document.hidden && !dialog.open && half > carousel.clientWidth) {
    pos = (Math.abs(pos - carousel.scrollLeft) > 2 ? carousel.scrollLeft : pos) + SPEED * dt / 1000;
    if (pos >= half) pos -= half;
    carousel.scrollLeft = pos;
  } else pos = carousel.scrollLeft;
  if (pos >= half && half > 0) { pos -= half; carousel.scrollLeft = pos; }
  requestAnimationFrame(glide);
}
requestAnimationFrame(glide);
let resume = null;
const hold = () => { paused = true; clearTimeout(resume); };
const release = (ms) => { clearTimeout(resume); resume = setTimeout(() => { paused = false; }, ms); };
carousel.addEventListener("mouseenter", hold);
carousel.addEventListener("mouseleave", () => release(0));
carousel.addEventListener("focusin", hold);
carousel.addEventListener("focusout", () => release(0));
carousel.addEventListener("touchstart", hold, { passive: true });
carousel.addEventListener("touchend", () => release(3000), { passive: true });
if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }).observe(carousel);
carousel.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); carousel.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * 290, behavior: "smooth" }); } });
/* Drag with the mouse on desktop (touch already swipes natively). A drag does not count as a click. */
let drag = null, dragged = false;
carousel.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; drag = { x: e.clientX, left: carousel.scrollLeft }; dragged = false; });
window.addEventListener("pointermove", e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) { dragged = true; carousel.classList.add("dragging"); } carousel.scrollLeft = drag.left - dx; });
window.addEventListener("pointerup", () => { if (!drag) return; drag = null; carousel.classList.remove("dragging"); });
carousel.addEventListener("click", e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);

/* ---------- Player ---------- */
let playIndex = 0;
function renderPlayer() {
  const p = shown[playIndex];
  dialogContent.innerHTML = `<div class="dialog-grid"><div class="dialog-video"><video controls autoplay playsinline preload="auto" poster="${media(p, "poster")}" src="${media(p, "full")}"></video><div class="dialog-nav"><button type="button" class="dialog-step" data-step="-1" aria-label="Previous ad">← PREV</button><span>${playIndex + 1} / ${shown.length}</span><button type="button" class="dialog-step" data-step="1" aria-label="Next ad">NEXT →</button></div></div><div class="dialog-info"><span class="eyebrow">${escapeHTML(p.type)} · ${escapeHTML(p.len)}</span><h2 id="dialog-title">${escapeHTML(p.title)}</h2><div class="dialog-detail"><b>THE HOOK</b><p>${escapeHTML(p.hook)}</p></div><div class="dialog-detail"><b>THE IDEA</b><p>${escapeHTML(p.idea)}</p></div><div class="dialog-detail"><b>THE EXECUTION</b><p>${escapeHTML(p.execution)}</p></div><a class="button button-accent dialog-cta" href="#contact" data-close-dialog>WANT ONE LIKE THIS? <span>↗︎</span></a></div></div>`;
}
function openProject(id) {
  if (!shown.some(p => p.id === id)) setTab("all");
  playIndex = Math.max(0, shown.findIndex(p => p.id === id));
  renderPlayer();
  if (!dialog.open) { dialog.showModal(); document.body.classList.add("dialog-open"); }
}
function step(d) { playIndex = (playIndex + d + shown.length) % shown.length; renderPlayer(); }

/* ---------- Wiring ---------- */
document.addEventListener("click", e => {
  const project = e.target.closest("[data-project]");
  if (project) openProject(project.dataset.project);
  const tab = e.target.closest("[data-tab]");
  if (tab) setTab(tab.dataset.tab);
  const s = e.target.closest("[data-step]");
  if (s) step(Number(s.dataset.step));
  if (e.target.closest("[data-close-dialog]")) dialog.close();
  const interest = e.target.closest("[data-interest]");
  if (interest) { const sel = document.getElementById("interest"); if (sel) sel.value = interest.dataset.interest; }
});
dialog.addEventListener("keydown", e => {
  if (e.target.tagName === "VIDEO") return;
  if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); step(1); }
  if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); step(-1); }
});
let touchY = null;
dialog.addEventListener("touchstart", e => { touchY = e.touches[0].clientY; }, { passive: true });
dialog.addEventListener("touchend", e => {
  if (touchY == null || e.target.closest("video, .dialog-info")) { touchY = null; return; }
  const dy = e.changedTouches[0].clientY - touchY; touchY = null;
  if (Math.abs(dy) > 60) step(dy < 0 ? 1 : -1);
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => { document.body.classList.remove("dialog-open"); dialogContent.innerHTML = ""; });
document.addEventListener("visibilitychange", () => { if (document.hidden) document.querySelectorAll("video[data-preview]").forEach(v => v.pause()); });

const cal = document.getElementById("calendly-link");
if (cal) { if (CALENDLY_URL) cal.href = CALENDLY_URL; else { cal.href = "#contact-form"; cal.removeAttribute("target"); } }

const toggle = document.querySelector(".menu-toggle"), mobile = document.querySelector(".mobile-nav");
toggle.addEventListener("click", () => { const open = toggle.getAttribute("aria-expanded") !== "true"; toggle.setAttribute("aria-expanded", String(open)); mobile.classList.toggle("open", open); toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu"); });
mobile.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { mobile.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Open navigation menu"); }));
window.addEventListener("scroll", () => { const h = document.documentElement; document.getElementById("progress").style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; }, { passive: true });
document.getElementById("year").textContent = String(new Date().getFullYear());

drawTabs(); drawCarousel();

/* Sticky phone button hides over the hero and the contact section. */
const sticky = document.getElementById("sticky-cta");
if (sticky && "IntersectionObserver" in window) {
  const seen = new Set();
  const so = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    sticky.classList.toggle("hide", seen.size > 0);
  });
  [document.querySelector(".hero"), document.getElementById("contact")].forEach(el => el && so.observe(el));
}
