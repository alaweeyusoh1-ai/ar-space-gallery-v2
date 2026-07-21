/* ============================================================
   AR Space Gallery — app.js
   จัดการ: ข้อมูลโมเดล, สลับโมเดล, สองภาษา, เสียง, UI controls
   ============================================================ */

const MODELS = [
  {
    id: "ufo", emoji: "🛸",
    src: "models/ufo.glb",
    name_th: "ยูเอฟโอ", name_en: "UFO",
    desc_th: "จานบินลึกลับ พื้นผิวโลหะมันวาว ลอยนิ่งกลางอากาศ",
    desc_en: "A mysterious flying saucer with a glossy metallic hull, hovering silently.",
    size_th: "เส้นผ่านศูนย์กลางประมาณ 20 เมตร (สมมติ)",
    size_en: "~20 m diameter (fictional)",
    distance_th: "ไม่ทราบแน่ชัด — พบเห็นได้ทุกที่",
    distance_en: "Unknown — reportedly seen everywhere",
    fact_th: "ในบางตำนาน ยูเอฟโอเดินทางด้วยพลังงานปฏิสสาร ทำให้ไม่มีเสียงเครื่องยนต์",
    fact_en: "In some lore, UFOs are said to travel on antimatter energy — completely silent.",
    hz: 90, wave: "sawtooth"
  },
  {
    id: "alien", emoji: "👽",
    src: "models/alien.glb",
    name_th: "เอเลี่ยน", name_en: "Alien",
    desc_th: "สิ่งมีชีวิตนอกโลก ผิวสีเขียว ตัวเพรียวบาง",
    desc_en: "An extraterrestrial being with a slender green form.",
    size_th: "สูงประมาณ 1.2 เมตร (สมมติ)",
    size_en: "~1.2 m tall (fictional)",
    distance_th: "ไม่ทราบแน่ชัด",
    distance_en: "Unknown origin",
    fact_th: "เรื่องเล่าเอเลี่ยนสีเขียวเริ่มโด่งดังในสื่อยุค 1950s",
    fact_en: "The 'little green man' image became popular in 1950s pop culture.",
    hz: 220, wave: "sine"
  },
  {
    id: "astronaut_cat", emoji: "🐱",
    src: "models/astronaut_cat.glb",
    name_th: "แมวนักบินอวกาศ", name_en: "Astronaut Cat",
    desc_th: "แมวสวมชุดนักบินอวกาศ พร้อมออกเดินทางไปสำรวจห้วงจักรวาล",
    desc_en: "A cat suited up in a spacesuit, ready to explore the cosmos.",
    size_th: "สูงประมาณ 40 ซม. (สมมติ)",
    size_en: "~40 cm tall (fictional)",
    distance_th: "อยู่ใกล้แค่เอื้อม — ในห้องคุณตอนนี้เอง",
    distance_en: "Right here — floating in your room now",
    fact_th: "สัตว์กลุ่มแรกที่ถูกส่งขึ้นสู่อวกาศจริงคือสุนัขและแมลงวันผลไม้ ไม่ใช่แมว",
    fact_en: "The first animals actually sent to space were dogs and fruit flies, not cats.",
    hz: 260, wave: "triangle"
  },
  {
    id: "earth", emoji: "🌍",
    src: "models/earth.glb",
    name_th: "โลก", name_en: "Earth",
    desc_th: "ดาวเคราะห์บ้านเกิดของเรา มีน้ำเหลวปกคลุมกว่า 70% ของพื้นผิว",
    desc_en: "Our home planet, covered by liquid water across more than 70% of its surface.",
    size_th: "เส้นผ่านศูนย์กลางจริง ~12,742 กม.",
    size_en: "Actual diameter ~12,742 km",
    distance_th: "ระยะห่างจากดวงอาทิตย์ ~149.6 ล้านกม. (1 หน่วยดาราศาสตร์)",
    distance_en: "~149.6 million km from the Sun (1 AU)",
    fact_th: "โลกเป็นดาวเคราะห์เพียงดวงเดียวเท่าที่รู้จักที่มีสิ่งมีชีวิตอาศัยอยู่",
    fact_en: "Earth is the only planet known to harbor life.",
    hz: 70, wave: "sine"
  },
  {
    id: "moon", emoji: "🌙",
    src: "models/moon.glb",
    name_th: "ดวงจันทร์", name_en: "Moon",
    desc_th: "บริวารธรรมชาติเพียงดวงเดียวของโลก พื้นผิวเต็มไปด้วยหลุมอุกกาบาต",
    desc_en: "Earth's only natural satellite, its surface covered in impact craters.",
    size_th: "เส้นผ่านศูนย์กลางจริง ~3,474 กม.",
    size_en: "Actual diameter ~3,474 km",
    distance_th: "ห่างจากโลกจริง ~384,400 กม.",
    distance_en: "~384,400 km from Earth",
    fact_th: "ดวงจันทร์ค่อยๆ เคลื่อนที่ห่างจากโลกประมาณ 3.8 ซม. ต่อปี",
    fact_en: "The Moon drifts about 3.8 cm farther from Earth every year.",
    hz: 30, wave: "sine"
  },
  {
    id: "mystery", emoji: "❔",
    src: "models/mystery.glb",
    name_th: "โมเดลลึกลับ", name_en: "Mystery Model",
    desc_th: "โมเดลชิ้นนี้ยังไม่ได้ระบุชื่อ — แก้ชื่อและคำอธิบายได้ในไฟล์ app.js",
    desc_en: "This model hasn't been labeled yet — edit its name and description in app.js.",
    size_th: "ไม่ระบุ",
    size_en: "Not specified",
    distance_th: "ไม่ระบุ",
    distance_en: "Not specified",
    fact_th: "แก้ไขข้อมูลนี้ในอาร์เรย์ MODELS ของไฟล์ app.js เมื่อทราบว่าโมเดลนี้คืออะไร",
    fact_en: "Update this entry in the MODELS array in app.js once you confirm what this model represents.",
    hz: 110, wave: "square"
  }
];

