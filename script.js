// =========================================================================
// SATYA PRAKASH NIRALA — SPIRAL NOTEBOOK PORTFOLIO
// =========================================================================

// -------------------------------------------------------------------------
// 0. CONTENT (edit here to update the site)
// -------------------------------------------------------------------------
const PROFILE = {
  name: 'Satya Prakash Nirala',
  role: 'Full Stack Developer',
  location: 'Bengaluru, Karnataka, India',
  email: 'spnirala288@gmail.com',
  github: 'https://github.com/SPN288',
  linkedin: 'https://www.linkedin.com/in/satya-prakash-nirala-6a30b2225',
  leetcode: 'https://leetcode.com/u/spn288/',
  resume: 'assets/SPNirala.pdf',
};

// Web3Forms access key (same one the old contactform.html used)
const WEB3FORMS_KEY = '285dfeb6-fba5-4cec-9b8c-d5631480d61f';

const PROJECTS = [
  // ---- Featured (from resume) ----
  {
    id: 'argus',
    featured: true,
    title: 'Argus SOC',
    category: 'backend',
    kind: 'Graph-Based Security Operations Center · Team Hackathon Build',
    img: null,
    art: 'graph', // no screenshot yet: a hand-drawn graph illustration is shown instead
    points: [
      'Built with a team of three for Graph Hacks 2026 (WeMakeDevs × FalkorDB): three security agents (Triage, Investigator, Responder) that correlate attacks by walking a FalkorDB graph of hosts, users, attacker IPs and MITRE ATT&CK techniques.',
      'My part: the FastAPI backend API and the React + TypeScript analyst console, where analysts review cases, see why each decision was made, and approve, reject or mark cases benign.',
      'The graph finds attack blast radius and shortest paths to crown-jewel hosts, and ranks which host to isolate; analyst verdicts are stored as memory and versioned playbooks, so the next similar alert is handled differently.',
      'Runs as a Docker Compose stack (FalkorDB, Talos detection engine, ingestor, agents, API, UI, nginx) with per-tenant graphs and an MCP server of read-only graph tools.',
    ],
    tags: ['FastAPI', 'React', 'TypeScript', 'FalkorDB', 'Cypher', 'MCP', 'Docker Compose', 'MITRE ATT&CK'],
    live: null,
    github: 'https://github.com/anandharshit712/Argus-SOC',
    links: [{ href: 'https://drive.google.com/file/d/1CeCtUZe2VuNMwFjtfLAYOUFt1TaVpkJG/view?usp=sharing', label: 'WATCH DEMO VIDEO ▶' }],
  },
  {
    id: 'varta',
    featured: true,
    title: 'Varta',
    category: 'fullstack',
    kind: 'Real-Time Chat App · React Native + Node.js',
    img: null,
    art: 'chat', // no screenshot yet: a hand-drawn chat illustration is shown instead
    points: [
      'Built a mobile chat app in React Native and TypeScript with sign-up and login, conversations, contacts, a profile screen and theming.',
      'Real-time messaging over Socket.IO with online presence and last-seen status; messages can be text, images (pick, crop and full-screen view) or recorded voice notes.',
      'Wrote the Node.js / Express backend with MongoDB (Mongoose): JWT authentication with bcrypt, rate limiting, request validation, and idempotent message sends using client-generated IDs so retries never duplicate a message.',
      'Backend deployed on Render; the app connects to it through a single API configuration.',
    ],
    tags: ['React Native', 'TypeScript', 'Socket.IO', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    live: null,
    github: 'https://github.com/SPN288/varta',
    links: [{ href: 'https://github.com/SPN288/Varta_Backend', label: 'BACKEND SOURCE ↗' }],
  },
  {
    id: 'devtrace',
    featured: true,
    title: 'DevTrace',
    category: 'tools',
    kind: 'Chrome Extension for Frontend API Debugging',
    img: 'assets/devtrace.png',
    points: [
      'Built a Chrome DevTools extension to capture and inspect XHR/Fetch API calls, including headers, payloads, status codes, response bodies and performance metrics.',
      'Implemented API search, HTTP method filtering, request grouping, interactive inspection and JWT analysis with expiration checks and sensitive-data masking.',
      'Added Postman Collection v2.1 export, cURL generation, API documentation generation and Postman environment variables.',
    ],
    tags: ['React', 'TypeScript', 'Chrome DevTools API', 'Manifest V3', 'Vite'],
    live: null,
    github: 'https://github.com/SPN288/Devtrace',
  },
  {
    id: 'codetolive',
    featured: true,
    title: 'CodeToLive',
    category: 'fullstack',
    kind: 'Online Coding Platform',
    img: 'assets/codetolive.png',
    points: [
      'Built a full-stack coding platform with courses, coding problems, submissions and a LeetCode-style practice environment.',
      'Developed RESTful backend APIs for authentication, problem management, submissions and dynamic content delivery using Node.js and Express.js.',
      'Integrated MongoDB and Redis for persistent storage and caching, and implemented multi-language code execution using Monaco Editor, Piston API and Docker.',
    ],
    tags: ['Node.js', 'Express.js', 'React', 'MongoDB', 'Redis', 'Docker', 'Monaco Editor', 'Piston API'],
    live: null,
    github: null, // github.com/SPN288/codetolive isn't public yet (404): add the link back once it is
  },
  // ---- Earlier builds ----
  {
    id: 'crashaid',
    title: 'Crash Aid',
    category: 'android',
    kind: 'Android App',
    img: 'assets/crashAid.png',
    points: [
      'A real-time accident detection Android app built in Android Studio using Java.',
      'Uses GPS, accelerometer and gyroscope data to notify users within 500m, with bed availability updates for emergencies.',
    ],
    tags: ['Java', 'Android Studio', 'GPS', 'Sensors'],
    live: null,
    github: 'https://github.com/SPN288/ArashAid_app',
  },
  {
    id: 'kiitstore',
    title: 'KIIT Store',
    category: 'fullstack',
    kind: 'Role-Based Store Platform',
    img: 'assets/kiitstore.png',
    points: [
      'A platform with role-based access control: Admins manage all users, Managers manage Users, and Users can only browse and purchase.',
      'JWT authentication ensures secure, role-specific access to the respective dashboards.',
    ],
    tags: ['JWT Auth', 'RBAC', 'Dashboards'],
    live: 'https://kiitstore.netlify.app/',
    github: 'https://github.com/SPN288/Admin_System',
  },
  {
    id: 'zelious',
    title: 'ZELIOUS',
    category: 'fullstack',
    kind: 'MERN Food Ordering App',
    img: 'assets/zelious.png',
    points: [
      'A MERN stack food ordering app for browsing restaurants, menus and placing orders.',
      'MongoDB stores user and order data, while Express.js and Node.js power the backend.',
    ],
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    live: 'https://zelious.onrender.com/',
    github: 'https://github.com/SPN288/ZELIOUS',
  },
  {
    id: 'bms',
    title: 'Book My Show Clone',
    category: 'frontend',
    kind: 'React Frontend',
    img: 'assets/bmsc.png',
    points: [
      'A Book My Show clone built with React, implementing the basic UI and functionality.',
      'Integrated the TMDB API to fetch movie images.',
    ],
    tags: ['React', 'TMDB API'],
    live: 'https://bookmyshowclonespn.netlify.app/',
    github: 'https://github.com/SPN288/Book-My-Show-Clone',
  },
];

const PROJECT_FILTERS = [
  { key: 'all', label: 'Show All', cls: 'bg-[#233142] text-white border-[#233142]' },
  { key: 'featured', label: '★ Featured', cls: 'bg-[#FFF0B3] hover:bg-[#FFE89E] border-amber-400' },
  { key: 'fullstack', label: 'Full-Stack', cls: 'bg-[#2A9D8F]/25 hover:bg-[#2A9D8F]/40 border-[#2A9D8F]/40' },
  { key: 'backend', label: 'Backend', cls: 'bg-[#E76F51]/20 hover:bg-[#E76F51]/35 border-[#E76F51]/50' },
  { key: 'frontend', label: 'Frontend', cls: 'bg-[#E9C46A]/45 hover:bg-[#E9C46A]/70 border-amber-400' },
  { key: 'tools', label: 'Dev Tools', cls: 'bg-[#F4A261]/35 hover:bg-[#F4A261]/55 border-orange-400/60' },
  { key: 'android', label: 'Android', cls: 'bg-[#A8DADC]/50 hover:bg-[#A8DADC]/80 border-sky-400/60' },
];

const SKILLS = [
  { cat: 'languages', label: 'LANGUAGES', color: '#2A9D8F', border: 'border-[#2A9D8F]/60', btn: 'bg-[#2A9D8F]/25 hover:bg-[#2A9D8F]/40 border-[#2A9D8F]/40',
    items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'SQL'] },
  { cat: 'backend', label: 'BACKEND', color: '#E76F51', border: 'border-[#E76F51]/60', btn: 'bg-[#E76F51]/20 hover:bg-[#E76F51]/35 border-[#E76F51]/50',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Authentication', 'Authorization'] },
  { cat: 'databases', label: 'DATABASES', color: '#457B9D', border: 'border-[#457B9D]/60', btn: 'bg-[#457B9D]/20 hover:bg-[#457B9D]/35 border-[#457B9D]/50',
    items: ['MongoDB', 'PostgreSQL', 'Redis', 'MySQL', 'FalkorDB'] },
  { cat: 'frontend', label: 'FRONTEND', color: '#B7791F', border: 'border-[#E9C46A]', btn: 'bg-[#E9C46A]/45 hover:bg-[#E9C46A]/70 border-amber-400',
    items: ['React.js', 'Angular', 'React Native', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { cat: 'tools', label: 'TOOLS', color: '#C2410C', border: 'border-[#F4A261]', btn: 'bg-[#F4A261]/35 hover:bg-[#F4A261]/55 border-orange-400/60',
    items: ['Git', 'GitHub', 'Postman', 'Docker', 'Chrome DevTools', 'VS Code'] },
];

const EXPERIENCE = [
  {
    dates: 'NOV 2025 — PRESENT',
    note: '★ CURRENT CHAPTER',
    color: '#2A9D8F',
    textOnColor: 'text-white',
    title: 'Assistant System Engineer @ TCS',
    place: 'Bengaluru, Karnataka',
    points: [
      'Develop and debug full-stack applications using Node.js, Angular and PostgreSQL, with a focus on backend development.',
      'Develop and maintain RESTful APIs and backend services for application features, business logic and API integrations.',
      'Work with PostgreSQL for database queries, integration and application data management.',
      'Troubleshoot issues across backend, frontend and database layers, identifying and resolving application and integration problems.',
    ],
  },
  {
    dates: 'JAN 2025 — NOV 2025',
    note: 'NODE · EXPRESS · REACT NATIVE',
    color: '#E9C46A',
    textOnColor: 'text-ink',
    noteColor: 'text-amber-800',
    title: 'Full Stack Developer @ CSharpTek',
    place: 'Ranchi, Jharkhand',
    points: [
      'Developed backend services and REST APIs using Node.js and Express.js, with MongoDB for application data.',
      'Built Android application features using React Native and integrated asynchronous API operations with backend services.',
      'Debugged mobile application and backend issues during feature development.',
    ],
  },
  {
    dates: '2021 — 2025',
    note: 'EDUCATION',
    color: '#457B9D',
    textOnColor: 'text-white',
    title: 'B.Tech in Computer Science & System Engineering @ KIIT University',
    place: 'Bhubaneswar, Odisha',
    points: [],
  },
];

const CERTIFICATIONS = [
  { name: 'Fundamentals of Backend Engineering', by: 'Udemy, 2026', bg: '#FFF0B3', tilt: -1.5 },
  { name: 'Full Stack Web Development', by: 'Devtown', bg: '#D8F3DC', tilt: 1.2 },
  { name: 'Web Development with HTML, CSS, JavaScript', by: 'IBM / Coursera', bg: '#E0F2FE', tilt: -0.8 },
  { name: 'Git & GitHub', by: 'IBM / Coursera', bg: '#FCE7F3', tilt: 1.6 },
];

const CHAPTER_SLUGS = ['about', 'projects', 'skills', 'experience', 'contact'];
// Older anchors, so existing links still land somewhere sensible
const LEGACY_SLUGS = { profile: 0, journey: 3 };

// -------------------------------------------------------------------------
// 1. SPIRAL BINDING RINGS
// -------------------------------------------------------------------------
const spiralSpine = document.getElementById('spiral-spine');
for (let i = 0; i < 22; i++) {
  const ring = document.createElement('div');
  ring.className = 'spiral-ring';
  spiralSpine.appendChild(ring);
}

document.getElementById('copyright-year').textContent = new Date().getFullYear();

// -------------------------------------------------------------------------
// 2. WEB AUDIO: PAPER-FLIP & INK-STAMP SOUNDS
// -------------------------------------------------------------------------
let soundEnabled = localStorage.getItem('notebook-sound') !== 'off';
let audioCtx = null;

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playPaperFlipSound() {
  if (!soundEnabled) return;
  try {
    ensureAudio();
    const duration = 0.5; // roughly the audible part of the page turn
    const bufferSize = Math.floor(audioCtx.sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      const env = Math.sin(t * Math.PI) * Math.pow(1 - t, 0.7);
      data[i] = (Math.random() * 2 - 1) * env * 0.35;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, audioCtx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2600, audioCtx.currentTime + duration);
    filter.Q.value = 1.4;
    noise.connect(filter);
    filter.connect(audioCtx.destination);
    noise.start();
  } catch (e) {}
}

function playStampSound() {
  if (!soundEnabled) return;
  try {
    ensureAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(42, audioCtx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.45, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.16);
  } catch (e) {}
}

const soundToggleBtn = document.getElementById('sound-toggle');
function syncSoundLabel() {
  soundToggleBtn.textContent = soundEnabled ? '[SOUND: ON ♫]' : '[SOUND: OFF]';
}
syncSoundLabel();
soundToggleBtn.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  localStorage.setItem('notebook-sound', soundEnabled ? 'on' : 'off');
  syncSoundLabel();
  if (soundEnabled) playPaperFlipSound();
});

// -------------------------------------------------------------------------
// 3. CHAPTERS
// Every chapter is a header plus a list of blocks. The notebook has a fixed
// page size; blocks are poured onto pages in order, and whatever doesn't fit
// flows onto the next page (see section 4).
//
// A block is either { html } (kept whole) or a group:
//   { title, titleClass, wrapClass, items: [html, ...] }
// whose items can be split across pages (e.g. a grid of project polaroids).
// -------------------------------------------------------------------------
let projectFilter = 'all';

const checkSvg = (color) => `
  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2.5" y="3" width="17" height="17" rx="2" stroke="#1E2530" stroke-width="1.6" transform="rotate(-3 11 11.5)"/>
    <path d="M6 12.5L10 16.5L21 4" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="ink-draw"/>
  </svg>`;

// Hand-drawn security graph, used for Argus SOC (no screenshot yet)
const graphArt = () => `
  <svg viewBox="0 0 320 180" class="w-full h-full block" role="img" aria-label="Illustration of a security incident graph">
    <rect width="320" height="180" fill="#0F172A"/>
    <g stroke="#475569" stroke-width="1.5" stroke-dasharray="4 3">
      <line x1="60" y1="50" x2="150" y2="90"/><line x1="60" y1="135" x2="150" y2="90"/>
      <line x1="150" y1="90" x2="245" y2="45"/><line x1="150" y1="90" x2="250" y2="130"/>
      <line x1="245" y1="45" x2="250" y2="130"/>
    </g>
    <path d="M60 50 L150 90 L250 130" stroke="#E76F51" stroke-width="2.5" fill="none" class="ink-draw"/>
    <circle r="3.5" fill="#E76F51"><animateMotion dur="2.6s" repeatCount="indefinite" path="M60,50 L150,90 L250,130"/></circle>
    <g font-family="JetBrains Mono, monospace" font-size="9" text-anchor="middle">
      <circle cx="60" cy="50" r="15" fill="#7F1D1D" stroke="#F87171" stroke-width="2"/><text x="60" y="78" fill="#FCA5A5">ATTACKER IP</text>
      <circle cx="60" cy="135" r="13" fill="#1E3A5F" stroke="#38BDF8" stroke-width="2"/><text x="60" y="163" fill="#7DD3FC">USER</text>
      <circle cx="150" cy="90" r="18" fill="#134E4A" stroke="#2A9D8F" stroke-width="2"/><text x="150" y="122" fill="#5EEAD4">HOST</text>
      <circle cx="245" cy="45" r="13" fill="#3F3A17" stroke="#E9C46A" stroke-width="2"/><text x="245" y="25" fill="#FDE68A">ATT&amp;CK TECHNIQUE</text>
      <circle cx="250" cy="130" r="16" fill="#4C1D1D" stroke="#E76F51" stroke-width="2.5"/><text x="250" y="160" fill="#FDBA74">CRITICAL ASSET</text>
    </g>
    <text x="10" y="14" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#94A3B8">MATCH (ip)-[*..3]-&gt;(asset)</text>
  </svg>`;

// Hand-drawn phone with a chat thread, used for Varta (no screenshot yet)
const chatArt = () => `
  <svg viewBox="0 0 320 180" class="w-full h-full block" role="img" aria-label="Illustration of a chat conversation on a phone">
    <rect width="320" height="180" fill="#E8F1F5"/>
    <g stroke="#B6CCD8" stroke-width="1" stroke-dasharray="3 4">
      <line x1="0" y1="45" x2="320" y2="45"/><line x1="0" y1="90" x2="320" y2="90"/><line x1="0" y1="135" x2="320" y2="135"/>
    </g>
    <rect x="105" y="8" width="110" height="168" rx="14" fill="#1E2530"/>
    <rect x="111" y="20" width="98" height="146" rx="6" fill="#FFFDF7"/>
    <rect x="111" y="20" width="98" height="18" rx="6" fill="#2A9D8F"/>
    <circle cx="122" cy="29" r="5" fill="#E9C46A"/>
    <text x="131" y="32" font-family="Architects Daughter, cursive" font-size="9" fill="#FFFFFF">Varta</text>
    <circle cx="200" cy="29" r="2.5" fill="#86EFAC"/>
    <g font-family="Plus Jakarta Sans, sans-serif" font-size="7">
      <rect x="116" y="44" width="62" height="16" rx="6" fill="#E2E8F0"/><text x="121" y="55" fill="#1E2530">hey! free now?</text>
      <rect x="146" y="65" width="58" height="16" rx="6" fill="#2A9D8F"/><text x="151" y="76" fill="#FFFFFF">yes, calling 📞</text>
      <rect x="116" y="86" width="70" height="20" rx="6" fill="#E2E8F0"/>
      <path d="M122 96 l4 -3 v6 z" fill="#457B9D"/>
      <path d="M131 96 h3 m2 -4 v8 m3 -6 v4 m3 -7 v10 m3 -7 v4 m3 -6 v8 m3 -5 v2 m3 -4 v6 m3 -3 v0" stroke="#457B9D" stroke-width="1.4" stroke-linecap="round"/>
      <text x="166" y="99" fill="#64748B" font-size="6">0:12</text>
      <rect x="150" y="111" width="54" height="30" rx="6" fill="#2A9D8F"/>
      <rect x="153" y="114" width="48" height="24" rx="4" fill="#F4A261"/>
      <path d="M155 136 l10 -10 l7 6 l6 -5 l11 9 z" fill="#E76F51"/><circle cx="193" cy="120" r="3" fill="#FFF0B3"/>
    </g>
    <g class="chat-typing">
      <rect x="116" y="146" width="30" height="13" rx="6" fill="#E2E8F0"/>
      <circle cx="124" cy="152.5" r="1.8" fill="#64748B"><animate attributeName="opacity" values="0.3;1;0.3" dur="1.2s" repeatCount="indefinite"/></circle>
      <circle cx="131" cy="152.5" r="1.8" fill="#64748B"><animate attributeName="opacity" values="0.3;1;0.3" dur="1.2s" begin="0.2s" repeatCount="indefinite"/></circle>
      <circle cx="138" cy="152.5" r="1.8" fill="#64748B"><animate attributeName="opacity" values="0.3;1;0.3" dur="1.2s" begin="0.4s" repeatCount="indefinite"/></circle>
    </g>
    <g font-family="JetBrains Mono, monospace" font-size="8.5" fill="#457B9D">
      <text x="14" y="30">socket.on('message')</text>
      <text x="14" y="160">⚡ real-time</text>
      <text x="236" y="70">🎙 voice</text>
      <text x="236" y="120">🖼 images</text>
    </g>
  </svg>`;

// Drawn illustration for a project without a screenshot
const projectArt = p => (p.art === 'chat' ? chatArt() : graphArt());

function projectVisual(p) {
  if (!p.img) return projectArt(p);
  return `<img src="${p.img}" alt="${p.title} screenshot" loading="lazy" class="w-full h-full object-cover object-top"/>`;
}

function projectCard(p) {
  const i = PROJECTS.indexOf(p);
  const tilt = [-1.8, 1.4, -1, 1.8, -1.4, 1, -2, 1.6, -0.8, 1.2][i % 10];
  const tape = ['', 'bg-[#A8DADC]/75', 'bg-[#F4978E]/60'][i % 3];
  return `
    <button type="button" onclick="openLabModal('${p.id}')" data-project-cat="${p.category}"
      class="project-card polaroid !pb-3 cursor-pointer relative text-left w-full" style="transform: rotate(${tilt}deg);">
      <div class="masking-tape w-20 h-5 mx-auto -mt-5 mb-2 ${tape}"></div>
      <div class="project-shot bg-stone-100 rounded-xs border border-stone-200 overflow-hidden relative">
        ${projectVisual(p)}
        <span class="absolute bottom-1.5 right-2 font-mono text-[10px] text-slate-600 bg-white/85 px-1.5 rounded">FIG 2.${i + 1}</span>
      </div>
      <div class="mt-2 text-center">
        <div class="font-hand text-2xl font-bold text-ink leading-tight truncate">“${p.title}”</div>
        <div class="text-[11px] text-inkMuted truncate" title="${p.kind}">${p.kind} • Click for report ↗</div>
        ${p.featured ? `<div class="flex flex-wrap justify-center gap-1 mt-1.5 h-[22px] overflow-hidden">${p.tags.slice(0, 3).map(t => `<span class="whitespace-nowrap font-mono text-[9.5px] leading-4 px-1.5 py-0.5 rounded bg-[#F8F3E6] border border-stone-300 text-ink">${t}</span>`).join('')}</div>` : ''}
      </div>
    </button>`;
}

const BADGE = {
  projects: 'bg-[#E9C46A]/60 border border-amber-400/50 text-ink',
  skills: 'bg-[#E76F51]/25 border border-[#E76F51]/50 text-[#C84B31]',
  experience: 'bg-[#F4A261]/45 border border-orange-400/60 text-ink',
  contact: 'bg-[#457B9D]/25 border border-[#457B9D]/50 text-[#457B9D]',
};

// SUBPAGE marks where " · PAGE 2 OF 3" goes when a chapter spans pages. Pages are measured with
// the widest label in place, so filling in the real (shorter or empty) label can never overflow a page.
const SUBPAGE = '<span data-subpage> · PAGE 00 OF 00</span>';
const badge = (label, cls) =>
  `<span class="px-2.5 py-0.5 rounded font-sketch text-xs font-bold ${cls}">[${label}]${SUBPAGE}</span>`;

// Title on the left, controls (filters) on the right when there is room, to save page height
function chapterHeader(first, label, cls, title, extra = '') {
  const heading = first
    ? `<div>${badge(label, cls)}<h2 class="font-hand text-3xl sm:text-4xl font-bold text-ink mt-1 leading-none">${title}</h2></div>`
    : `<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">${badge(label, cls)}<span class="font-hand text-2xl font-bold text-inkMuted">${title} <span class="opacity-60">(continued)</span></span></div>`;
  return `
    <div class="pr-24 sm:pr-52 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      ${heading}${extra}
    </div>`;
}

// Social / resume badges, shown on the About front page and on the Contact page
const SOCIAL_BADGES = [
  { label: 'GitHub ↗', href: () => PROFILE.github, cls: 'bg-[#F8F3E6] hover:border-[#233142]' },
  { label: 'LinkedIn ↗', href: () => PROFILE.linkedin, cls: 'bg-[#E0F2FE] hover:border-[#457B9D]' },
  { label: 'LeetCode ↗', href: () => PROFILE.leetcode, cls: 'bg-[#FEF3C7] hover:border-amber-500' },
  { label: 'Resume.pdf', onclick: 'openResumeModal()', cls: 'bg-[#FCE7F3] hover:border-rose-400' },
];

function socialBadges(sizeCls) {
  return SOCIAL_BADGES.map(b => {
    const cls = `${sizeCls} rounded border border-stone-300 ${b.cls} font-mono text-ink font-semibold text-center whitespace-nowrap transition-colors`;
    return b.onclick
      ? `<button onclick="${b.onclick}" class="${cls} cursor-pointer">${b.label}</button>`
      : `<a href="${b.href()}" target="_blank" rel="noopener" class="${cls}">${b.label}</a>`;
  }).join('');
}

function projectFilterBar(first = true) {
  return `
    <div class="${first ? 'flex' : 'hidden sm:flex'} flex-wrap items-center gap-1.5 font-sketch text-xs" role="group" aria-label="Filter projects">
      ${PROJECT_FILTERS.map(f => `
        <button onclick="filterProjects('${f.key}')" aria-pressed="${projectFilter === f.key}"
          class="px-2.5 py-1 rounded border text-ink cursor-pointer transition-all ${f.cls}"
          style="${projectFilter === f.key ? 'box-shadow: 0 0 0 2px #1E2530; font-weight: 700;' : ''}">${f.label}</button>`).join('')}
    </div>`;
}

function skillsFilterBar(first = true) {
  return `
    <div class="${first ? 'flex' : 'hidden sm:flex'} flex-wrap gap-1.5 font-sketch text-xs" role="group" aria-label="Highlight a skill group">
      <button onclick="filterSkills('all')" class="px-2.5 py-1 rounded bg-[#233142] text-white cursor-pointer">Show All</button>
      ${SKILLS.map(s => `
        <button onclick="filterSkills('${s.cat}')" class="px-2.5 py-1 rounded border text-ink cursor-pointer ${s.btn}">Highlight ${s.label.charAt(0) + s.label.slice(1).toLowerCase()}</button>`).join('')}
    </div>`;
}

function matchesProjectFilter(p) {
  if (projectFilter === 'all') return true;
  if (projectFilter === 'featured') return !!p.featured;
  return p.category === projectFilter;
}

const PROJECT_GRID = 'grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-3 sm:gap-x-6 gap-y-6 sm:gap-y-8 pt-4';
const SECTION_TITLE = 'font-sketch text-xs font-bold underline decoration-4 underline-offset-4';

const CHAPTERS = [
  // -----------------------------------------------------------------------
  // CHAPTER 01: ABOUT
  // -----------------------------------------------------------------------
  {
    // The front page also pins the social badges in the free space beside the subject line
    header: (first) => `
      <div class="flex flex-wrap items-center gap-x-3 gap-y-2 pr-24 sm:pr-36">
        <span class="font-hand text-lg text-[#2A9D8F] font-bold">★ Subject: Full-Stack Engineering · Backend & APIs${SUBPAGE}</span>
        <svg class="hidden sm:block w-10 h-7 text-ink" viewBox="0 0 48 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <rect x="8" y="4" width="32" height="20" rx="2" class="ink-draw"/>
          <path d="M3 24H45L42 29H6L3 24Z" class="ink-draw"/>
          <path d="M15 12L19 15L15 18M23 18H29" stroke="#2A9D8F" stroke-linecap="round"/>
        </svg>
        ${first ? `
        <div class="flex flex-wrap items-center gap-1.5 sm:ml-3">
          <span class="font-sketch text-[11px] font-bold text-inkMuted mr-0.5" title="Pinned links">📌<span class="hidden 2xl:inline"> PINNED:</span></span>
          ${socialBadges('px-2.5 py-1 text-[11px] shadow-xs')}
        </div>` : ''}
      </div>`,
    // Name, then a row of photo | intro | notes. The row's three parts can move to
    // the next page separately when the screen is too short for all of them.
    blocks: () => [
      { html: `
        <div>
          <h1 class="font-hand text-4xl xl:text-5xl font-bold text-ink leading-tight">
            <span class="font-sketch text-base text-inkMuted align-middle mr-1">Hello, I'm</span>
            <span class="highlight-yellow">SATYA PRAKASH NIRALA</span>
            <span class="font-sketch text-xl sm:text-2xl text-inkMuted block sm:inline sm:ml-2">// FULL STACK DEVELOPER</span>
          </h1>
          <svg class="w-64 h-3 mt-1 text-[#2A9D8F]" viewBox="0 0 260 12" fill="none" aria-hidden="true">
            <path d="M2 8C65 2 180 11 258 4" stroke="currentColor" stroke-width="3" stroke-linecap="round" class="ink-draw"/>
          </svg>
        </div>` },
      {
        wrapClass: 'grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-start pt-1',
        items: [
          `<div class="lg:col-span-4 xl:col-span-3 2xl:col-span-3 flex flex-col items-center">
            <div class="about-polaroid polaroid w-full relative" style="transform: rotate(-2.5deg);">
              <div class="masking-tape w-24 h-6 mx-auto -mt-6 mb-2" style="transform: rotate(-2deg);"></div>
              <div class="bg-[#E8F1F5] rounded-xs border border-stone-200 aspect-square overflow-hidden relative">
                <img src="assets/profile-pic.jpg" alt="Portrait of Satya Prakash Nirala" class="w-full h-full object-cover"/>
                <span class="absolute bottom-1.5 right-2 font-mono text-[10px] text-slate-600 bg-white/80 px-1.5 rounded">FIG 1.1</span>
              </div>
              <p class="font-hand text-center text-xl font-bold text-ink mt-2">"Backend-first, full-stack always"</p>
            </div>
          </div>`,
          `<div class="lg:col-span-8 xl:col-span-9 2xl:col-span-5 bg-white/75 border border-stone-300 rounded-lg p-3 sm:p-4 shadow-xs space-y-2 sm:space-y-2.5">
              <div class="font-sketch text-xs font-bold text-[#2A9D8F] uppercase tracking-wider">// Notebook Entry #001 — Introduction</div>
              <p class="text-[13px] sm:text-sm 2xl:text-[15px] text-ink leading-normal sm:leading-relaxed">
                Hi, I'm <strong>Satya</strong>, a Full Stack Developer working as an
                <span class="highlight-teal">Assistant System Engineer at TCS</span> in Bengaluru. I have professional experience with
                <strong>React.js, Angular, Node.js, Express.js, PostgreSQL and MongoDB</strong>, focused on REST APIs, database integration and debugging applications across the stack.
              </p>
              <p class="text-[13px] sm:text-sm text-inkMuted leading-normal sm:leading-relaxed">
                Outside work I build hands-on projects with <strong class="text-ink">Redis, Docker, graph databases and agent-based workflows</strong>, like Argus SOC (a graph-based Security Operations Center on FalkorDB), Varta (a real-time chat app) and DevTrace (a Chrome DevTools extension for API debugging). I graduated in Computer Science & System Engineering from KIIT University in 2025.
              </p>
              <div class="flex flex-wrap gap-2 pt-1">
                <button onclick="goToChapter(1)" class="px-3.5 py-1.5 rounded-lg bg-[#233142] hover:bg-[#2A9D8F] text-white font-sketch text-xs font-bold tracking-wider shadow transition-colors cursor-pointer">SEE MY PROJECTS →</button>
                <button onclick="goToChapter(3)" class="px-3.5 py-1.5 rounded-lg bg-white border border-stone-400 hover:border-ink text-ink font-sketch text-xs font-bold tracking-wider transition-colors cursor-pointer">EXPERIENCE</button>
                <button onclick="openResumeModal()" class="px-3.5 py-1.5 rounded-lg bg-white border border-stone-400 hover:border-ink text-ink font-sketch text-xs font-bold tracking-wider transition-colors cursor-pointer">READ RESUME</button>
              </div>
            </div>`,
          `<div class="lg:col-span-12 2xl:col-span-4 grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-1 gap-5 items-center">
              <div onclick="this.classList.toggle('bg-[#FFE89E]')" class="sticky-note bg-[#FFF0B3] border border-amber-300/80 rounded-xs" style="transform: rotate(1.8deg);">
                <div class="font-sketch text-xs font-bold text-amber-900 mb-1">📌 CURRENT MISSION:</div>
                <p class="font-hand text-xl font-semibold text-ink leading-snug">
                  Building reliable backend services & APIs, and exploring graph databases & agent workflows.
                </p>
                <div class="text-[10px] font-mono text-amber-800 mt-2">[Click note to pin]</div>
              </div>

              <div class="border-2 border-dashed border-[#457B9D] rounded-lg p-3.5 bg-[#F0F7FA]/80 relative" style="transform: rotate(-1.2deg);">
                <div class="flex items-center justify-between border-b border-[#457B9D]/30 pb-1.5 mb-2">
                  <span class="font-sketch text-xs font-bold text-[#457B9D]">DEV PASS</span>
                  <span class="font-mono text-[10px] bg-[#2A9D8F] text-white px-1.5 py-0.5 rounded">ON DUTY @ TCS</span>
                </div>
                <ul class="font-mono text-[11px] space-y-1 text-ink">
                  <li><strong>ROLE:</strong> Asst. System Engineer</li>
                  <li><strong>BASE:</strong> Bengaluru, India</li>
                  <li><strong>STACK:</strong> Node · Angular · PostgreSQL</li>
                  <li><strong>ALMA MATER:</strong> KIIT '25</li>
                </ul>
              </div>
          </div>`,
        ],
      },
    ],
  },

  // -----------------------------------------------------------------------
  // CHAPTER 02: PROJECTS
  // -----------------------------------------------------------------------
  {
    header: (first) => chapterHeader(first, 'CHAPTER 02: PROJECTS', BADGE.projects, 'Build Log & Project Polaroids', projectFilterBar(first)),
    blocks: () => {
      const visible = PROJECTS.filter(matchesProjectFilter);
      const featured = visible.filter(p => p.featured);
      const earlier = visible.filter(p => !p.featured);
      const blocks = [];
      if (featured.length) {
        blocks.push({ title: '★ FEATURED BUILDS', titleClass: `${SECTION_TITLE} text-ink decoration-[#E9C46A]`, wrapClass: PROJECT_GRID, items: featured.map(projectCard) });
      }
      if (earlier.length) {
        blocks.push({ title: 'EARLIER BUILDS', titleClass: `${SECTION_TITLE} text-inkMuted decoration-stone-300`, wrapClass: PROJECT_GRID, items: earlier.map(projectCard) });
      }
      // Optional: dropped when it doesn't fit under the last polaroids (see paginateChapter)
      blocks.push({ optional: true, html: `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-5 items-center pt-2">
          <div class="md:col-span-7 bg-[#FFF8DC] border border-amber-300 rounded-lg p-3.5">
            <span class="font-hand text-xl font-bold text-ink">
              ✎ Field note: from graph-based security tooling and real-time chat to DevTools extensions and coding platforms. Click any polaroid for the full report and links.
            </span>
          </div>
          <div class="md:col-span-5">
            <div class="sticky-note bg-[#F4978E] text-ink rounded-xs border border-rose-400/50" style="transform: rotate(-2deg);" onclick="window.open('${PROFILE.github}', '_blank', 'noopener')">
              <div class="font-sketch text-xs font-bold underline mb-1">MORE ON GITHUB:</div>
              <p class="font-hand text-xl font-bold">github.com/SPN288 ↗</p>
            </div>
          </div>
        </div>` });
      return blocks;
    },
  },

  // -----------------------------------------------------------------------
  // CHAPTER 03: SKILLS
  // -----------------------------------------------------------------------
  {
    header: (first) => chapterHeader(first, 'CHAPTER 03: SKILLS & STACK', BADGE.skills, 'Subject-Wise Technical Notes', skillsFilterBar(first)),
    blocks: () => [{
      wrapClass: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-5 pt-1',
      items: [
        ...SKILLS.map((s, i) => `
          <div data-skill-cat="${s.cat}" class="skill-box bg-white/85 border-2 ${s.border} rounded-lg p-4 shadow-xs transition-all duration-300" style="transform: rotate(${[-0.6, 0.5, -0.4, 0.6, -0.5][i % 5]}deg);">
            <div class="flex items-center justify-between gap-2 border-b border-dashed border-stone-300 pb-2 mb-2">
              <span class="font-sketch text-xs font-bold" style="color: ${s.color}">SUBJECT ${String.fromCharCode(65 + i)} // ${s.label}</span>
              <span class="font-mono text-[10px] text-inkMuted whitespace-nowrap">${s.items.length} ITEMS</span>
            </div>
            <ul>
              ${s.items.map(item => `
                <li class="skill-check">
                  ${checkSvg(s.color)}
                  <span class="font-hand text-2xl font-bold text-ink leading-none">${item}</span>
                </li>`).join('')}
            </ul>
          </div>`),
        // Optional: dropped rather than given a page of its own
        { optional: true, html: `
          <div class="sticky-note bg-[#FFF8DC] border border-amber-300 rounded-xs self-start" style="transform: rotate(1.4deg);">
            <div class="font-sketch text-xs font-bold text-amber-900 mb-1">✎ STUDY NOTE:</div>
            <p class="font-hand text-xl font-bold text-ink leading-snug">
              Backend depth (APIs, auth, SQL + NoSQL + graph) with a frontend range from Angular to React Native.
            </p>
            <a href="${PROFILE.leetcode}" target="_blank" rel="noopener" onclick="event.stopPropagation()" class="inline-block mt-2 font-mono text-[11px] bg-white px-2.5 py-1 rounded border border-stone-300 text-ink hover:border-ink">
              PRACTICE LOG: LEETCODE ↗
            </a>
          </div>` },
      ],
    }],
  },

  // -----------------------------------------------------------------------
  // CHAPTER 04: EXPERIENCE & EDUCATION
  // -----------------------------------------------------------------------
  {
    header: (first) => chapterHeader(first, 'CHAPTER 04: EXPERIENCE & LOGBOOK', BADGE.experience, 'Work, Education & Certifications'),
    blocks: () => [
      {
        wrapClass: 'relative pl-7 border-l-2 border-dashed border-[#E76F51] space-y-4 ml-2',
        items: EXPERIENCE.map(e => `
          <div class="bg-white/85 border border-stone-300 rounded-lg p-4 shadow-xs relative">
            <span class="w-4 h-4 rounded-full border-2 border-white shadow absolute -left-[37px] top-5" style="background-color: ${e.color}"></span>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
              <span class="font-mono text-xs font-bold px-2 py-0.5 rounded ${e.textOnColor}" style="background-color: ${e.color}">${e.dates}</span>
              <span class="font-sketch text-xs font-bold ${e.noteColor || ''}" style="${e.noteColor ? '' : `color: ${e.color}`}">${e.note}</span>
            </div>
            <h3 class="font-hand text-2xl font-bold text-ink leading-tight">${e.title}</h3>
            <div class="font-sketch text-xs text-inkMuted">📍 ${e.place}</div>
            ${e.points.length ? `
              <ul class="list-disc pl-5 mt-2 space-y-1 text-xs sm:text-sm text-inkMuted leading-normal sm:leading-relaxed">
                ${e.points.map(pt => `<li>${pt}</li>`).join('')}
              </ul>` : ''}
          </div>`),
      },
      {
        title: '📎 PINNED CERTIFICATIONS:',
        titleClass: 'font-sketch text-xs font-bold text-ink',
        wrapClass: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3',
        items: CERTIFICATIONS.map(c => `
          <div class="sticky-note rounded-xs border border-stone-300/70 !cursor-default" style="background-color: ${c.bg}; transform: rotate(${c.tilt}deg);">
            <p class="font-hand text-xl font-bold text-ink leading-snug">${c.name}</p>
            <div class="font-mono text-[10px] text-inkMuted mt-1.5">${c.by}</div>
          </div>`),
      },
    ],
  },

  // -----------------------------------------------------------------------
  // CHAPTER 05: CONTACT
  // -----------------------------------------------------------------------
  {
    header: (first) => chapterHeader(first, 'CHAPTER 05: CONTACT', BADGE.contact, 'Tear-Out Note & Dispatch Sheet'),
    // Memo form | contact cards: side by side when there is room, otherwise on separate pages
    blocks: () => [{
      wrapClass: 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start',
      items: [
        `
        <div class="lg:col-span-7 xl:col-span-8 bg-[#FFFDF7] border-2 border-dashed border-stone-400 rounded-lg p-5 shadow-sm relative">
          <div class="flex items-center justify-between border-b border-stone-300 pb-2 mb-3">
            <span class="font-sketch text-xs font-bold text-ink">✂ TEAR-OUT DISPATCH MEMO</span>
            <span class="font-mono text-[11px] text-[#2A9D8F]">INBOX: OPEN</span>
          </div>

          <form id="contact-memo-form" class="space-y-2 sm:space-y-3 text-xs">
            <input type="checkbox" name="botcheck" class="hidden" style="display:none" tabindex="-1" autocomplete="off">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label for="memo-name" class="font-sketch font-bold text-ink block mb-1">YOUR NAME:</label>
                <input id="memo-name" name="name" type="text" required placeholder="e.g. Priya Sharma" class="w-full px-3 py-2 rounded bg-white border border-stone-300 focus:border-[#457B9D] outline-none font-sans"/>
              </div>
              <div>
                <label for="memo-email" class="font-sketch font-bold text-ink block mb-1">RETURN EMAIL:</label>
                <input id="memo-email" name="email" type="email" required placeholder="you@company.com" class="w-full px-3 py-2 rounded bg-white border border-stone-300 focus:border-[#457B9D] outline-none font-sans"/>
              </div>
            </div>

            <div>
              <label for="memo-message" class="font-sketch font-bold text-ink block mb-1">MESSAGE / PROJECT NOTE:</label>
              <textarea id="memo-message" name="message" rows="4" required placeholder="Write a quick note about a role, a collaboration, or just say hello..." class="w-full h-16 sm:h-auto px-3 py-2 rounded bg-white border border-stone-300 focus:border-[#457B9D] outline-none font-sans resize-none"></textarea>
            </div>

            <div class="pt-1 flex flex-wrap items-center justify-between gap-3">
              <button type="submit" id="memo-submit" class="px-5 py-2.5 rounded-lg bg-[#233142] hover:bg-[#457B9D] text-white font-sketch text-xs font-bold tracking-wider shadow transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait">
                STAMP & SEND NOTE ✉
              </button>
              <span id="memo-feedback" class="font-hand text-lg font-bold text-[#2A9D8F]" aria-live="polite"></span>
            </div>
          </form>

          <div id="ink-stamp-badge" class="hidden absolute bottom-4 right-5 border-4 border-[#E76F51] text-[#E76F51] px-3 py-1 rounded font-sketch font-bold text-sm tracking-widest uppercase pointer-events-none select-none bg-[#FFFDF7]/70">
            RECEIVED // DISPATCHED
          </div>
        </div>`,
        `
        <div class="lg:col-span-5 xl:col-span-4 space-y-4">
          <div class="sticky-note bg-[#D8F3DC] border border-emerald-300 rounded-xs" style="transform: rotate(1.5deg);">
            <div class="font-sketch text-xs font-bold text-emerald-900 mb-1">📬 DIRECT MAILBOX:</div>
            <a href="mailto:${PROFILE.email}" class="font-mono text-xs font-bold text-ink break-all hover:underline">${PROFILE.email}</a>
            <div class="font-sketch text-[11px] text-emerald-900 mt-1">📍 ${PROFILE.location}</div>
            <div>
              <button onclick="copyEmailAddress()" class="mt-2 px-2.5 py-1 rounded bg-white border border-emerald-400 font-sketch text-[11px] font-bold text-emerald-900 hover:bg-emerald-50 cursor-pointer">
                COPY EMAIL STICKER 📋
              </button>
            </div>
          </div>

          <div class="bg-white/85 border border-stone-300 rounded-lg p-4 space-y-2.5">
            <div class="font-sketch text-xs font-bold text-inkMuted">PINNED SOCIAL BADGES:</div>
            <div class="grid grid-cols-2 gap-2">
              ${socialBadges('p-2.5 text-xs')}
            </div>
          </div>
        </div>`,
      ],
    }],
  },
];

// -------------------------------------------------------------------------
// 4. PAGINATION: pour chapter blocks into fixed-size notebook pages
// -------------------------------------------------------------------------
const chapterContainer = document.getElementById('chapter-container');
const flipLeaf = document.getElementById('flip-leaf');
const flipBase = document.getElementById('flip-base');
const paperStack = document.querySelector('.paper-stack');
const ruledPage = document.getElementById('ruled-page');
const pageIndicator = document.getElementById('page-indicator');
const prevBtn = document.getElementById('prev-page-btn');
const nextBtn = document.getElementById('next-page-btn');
const tabButtons = document.querySelectorAll('.chapter-tab');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let pages = [];        // [{ chapter, sub, count, html }]
let currentPage = 0;
let isTurning = false;

// An invisible copy of the page, same size as the real one, used to test what fits
const measurePage = (() => {
  const m = ruledPage.cloneNode(true);
  m.removeAttribute('id');
  m.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  m.classList.add('measure-page');
  m.setAttribute('aria-hidden', 'true');
  m.inert = true;
  paperStack.append(m);
  return m;
})();
const measureBox = measurePage.querySelector('.chapter-container');

function toElement(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

// Does the page's content run past the bottom of the content area?
// (Compares layout boxes rather than scrollHeight, which isn't reliable on a hidden,
// overflow-clipped element while its entrance animation is running.)
function overflowing() {
  const flow = measureBox.firstElementChild;
  if (!flow) return false;
  const area = measureBox.getBoundingClientRect();
  const padBottom = parseFloat(getComputedStyle(measureBox).paddingBottom) || 0;
  return flow.getBoundingClientRect().bottom > area.bottom - padBottom + 1;
}
const sizeKey = () => `${measureBox.clientWidth}x${measureBox.clientHeight}`;
let lastSize = '';

// Wrapper around each page's content
const PAGE_FLOW_CLASS = 'chapter-view space-y-5';

// A group item is an HTML string, or { html, optional } for one that's dropped
// instead of starting a new page when it doesn't fit
const itemHtml = item => (typeof item === 'string' ? item : item.html);

function paginateChapter(chapterIndex) {
  const chapter = CHAPTERS[chapterIndex];
  const out = [];
  let flow;
  let placed;

  const startPage = () => {
    measureBox.innerHTML = '';
    flow = toElement(`<div class="${PAGE_FLOW_CLASS}">${chapter.header(out.length === 0)}</div>`);
    measureBox.append(flow);
    placed = 0;
  };
  const commitPage = () => out.push(measureBox.innerHTML);

  startPage();
  for (const block of chapter.blocks()) {
    if (!block.items) {
      const el = toElement(block.html);
      flow.append(el);
      if (overflowing() && placed > 0) {
        el.remove();
        // A closing note is only worth showing on a page that has room for it:
        // never start an otherwise empty page just for it
        if (block.optional) continue;
        commitPage();
        startPage();
        flow.append(el);
      }
      placed++;
      continue;
    }

    let grid;
    let placedInGroup = 0;
    const openGroup = () => {
      const more = placedInGroup > 0 ? ' <span class="opacity-60">(cont.)</span>' : '';
      const title = block.title ? `<div class="${block.titleClass}">${block.title}${more}</div>` : '';
      const group = toElement(`<section>${title}<div class="${block.wrapClass}"></div></section>`);
      flow.append(group);
      grid = group.lastElementChild;
    };

    openGroup();
    for (const item of block.items) {
      const el = toElement(itemHtml(item));
      grid.append(el);
      if (overflowing() && placed > 0) {
        el.remove();
        if (item.optional) continue;
        if (!grid.children.length) grid.parentElement.remove();
        commitPage();
        startPage();
        openGroup();
        grid.append(el);
      }
      placed++;
      placedInGroup++;
    }
    // A skipped optional item can leave a group title with nothing under it
    if (!grid.children.length) grid.parentElement.remove();
  }
  commitPage();
  measureBox.innerHTML = '';

  return out.map((html, i) =>
    // (the browser writes the attribute back as data-subpage="", hence the regex)
    html.replace(/<span data-subpage(?:="")?> · PAGE 00 OF 00<\/span>/g, out.length > 1 ? ` · PAGE ${i + 1} OF ${out.length}` : ''));
}

function paginateAll() {
  pages = [];
  CHAPTERS.forEach((_, c) => {
    const list = paginateChapter(c);
    list.forEach((html, sub) => pages.push({ chapter: c, sub, count: list.length, html }));
  });
  lastSize = sizeKey();
}

// The Tailwind CDN generates CSS for classes when they first appear in the DOM.
// Show every chapter's markup once (invisibly) so measurements use final styles.
async function warmUpStyles() {
  const fonts = ['700 16px Caveat', '400 16px "Architects Daughter"', '400 16px "Plus Jakarta Sans"',
    '700 16px "Plus Jakarta Sans"', '400 12px "JetBrains Mono"', '700 12px "JetBrains Mono"'];
  await Promise.all(fonts.map(f => document.fonts.load(f).catch(() => {})));

  // Wrapped in the same page wrapper pagination uses, so its classes are generated too
  measureBox.innerHTML = `<div class="${PAGE_FLOW_CLASS}">` + CHAPTERS.map(ch =>
    ch.header(true) + ch.header(false) +
    ch.blocks().map(b => b.items
      ? `<section><div class="${b.titleClass || ''}">${b.title || ''}<span class="opacity-60"></span></div><div class="${b.wrapClass}">${b.items.map(itemHtml).join('')}</div></section>`
      : b.html).join('')
  ).join('') + '</div>';
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  // Laying out the warm-up markup requests every font weight it uses; wait for all of them,
  // since a fallback font has different line heights and would throw the measurements off
  await document.fonts.ready;
  await new Promise(r => setTimeout(r, 60));
  measureBox.innerHTML = '';
}

// A font that arrives late changes text heights: re-flow the pages when that happens
document.fonts.addEventListener('loadingdone', () => {
  if (!pages.length) return;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => handleResize(true), 200);
});

// -------------------------------------------------------------------------
// 5. PAGE-TURN ENGINE & NAVIGATION
// -------------------------------------------------------------------------
// Page-turn length. The CSS animation reads it from --turn-ms, so change it only here.
const TURN_MS = 1100;
document.documentElement.style.setProperty('--turn-ms', `${TURN_MS}ms`);

// Frozen copy of the page as it looks right now (ids stripped so lookups still hit the live page)
function snapshotPage() {
  const clone = ruledPage.cloneNode(true);
  clone.removeAttribute('id');
  clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  clone.inert = true;
  return clone;
}

function buildLeaf(frontPage) {
  const front = document.createElement('div');
  front.className = 'flip-face flip-face--front';
  front.append(frontPage);
  front.insertAdjacentHTML('beforeend', '<div class="flip-shade"></div>');

  const back = document.createElement('div');
  back.className = 'flip-face flip-face--back';
  back.innerHTML = '<div class="flip-shade"></div>';

  flipLeaf.replaceChildren(front, back);
}

function goToPage(index, direction = 'none') {
  if (!pages.length || index < 0 || index >= pages.length || isTurning) return;

  if (direction === 'none' || reducedMotion.matches) {
    applyPage(index);
    return;
  }

  isTurning = true;
  playPaperFlipSound();
  const oldPage = snapshotPage();
  applyPage(index);

  if (direction === 'next') {
    // The current page lifts off and turns away, revealing the new one underneath
    buildLeaf(oldPage);
  } else {
    // The previous page swings back in and lands on top of the current one
    flipBase.replaceChildren(oldPage);
    flipBase.classList.add('is-active');
    buildLeaf(snapshotPage());
  }

  flipLeaf.className = 'flip-leaf';
  void flipLeaf.offsetWidth; // restart the animation
  flipLeaf.classList.add('is-active', direction === 'next' ? 'turning-next' : 'turning-prev');

  setTimeout(finishTurn, TURN_MS);
}

function finishTurn() {
  flipLeaf.className = 'flip-leaf';
  flipLeaf.replaceChildren();
  flipBase.classList.remove('is-active');
  flipBase.replaceChildren();
  isTurning = false;
  if (resizePending) {
    resizePending = false;
    handleResize(true);
  }
}

// A page normally fits, because pagination moved what didn't fit to the next page.
// On short screens a single block can be taller than a whole page on its own: shrink
// that page slightly (down to 85%) so it fits, and only scroll inside it if it still doesn't.
const MIN_PAGE_ZOOM = 0.85;

function fitPageContent() {
  const flow = chapterContainer.firstElementChild;
  if (flow) {
    flow.style.zoom = '';
    const style = getComputedStyle(chapterContainer);
    const available = chapterContainer.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const needed = flow.offsetHeight;
    if (needed > available + 1) {
      flow.style.zoom = Math.max(MIN_PAGE_ZOOM, Math.floor((available / needed) * 100) / 100);
    }
  }
  chapterContainer.classList.toggle('page-scroll', chapterContainer.scrollHeight > chapterContainer.clientHeight + 1);
}

function applyPage(index) {
  currentPage = index;
  const page = pages[index];
  chapterContainer.innerHTML = page.html;
  chapterContainer.scrollTop = 0;
  fitPageContent();

  tabButtons.forEach((btn, idx) => {
    btn.classList.toggle('active', idx === page.chapter);
    btn.setAttribute('aria-current', idx === page.chapter ? 'page' : 'false');
  });
  // On phones the tabs are one swipeable row: keep the active tab in view
  const tabRow = tabButtons[0].parentElement;
  if (tabRow.scrollWidth > tabRow.clientWidth) {
    const active = tabButtons[page.chapter];
    const offset = active.getBoundingClientRect().left - tabRow.getBoundingClientRect().left;
    tabRow.scrollTo({ left: tabRow.scrollLeft + offset - (tabRow.clientWidth - active.offsetWidth) / 2, behavior: 'smooth' });
  }

  const pad = n => String(n).padStart(2, '0');
  pageIndicator.textContent = `PAGE ${pad(index + 1)} / ${pad(pages.length)}`;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === pages.length - 1;

  const hash = '#' + pageSlug(page);
  if (location.hash !== hash) history.replaceState(null, '', hash);

  if (page.chapter === 4) bindContactMemoForm();
}

function goToChapter(chapter) {
  const idx = pages.findIndex(p => p.chapter === chapter);
  if (idx === -1 || idx === currentPage) return;
  goToPage(idx, idx > currentPage ? 'next' : 'prev');
}

function flipForward() {
  const nextIdx = (currentPage + 1) % pages.length;
  goToPage(nextIdx, nextIdx === 0 ? 'prev' : 'next');
}

function flipBackward() {
  if (currentPage > 0) goToPage(currentPage - 1, 'prev');
}

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => goToChapter(Number(btn.dataset.chapter)));
});
prevBtn.addEventListener('click', flipBackward);
nextBtn.addEventListener('click', () => {
  if (currentPage < pages.length - 1) goToPage(currentPage + 1, 'next');
});
document.getElementById('page-curl').addEventListener('click', flipForward);

