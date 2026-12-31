// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Smooth scroll reveal
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Interactive Camera Skins Switcher
const SKINS = [
  {
    name: "Obsidian",
    short: "Default",
    group: "SOLID & CLASSIC",
    bg: "linear-gradient(155deg, #2f3136, #1f2022 52%, #121315)",
    text: "#f5f5f7",
    shutter: "#e84c22",
    led: "#4ade80",
    glow: "rgba(232, 76, 34, 0.24)",
    desc: "Matte charcoal leatherette, brushed silver trim, vivid orange-red shutter & 6-blade aperture icon — crafted to match your launcher icon.",
    meta: "Leatherette · Knurled Round · Aperture Icon",
  },
  {
    name: "Classic Red",
    short: "Retro cherry",
    group: "SOLID & CLASSIC",
    bg: "linear-gradient(155deg, #f33a2c, #e72b1e 55%, #bc1f14)",
    text: "#ffffff",
    shutter: "#f57e0a",
    led: "#56ff59",
    glow: "rgba(243, 58, 44, 0.30)",
    desc: "The iconic glossy cherry-red toy camera body paired with a warm tangerine shutter, glowing green LED & classic knurled gear.",
    meta: "Clean Gloss · Classic Round · Gear Icon",
  },
  {
    name: "Ivory",
    short: "Warm solid",
    group: "SOLID & CLASSIC",
    bg: "linear-gradient(155deg, #f6f1e7, #ebe4d7 58%, #d0c6b4)",
    text: "#2c2621",
    shutter: "#d15524",
    led: "#4cd964",
    glow: "rgba(209, 85, 36, 0.20)",
    desc: "Minimal warm cream shell inspired by timeless rangefinders with dark charcoal contrast ink & terracotta shutter.",
    meta: "Warm Matte · Classic Round · Gear Icon",
  },
  {
    name: "Coquette",
    short: "Bows",
    group: "GIRLS EDITION",
    bg: "linear-gradient(155deg, #ffb8cc, #f29bb3 55%, #d67390)",
    text: "#ffffff",
    shutter: "#ffdae5",
    led: "#ffe5f0",
    glow: "rgba(242, 155, 179, 0.30)",
    desc: "Satin ribbon bows, floating hearts, romantic italic serif wordmark, 6-petal flower settings icon & heart shutter button.",
    meta: "Ribbon Bows · Heart Shutter · Flower Icon",
  },
  {
    name: "Lavender",
    short: "Kitty",
    group: "GIRLS EDITION",
    bg: "linear-gradient(155deg, #c2b9f7, #9f94de 55%, #7b6eba)",
    text: "#ffffff",
    shutter: "#e4c1f9",
    led: "#fad2ff",
    glow: "rgba(159, 148, 222, 0.32)",
    desc: "Cute kitty faces with pink ear bows & sparkles across the shell, matching kitty settings icon & 4-point sparkle diamond shutter.",
    meta: "Kitty Stickers · Pearl Ring · Kitty Icon",
  },
  {
    name: "Matcha",
    short: "Daisies",
    group: "GIRLS EDITION",
    bg: "linear-gradient(155deg, #85a56c, #6b8a56 55%, #4f6b3d)",
    text: "#fefae0",
    shutter: "#ecf39e",
    led: "#ecf39e",
    glow: "rgba(133, 165, 108, 0.28)",
    desc: "Soft white daisies with pale lime centers, botanical concentric shutter, warm honey flash glow & 5-petal daisy icon.",
    meta: "Daisies · Soft Petal · Daisy Icon",
  },
  {
    name: "Tactical",
    short: "Carbon",
    group: "BOYS EDITION",
    bg: "linear-gradient(155deg, #333942, #24282e 55%, #171a1e)",
    text: "#e2e4e1",
    shutter: "#d97706",
    led: "#ff453a",
    glow: "rgba(217, 119, 6, 0.24)",
    desc: "Diagonal carbon-fiber weave, signal-amber hairline, monospace wordmark, squircle crosshair shutter & hex bolt-nut icon.",
    meta: "Carbon Fiber · Squircle · Hex Nut Icon",
  },
  {
    name: "Retro Slate",
    short: "Film lab",
    group: "BOYS EDITION",
    bg: "linear-gradient(155deg, #667b88, #51636e 55%, #3a4952)",
    text: "#f4f1ea",
    shutter: "#c85a32",
    led: "#ffb74d",
    glow: "rgba(200, 90, 50, 0.25)",
    desc: "Rangefinder leatherette stipple with horizontal metallic trim stripe, burnt-orange shutter & 6-blade aperture icon.",
    meta: "Leatherette · Knurled Round · Aperture Icon",
  },
  {
    name: "Deep Forest",
    short: "Army camo",
    group: "BOYS EDITION",
    bg: "linear-gradient(155deg, #3b523b, #2b3e2b 55%, #1c291c)",
    text: "#e8ece6",
    shutter: "#e63946",
    led: "#2ecc71",
    glow: "rgba(46, 204, 113, 0.22)",
    desc: "Multi-tone military army camo blotches, earthy khaki spots, bold crimson octagonal shutter & field compass reticle icon.",
    meta: "Army Camo · Field Octagon · Compass Icon",
  },
];

