// Spanish text lives in index.html; English translations live here.
const EN = {
  "nav.about": "About",
  "nav.stack": "Stack",
  "nav.projects": "Projects",
  "nav.experience": "Experience",
  "nav.contact": "Contact",
  "hero.lead": "I learn by building. I'm studying Multiplatform App Development (DAM) at ILERNA, I run a home lab on Ubuntu Server and I'm turning my Java project into a REST API with Spring Boot.",
  "hero.cta": "See projects",
  "hero.cv": "Download CV",
  "about.eyebrow": "// 01 · about",
  "about.title": "Backend developer in training, focused on Java",
  "about.p1": "I learn by building. My current project is a <strong>Java 21</strong> app that consumes an external API, tracks a collection and persists it as JSON. I'm now turning it into a <strong>REST API with Spring Boot</strong>, PostgreSQL, automated tests and Docker.",
  "about.p2": "I'm studying <strong>Multiplatform Application Development (FP DAM)</strong> at ILERNA, and at home I run a lab on Ubuntu Server where I deploy services with Docker and manage PostgreSQL databases.",
  "about.p3": "I come from digital media and quality control. That's where I got my attention to detail and the habit of documenting and reviewing carefully.",
  "about.rule": "<strong>My rule with AI:</strong> I use Claude Code in my workflow, but I don't commit code I can't explain. I plan each change, review every file and test it before it goes in.",
  "stack.title": "Tech I work with",
  "stack.lang": "Languages",
  "stack.data": "Data",
  "stack.relational": "Relational design",
  "stack.tools": "Tools",
  "stack.learning": "Learning",
  "projects.eyebrow": "// 03 · projects",
  "projects.title": "What I'm building",
  "projects.wip": "● IN DEVELOPMENT",
  "projects.ongoing": "● ONGOING",
  "projects.p1.desc": "Java 21 app that consumes the Fortnite API and tracks a sprite collection.",
  "projects.p1.list": "<li>OOP with a clear class hierarchy and the Collections Framework</li><li>REST API consumption and JSON serialization with Jackson</li><li>Next step: REST API with Spring Boot, PostgreSQL, tests and Docker</li>",
  "projects.p2.desc": "Personal Ubuntu Server where I deploy self-hosted services.",
  "projects.p2.list": "<li>Container management with Docker</li><li>Deploying and managing PostgreSQL databases</li><li>Troubleshooting self-hosted services</li>",
  "projects.github": "View on GitHub ↗",
  "exp.eyebrow": "// 04 · experience",
  "exp.title": "Background",
  "exp.1.when": "2026 — now",
  "exp.1.title": "Backend developer training",
  "exp.1.desc": "Java, SQL, Python and Linux. Personal projects and home lab.",
  "exp.2.desc": "Quality control against detailed, frequently changing policies, QA calibrations and work in an international team.",
  "exp.3.title": "Graphic design and video production",
  "exp.3.org": "MG Solutions (Sweden) · Superior Taxes (USA) · INAM · SEDIS · Maya TV (Honduras)",
  "exp.3.desc": "Video editing for television, institutional campaigns, editorial design, 3D modelling in Blender and web content management with Joomla and HTML5.",
  "edu.eyebrow": "// 05 · education",
  "edu.title": "Education",
  "edu.1": "ILERNA · Multiplatform Application Development",
  "edu.3.when": "University studies",
  "edu.3.title": "Systems Engineering",
  "contact.eyebrow": "// 06 · contact",
  "contact.title": "Let's talk",
  "contact.text": "Looking for my first role as a Junior Backend, Java or Software Developer. Barcelona · open to hybrid, remote and on-site.",
  "contact.email": "Email me",
};

const CV = {
  es: "assets/cv/Samuel_Riedel_CV_ES.pdf",
  en: "assets/cv/Samuel_Riedel_CV_EN.pdf",
};

const nodes = document.querySelectorAll("[data-i18n]");
const ES = {};
nodes.forEach((el) => { ES[el.dataset.i18n] = el.innerHTML; });

function setLang(lang) {
  const dict = lang === "en" ? EN : ES;
  nodes.forEach((el) => {
    const text = dict[el.dataset.i18n];
    if (text !== undefined) el.innerHTML = text;
  });
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-cv]").forEach((a) => { a.href = CV[lang]; a.dataset.goatcounterClick = "cv-" + lang; });
  document.querySelectorAll("[data-lang]").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  });
  try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable */ }
}

document.querySelectorAll("[data-lang]").forEach((b) => {
  b.addEventListener("click", () => setLang(b.dataset.lang));
});

let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) { /* storage unavailable */ }
const browserLang = (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
const initial = saved === "es" || saved === "en" ? saved : browserLang;
if (initial !== "es") setLang(initial);

// Mobile menu
const nav = document.querySelector(".nav");
const menuBtn = document.querySelector(".menu-btn");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#nav-links a").forEach((a) => {
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