function anyModalOpen() {
  return !document.getElementById('lab-modal').classList.contains('hidden') ||
         !document.getElementById('resume-modal').classList.contains('hidden');
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLabModal();
    closeResumeModal();
    return;
  }
  if (anyModalOpen()) return;
  const tag = document.activeElement && document.activeElement.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;

  if (e.key === 'ArrowRight' || e.key === ' ') {
    e.preventDefault();
    flipForward();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    flipBackward();
  }
});

// Touch screens: swipe left for the next page, right for the previous one.
// A swipe must be mostly sideways and quick, so scrolling and tapping still work.
(() => {
  const SWIPE_MIN_PX = 50;
  const SWIPE_MAX_MS = 700;
  let start = null;

  paperStack.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    // One finger only, and not while typing in the contact form
    start = e.touches.length === 1 && !e.target.closest('input, textarea, select')
      ? { x: t.clientX, y: t.clientY, time: Date.now() }
      : null;
  }, { passive: true });

  paperStack.addEventListener('touchend', (e) => {
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    const quick = Date.now() - start.time < SWIPE_MAX_MS;
    start = null;
    if (!quick || Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy) * 1.5 || anyModalOpen()) return;
    if (dx < 0) {
      if (currentPage < pages.length - 1) goToPage(currentPage + 1, 'next');
    } else {
      flipBackward();
    }
  }, { passive: true });

  paperStack.addEventListener('touchcancel', () => { start = null; }, { passive: true });

  // On touch screens the footer tip talks about swiping instead of keys
  if (matchMedia('(pointer: coarse)').matches) {
    const tip = document.getElementById('flip-tip');
    if (tip) tip.textContent = 'Tip: Swipe left or right to turn pages';
  }
})();