/* ---------- State ---------- */
let lang = "th";
let soundOn = false;
let currentIndex = 0;
let audioCtx = null, oscNode = null, gainNode = null;

/* ---------- DOM refs ---------- */
const viewer = document.getElementById("viewer");
const gallery = document.getElementById("gallery");
const infoPanel = document.getElementById("infoPanel");
const infoName = document.getElementById("infoName");
const infoDesc = document.getElementById("infoDesc");
const infoSize = document.getElementById("infoSize");
const infoDistance = document.getElementById("infoDistance");
const infoFact = document.getElementById("infoFact");
const badge = document.getElementById("badge");
const langBtn = document.getElementById("langBtn");
const soundBtn = document.getElementById("soundBtn");
const hideUiBtn = document.getElementById("hideUiBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const resetBtn = document.getElementById("resetBtn");
const infoBtn = document.getElementById("infoBtn");
const progressBar = document.getElementById("progressBar");
const loadingOverlay = document.getElementById("loadingOverlay");
const arFallback = document.getElementById("arFallback");
const controlsRow = document.querySelector(".controls-row");
const heroText = document.getElementById("heroText");
const leadText = document.getElementById("leadText");

/* ---------- Build gallery thumbs ---------- */
function buildGallery() {
  gallery.innerHTML = "";
  MODELS.forEach((m, i) => {
    const div = document.createElement("div");
    div.className = "thumb" + (i === currentIndex ? " active" : "");
    div.dataset.index = i;
    div.innerHTML = `
      <span class="emoji">${m.emoji}</span>
      <div class="name">${lang === "th" ? m.name_th : m.name_en}</div>
    `;
    div.addEventListener("click", () => selectModel(i));
    gallery.appendChild(div);
  });
}

/* ---------- Select a model ---------- */
function selectModel(i) {
  currentIndex = i;
  const m = MODELS[i];
  viewer.setAttribute("src", m.src);
  badge.textContent = "GLB · " + (lang === "th" ? m.name_th : m.name_en);
  [...gallery.children].forEach((el, idx) => el.classList.toggle("active", idx === i));
  updateInfoPanel();
  if (soundOn) startTone(m.hz, m.wave);
}

/* ---------- Info panel ---------- */
function updateInfoPanel() {
  const m = MODELS[currentIndex];
  infoName.textContent = (lang === "th" ? m.name_th : m.name_en) + " " + m.emoji;
  infoDesc.textContent = lang === "th" ? m.desc_th : m.desc_en;
  infoSize.textContent = lang === "th" ? m.size_th : m.size_en;
  infoDistance.textContent = lang === "th" ? m.distance_th : m.distance_en;
  infoFact.textContent = lang === "th" ? m.fact_th : m.fact_en;
}

/* ---------- Language toggle ---------- */
const STR = {
  th: {
    hero: 'สแกนแล้วเลือก <span>โมเดล 3 มิติ</span><br/>มาลอยในห้องคุณ',
    lead: 'แตะเลือกโมเดลด้านล่าง แล้วกด "ดูใน AR" — กล้องจะเปิดขึ้นและนำโมเดลมาวางซ้อนในพื้นที่จริง แตะที่โมเดลเพื่อดูข้อมูลเพิ่มเติม',
    ar: "ดูใน AR", info: "ข้อมูล", reset: "รีเซ็ต", hide: "ซ่อน UI", show: "แสดง UI", full: "เต็มจอ",
    fallback: "อุปกรณ์นี้ยังไม่รองรับ AR แบบเต็มรูปแบบ — คุณยังหมุนดูโมเดลแบบ 3 มิติในกรอบนี้ได้ตามปกติ"
  },
  en: {
    hero: 'Scan, pick a <span>3D model</span><br/>and let it float in your room',
    lead: 'Tap a model below, then hit "View in AR" — your camera opens and places the model in real space. Tap the model for more info.',
    ar: "View in AR", info: "Info", reset: "Reset", hide: "Hide UI", show: "Show UI", full: "Fullscreen",
    fallback: "This device doesn't fully support AR — you can still explore the model in 3D right here."
  }
};

function applyLanguage() {
  const s = STR[lang];
  heroText.innerHTML = s.hero;
  leadText.textContent = s.lead;
  document.getElementById("arBtnLabel").textContent = s.ar;
  infoBtn.textContent = "ℹ️ " + s.info;
  resetBtn.textContent = "⟲ " + s.reset;
  hideUiBtn.textContent = "👁 " + s.hide;
  fullscreenBtn.textContent = "⛶ " + s.full;
  arFallback.textContent = s.fallback;
  langBtn.textContent = lang === "th" ? "TH" : "EN";
  buildGallery();
  updateInfoPanel();
  badge.textContent = "GLB · " + (lang === "th" ? MODELS[currentIndex].name_th : MODELS[currentIndex].name_en);
}

langBtn.addEventListener("click", () => {
  lang = lang === "th" ? "en" : "th";
  applyLanguage();
});

/* ---------- Simple procedural ambient sound (Web Audio) ---------- */
function ensureAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
}
function startTone(hz, wave) {
  ensureAudioCtx();
  stopTone();
  oscNode = audioCtx.createOscillator();
  gainNode = audioCtx.createGain();
  oscNode.type = wave || "sine";
  oscNode.frequency.value = hz;
  gainNode.gain.value = 0.0001;
  oscNode.connect(gainNode).connect(audioCtx.destination);
  oscNode.start();
  gainNode.gain.exponentialRampToValueAtTime(0.05, audioCtx.currentTime + 0.4);
}
function stopTone() {
  if (oscNode) {
    try {
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.3);
      oscNode.stop(audioCtx.currentTime + 0.35);
    } catch (e) {}
    oscNode = null;
  }
}
soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  soundBtn.textContent = soundOn ? "🔊" : "🔈";
  if (soundOn) startTone(MODELS[currentIndex].hz, MODELS[currentIndex].wave);
  else stopTone();
});