const skinGrid = document.getElementById("skinGrid");
const skinPreview = document.getElementById("skinPreview");
const heroGlow = document.getElementById("heroGlow");

function selectSkin(idx) {
  const s = SKINS[idx];
  document.querySelectorAll(".skin-chip").forEach((b, i) => b.classList.toggle("active", i === idx));
  skinPreview.style.background = s.bg;
  skinPreview.style.color = s.text;
  document.getElementById("previewGroup").textContent = s.group;
  document.getElementById("previewLed").style.background = s.led;
  document.getElementById("previewLed").style.boxShadow = `0 0 12px ${s.led}`;
  document.getElementById("previewTitle").textContent = s.name;
  document.getElementById("previewDesc").textContent = s.desc;
  document.getElementById("previewMeta").textContent = s.meta;
  document.getElementById("previewShutter").style.background = s.shutter;
  if (heroGlow) heroGlow.style.background = `radial-gradient(circle, ${s.glow}, transparent 68%)`;
  const borderRule = s.text === "#2c2621" ? "rgba(44, 38, 33, 0.2)" : "rgba(255, 255, 255, 0.22)";
  skinPreview.querySelector(".preview-meta").style.borderTopColor = borderRule;
}

if (skinGrid && skinPreview) {
  SKINS.forEach((s, i) => {
    const btn = document.createElement("button");
    btn.className = "skin-chip";
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.style.setProperty("--chip-accent", s.shutter);
    btn.innerHTML = `
      <span class="swatch" style="background:${s.bg};--swatch-shutter:${s.shutter}"></span>
      <span><strong>${s.name}</strong><span>${s.short}</span></span>
    `;
    btn.addEventListener("click", () => selectSkin(i));
    skinGrid.appendChild(btn);
  });
  selectSkin(0);
}

// Interactive Vintage Film Stocks Strip
const FILMS = [
  { code: "P-600", name: "Polaroid 600", color: "#f5821f", desc: "Punchy classic instant — crisp highlights, warm cream balance & subtle organic luminance grain." },
  { code: "SX-70", name: "Polaroid SX-70", color: "#e3c87c", desc: "Dreamy faded pastel — lifted milky shadows, soft golden highlights & subtle vintage light leak." },
  { code: "INSTX", name: "Instax Mini", color: "#5fa8e6", desc: "Clean airy pastel — bright everyday clarity, gentle rose-white highlights & ultra-fine grain." },
  { code: "PORTRA", name: "Portra 400", color: "#f2c14e", desc: "Warm natural skin — flattering creamy highlights, delicate shadow roll-off & timeless portrait feel." },
  { code: "GOLD", name: "Kodak Gold 200", color: "#e5a41f", desc: "Golden retro warmth — sunlit amber highlights, nostalgic contrast & soft warm corner glow." },
  { code: "K-64", name: "Kodachrome 64", color: "#c93b2b", desc: "Rich slide contrast — deep blacks, saturated editorial reds & crisp razor-fine emulsion." },
  { code: "800T", name: "CineStill 800T", color: "#e64632", desc: "Red halation cinema — cool tungsten cyan shadows with glowing remjet-removed red halos around highlights." },
  { code: "SUPRA", name: "Fuji Superia 400", color: "#429963", desc: "Mint shadows daylight — lively greens, crisp afternoon blues & authentic compact film grain." },
  { code: "TRI-X", name: "Tri-X 400", color: "#b8b8c0", desc: "Gritty silver B&W — high-contrast monochrome storytelling with punchy darkroom silver grain." },
];

const filmStrip = document.getElementById("filmStrip");
if (filmStrip) {
  FILMS.forEach((f, i) => {
    const btn = document.createElement("button");
    btn.className = "film-btn";
    btn.type = "button";
    btn.innerHTML = `<i style="background:${f.color}"></i>${f.code}`;
    btn.addEventListener("click", () => {
      document.querySelectorAll(".film-btn").forEach((b, idx) => b.classList.toggle("active", idx === i));
      document.getElementById("filmName").textContent = f.name;
      document.getElementById("filmSub").textContent = f.desc;
    });
    filmStrip.appendChild(btn);
  });
  filmStrip.firstElementChild.click();
}