// URLs: #projects is the first Projects page, #projects-2 the second, and so on
function pageSlug(page) {
  return CHAPTER_SLUGS[page.chapter] + (page.sub > 0 ? `-${page.sub + 1}` : '');
}

function pageFromHash() {
  const m = location.hash.replace('#', '').toLowerCase().match(/^([a-z]+)(?:-(\d+))?$/);
  if (!m) return 0;
  let chapter = CHAPTER_SLUGS.indexOf(m[1]);
  if (chapter === -1) chapter = LEGACY_SLUGS[m[1]] ?? 0;
  const sub = m[2] ? Number(m[2]) - 1 : 0;
  const first = pages.findIndex(p => p.chapter === chapter);
  if (first === -1) return 0;
  return first + Math.min(sub, pages[first].count - 1);
}

window.addEventListener('hashchange', () => {
  const idx = pageFromHash();
  if (idx !== currentPage) goToPage(idx, idx > currentPage ? 'next' : 'prev');
});

// Re-flow pages when the notebook changes size, staying on the same part of the same chapter
let resizePending = false;
let resizeTimer = null;

function repaginate(goToChapterStart = false) {
  const cur = pages[currentPage];
  paginateAll();
  let idx = pages.findIndex(p => p.chapter === cur.chapter);
  if (!goToChapterStart) idx += Math.min(cur.sub, pages[idx].count - 1);
  applyPage(idx);
}