/* ---------- Info toggle ---------- */
let infoVisible = false;
infoBtn.addEventListener("click", () => {
  infoVisible = !infoVisible;
  infoPanel.classList.toggle("visible", infoVisible);
});
viewer.addEventListener("click", () => {
  infoVisible = true;
  infoPanel.classList.add("visible");
});

/* ---------- Reset camera ---------- */
resetBtn.addEventListener("click", () => {
  viewer.cameraOrbit = "0deg 75deg 105%";
  viewer.fieldOfView = "auto";
  viewer.jumpCameraToGoal();
});

/* ---------- Hide / show UI ---------- */
let uiHidden = false;
hideUiBtn.addEventListener("click", () => {
  uiHidden = !uiHidden;
  document.body.classList.toggle("ui-hidden", uiHidden);
  hideUiBtn.textContent = uiHidden ? "👁 " + STR[lang].show : "👁 " + STR[lang].hide;
});

/* ---------- Fullscreen ---------- */
fullscreenBtn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen();
  }
});

/* ---------- Loading progress ---------- */
viewer.addEventListener("progress", (event) => {
  const p = Math.round(event.detail.totalProgress * 100);
  progressBar.style.width = p + "%";
  if (p >= 100) {
    setTimeout(() => loadingOverlay.classList.add("done"), 250);
  }
});
viewer.addEventListener("load", () => {
  loadingOverlay.classList.add("done");
});

/* ---------- AR support fallback message ---------- */
viewer.addEventListener("ar-status", (event) => {
  if (event.detail.status === "not-presenting" && !viewer.canActivateAR) {
    arFallback.classList.add("visible");
  }
});
window.addEventListener("load", () => {
  setTimeout(() => {
    if (viewer.canActivateAR === false) arFallback.classList.add("visible");
  }, 1500);
});

/* ---------- Init ---------- */
buildGallery();
applyLanguage();
selectModel(0);