function handleResize(force = false) {
  if (!pages.length || (!force && sizeKey() === lastSize)) return;
  if (isTurning) {
    resizePending = true;
    return;
  }
  repaginate();
}

window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(handleResize, 200);
});

// -------------------------------------------------------------------------
// 6. PROJECT FILTER, SKILL HIGHLIGHTER, CONTACT FORM
// -------------------------------------------------------------------------
function filterProjects(category) {
  if (isTurning || category === projectFilter) return;
  projectFilter = category;
  // Filtering changes how many polaroids there are, so the chapter is re-flowed
  repaginate(true);
}

function filterSkills(category) {
  document.querySelectorAll('#chapter-container .skill-box').forEach(box => {
    const match = category === 'all' || box.dataset.skillCat === category;
    box.style.opacity = match ? '1' : '0.4';
    box.style.scale = match ? (category === 'all' ? '1' : '1.03') : '0.97';
  });
}

function bindContactMemoForm() {
  const form = document.getElementById('contact-memo-form');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const feedback = document.getElementById('memo-feedback');
    const submitBtn = document.getElementById('memo-submit');
    const stamp = document.getElementById('ink-stamp-badge');

    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return;
    delete data.botcheck;

    submitBtn.disabled = true;
    feedback.classList.remove('text-[#E76F51]');
    feedback.textContent = 'Sending...';

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio message from ${data.name}`,
          from_name: 'Portfolio Notebook',
          ...data,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || 'Send failed');

      playStampSound();
      stamp.classList.remove('hidden', 'stamp-slam');
      void stamp.offsetWidth;
      stamp.classList.add('stamp-slam');
      feedback.textContent = 'Note stamped & sent, thank you!';
      form.reset();
    } catch (err) {
      feedback.classList.add('text-[#E76F51]');
      feedback.textContent = `Couldn't send. Please email ${PROFILE.email}`;
    } finally {
      submitBtn.disabled = false;
    }
  });
}

async function copyEmailAddress() {
  try {
    await navigator.clipboard.writeText(PROFILE.email);
  } catch (e) {
    const temp = document.createElement('input');
    temp.value = PROFILE.email;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
  }
  playPaperFlipSound();
  const feedback = document.getElementById('memo-feedback');
  if (feedback) {
    feedback.classList.remove('text-[#E76F51]');
    feedback.textContent = `Copied ${PROFILE.email}!`;
  }
}

// -------------------------------------------------------------------------
// 7. PROJECT REPORT MODAL & RESUME MODAL
// -------------------------------------------------------------------------
function showModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function hideModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  if (!anyModalOpen()) document.body.style.overflow = '';
}

function openLabModal(id) {
  const idx = PROJECTS.findIndex(p => p.id === id);
  if (idx === -1) return;
  const p = PROJECTS[idx];
  playPaperFlipSound();

  document.getElementById('lab-modal-tag').textContent = `PROJECT_REPORT // BUILD_${String(idx + 1).padStart(2, '0')}`;
  document.getElementById('lab-modal-title').textContent = p.title;
  document.getElementById('lab-modal-subtitle').textContent = p.kind;

  const visual = document.getElementById('lab-modal-visual');
  if (p.img) {
    visual.innerHTML = '';
    const img = document.createElement('img');
    img.src = p.img;
    img.alt = `${p.title} screenshot`;
    img.className = 'w-full h-full object-contain';
    visual.appendChild(img);
  } else {
    visual.innerHTML = projectArt(p);
  }

  const points = document.getElementById('lab-modal-points');
  points.innerHTML = '';
  p.points.forEach(pt => {
    const li = document.createElement('li');
    li.textContent = pt;
    points.appendChild(li);
  });

  const tags = document.getElementById('lab-modal-tags');
  tags.innerHTML = '';
  p.tags.forEach(t => {
    const chip = document.createElement('span');
    chip.className = 'font-mono text-[11px] px-2 py-0.5 rounded bg-white border border-stone-300 text-ink';
    chip.textContent = t;
    tags.appendChild(chip);
  });

  const links = document.getElementById('lab-modal-links');
  links.innerHTML = '';
  const addLink = (href, label, cls) => {
    const a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.className = `px-4 py-2 rounded-lg font-sketch text-xs font-bold tracking-wider shadow transition-colors ${cls}`;
    a.textContent = label;
    links.appendChild(a);
  };
  if (p.live) addLink(p.live, 'VISIT LIVE SITE ↗', 'bg-[#2A9D8F] hover:bg-[#21867A] text-white');
  if (p.github) addLink(p.github, 'VIEW SOURCE ON GITHUB ↗', 'bg-[#233142] hover:bg-[#457B9D] text-white');
  (p.links || []).forEach(l => addLink(l.href, l.label, 'bg-white border border-stone-400 hover:border-ink text-ink'));
  if (!p.live && !p.github && !(p.links || []).length) {
    const note = document.createElement('span');
    note.className = 'font-hand text-lg font-bold text-inkMuted';
    note.textContent = 'Want to know more? Ask me about this one in Chapter 05 ✉';
    links.appendChild(note);
  }

  showModal('lab-modal');
}

function closeLabModal() {
  hideModal('lab-modal');
}

function openResumeModal() {
  playPaperFlipSound();
  const frame = document.getElementById('resume-frame');
  if (frame.getAttribute('src') !== PROFILE.resume) frame.setAttribute('src', PROFILE.resume);
  showModal('resume-modal');
}

function closeResumeModal() {
  hideModal('resume-modal');
}

// -------------------------------------------------------------------------
// 8. PENCIL TRAIL: a faint graphite line follows the pencil cursor over the
//    paper and fades away. Mouse only, and off when reduced motion is asked for.
// -------------------------------------------------------------------------
(() => {
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const FADE_MS = 650;      // how long a stroke stays visible
  const MAX_POINTS = 160;

  const canvas = document.createElement('canvas');
  canvas.className = 'pencil-trail';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const ctx = canvas.getContext('2d');

  let points = [];          // { x, y, t, lift }: lift = pencil was off the paper before this point
  let frame = 0;
  let onPaper = false;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(innerWidth * dpr);
    canvas.height = Math.round(innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    const now = performance.now();
    points = points.filter(p => now - p.t < FADE_MS);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.lineCap = 'round';
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1];
      const b = points[i];
      if (b.lift) continue;
      const life = 1 - (now - b.t) / FADE_MS;
      ctx.strokeStyle = `rgba(30, 37, 48, ${(0.3 * life).toFixed(3)})`;
      ctx.lineWidth = 0.7 + life;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    frame = points.length ? requestAnimationFrame(draw) : 0;
  }

  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !finePointer.matches || reducedMotion.matches) return;
    // Only on the paper itself: not on the desk, inside a form field, or behind an open window
    const paper = e.target.closest?.('.ruled-page') && !e.target.closest('input, textarea, select');
    if (!paper) {
      onPaper = false;
      return;
    }
    const now = performance.now();
    const coalesced = e.getCoalescedEvents?.() || [];
    const events = coalesced.length ? coalesced : [e];
    events.forEach((ev, i) => {
      points.push({ x: ev.clientX, y: ev.clientY, t: now, lift: !onPaper && i === 0 });
    });
    onPaper = true;
    if (points.length > MAX_POINTS) points = points.slice(-MAX_POINTS);
    if (!frame) frame = requestAnimationFrame(draw);
  }, { passive: true });

  // Mouse left the window
  document.addEventListener('mouseout', e => { if (!e.relatedTarget) onPaper = false; });
})();

// -------------------------------------------------------------------------
// 9. INIT
// -------------------------------------------------------------------------
(async () => {
  await warmUpStyles();
  paginateAll();
  applyPage(pageFromHash());
})();
