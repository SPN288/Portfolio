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
    id: 'graphsoc',
    featured: true,
    title: 'Graph SOC with Talos',
    category: 'backend',
    kind: 'Graph-Based Security Operations Center',
    img: null, // no screenshot yet: a hand-drawn graph illustration is shown instead
    points: [
      'Built a graph-based SOC prototype integrating Talos REST APIs with FalkorDB to correlate security incidents across hosts, users, attacker IPs and MITRE ATT&CK techniques.',
      'Developed a three-agent workflow for triage, investigation and response, using graph queries and algorithms to correlate alerts, assess attack blast radius and identify paths to critical assets.',
      'Implemented persistent case memory, analyst feedback and versioned playbooks so previous verdicts can inform future investigations.',
    ],
    tags: ['FalkorDB', 'Cypher', 'MCP', 'Docker Compose', 'Talos REST API', 'MITRE ATT&CK'],
    live: null,
    github: null,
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
    tags: ['React', 'TypeScript', 'Chrome DevTools API', 'Vite'],
    live: null,
    github: 'https://github.com/SPN288/ArashAid_app',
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
    github: 'https://github.com/SPN288/codetolive',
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
  {
    id: 'thoughtsheet',
    title: 'Thoughtsheet',
    category: 'frontend',
    kind: 'Web App',
    img: 'assets/Thoughtsheet.png',
    points: [
      'A simple website where users can add their thoughts and quotes to the site’s collection.',
      'Takes input through a form and then adds it to the page.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://spn288.github.io/Thoughtsheet/',
    github: 'https://github.com/SPN288/Thoughtsheet',
  },
  {
    id: 'santa',
    title: 'Secret Santa',
    category: 'frontend',
    kind: 'Form Page',
    img: 'assets/santa.png',
    points: ['A Secret Santa form page created using HTML, CSS and JavaScript.'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://spn288.github.io/elfster_clone/',
    github: 'https://github.com/SPN288/elfster_clone',
  },
  {
    id: 'bookapi',
    title: 'Book API',
    category: 'backend',
    kind: 'REST API',
    img: 'assets/bkapi.png',
    points: ['A book database REST API built as a backend project using Node.js, with MongoDB as the database.'],
    tags: ['Node.js', 'MongoDB', 'REST'],
    live: null,
    github: 'https://github.com/SPN288/BookAPI',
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
    title: 'B.Sc. in Computer Science & System Engineering @ KIIT University',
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
    const duration = 0.28;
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
// 3. CHAPTER TEMPLATES
// -------------------------------------------------------------------------
let currentChapter = 0;
let isTurning = false;

const checkSvg = (color) => `
  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2.5" y="3" width="17" height="17" rx="2" stroke="#1E2530" stroke-width="1.6" transform="rotate(-3 11 11.5)"/>
    <path d="M6 12.5L10 16.5L21 4" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="ink-draw"/>
  </svg>`;

// Hand-drawn security graph, used where a project has no screenshot (Graph SOC)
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

function projectVisual(p, i) {
  if (!p.img) return graphArt();
  return `<img src="${p.img}" alt="${p.title} screenshot" loading="lazy" class="w-full h-full object-cover object-top"/>`;
}

function projectCard(p, i) {
  const tilt = [-1.8, 1.4, -1, 1.8, -1.4, 1, -2, 1.6, -0.8, 1.2][i % 10];
  const tape = ['', 'bg-[#A8DADC]/75', 'bg-[#F4978E]/60'][i % 3];
  return `
    <button type="button" onclick="openLabModal('${p.id}')" data-project-cat="${p.category}" data-featured="${p.featured ? 'yes' : 'no'}"
      class="project-card polaroid cursor-pointer relative text-left w-full" style="transform: rotate(${tilt}deg);">
      <div class="masking-tape w-20 h-5 mx-auto -mt-5 mb-2 ${tape}"></div>
      <div class="bg-stone-100 rounded-xs border border-stone-200 h-36 overflow-hidden relative">
        ${projectVisual(p, i)}
        <span class="absolute bottom-1.5 right-2 font-mono text-[10px] text-slate-600 bg-white/85 px-1.5 rounded">FIG 2.${i + 1}</span>
      </div>
      <div class="mt-2 text-center">
        <div class="font-hand text-2xl font-bold text-ink leading-tight">“${p.title}”</div>
        <div class="text-[11px] text-inkMuted">${p.kind} • Click for report ↗</div>
        ${p.featured ? `<div class="flex flex-wrap justify-center gap-1 mt-1.5">${p.tags.slice(0, 4).map(t => `<span class="font-mono text-[9.5px] px-1.5 py-0.5 rounded bg-[#F8F3E6] border border-stone-300 text-ink">${t}</span>`).join('')}</div>` : ''}
      </div>
    </button>`;
}

const chapters = [
  // -----------------------------------------------------------------------
  // CHAPTER 01: ABOUT
  // -----------------------------------------------------------------------
  () => `
    <div class="chapter-view space-y-6">
      <div class="flex flex-wrap items-center gap-3 pr-24">
        <span class="font-hand text-lg text-[#2A9D8F] font-bold">★ Subject: Full-Stack Engineering · Backend & APIs</span>
        <svg class="w-10 h-7 text-ink" viewBox="0 0 48 32" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <rect x="8" y="4" width="32" height="20" rx="2" class="ink-draw"/>
          <path d="M3 24H45L42 29H6L3 24Z" class="ink-draw"/>
          <path d="M15 12L19 15L15 18M23 18H29" stroke="#2A9D8F" stroke-linecap="round"/>
        </svg>
      </div>

      <div>
        <p class="font-sketch text-sm text-inkMuted mb-1">Hello, I'm</p>
        <h1 class="font-hand text-4xl sm:text-5xl font-bold text-ink leading-tight">
          <span class="highlight-yellow">SATYA PRAKASH NIRALA</span>
          <span class="font-sketch text-xl sm:text-2xl text-inkMuted block sm:inline sm:ml-2">// FULL STACK DEVELOPER</span>
        </h1>
        <svg class="w-64 h-3 mt-1 text-[#2A9D8F]" viewBox="0 0 260 12" fill="none" aria-hidden="true">
          <path d="M2 8C65 2 180 11 258 4" stroke="currentColor" stroke-width="3" stroke-linecap="round" class="ink-draw"/>
        </svg>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-1">

        <!-- Taped polaroid portrait -->
        <div class="lg:col-span-5 flex flex-col items-center">
          <div class="polaroid w-full max-w-[280px] relative" style="transform: rotate(-2.5deg);">
            <div class="masking-tape w-24 h-6 mx-auto -mt-6 mb-2" style="transform: rotate(-2deg);"></div>
            <div class="bg-[#E8F1F5] rounded-xs border border-stone-200 aspect-square overflow-hidden relative">
              <img src="assets/profile-pic.jpg" alt="Portrait of Satya Prakash Nirala" class="w-full h-full object-cover"/>
              <span class="absolute bottom-1.5 right-2 font-mono text-[10px] text-slate-600 bg-white/80 px-1.5 rounded">FIG 1.1</span>
            </div>
            <p class="font-hand text-center text-xl font-bold text-ink mt-2">"Backend-first, full-stack always"</p>
          </div>
        </div>

        <!-- Bio, sticky note, ID card -->
        <div class="lg:col-span-7 space-y-5">
          <div class="bg-white/75 border border-stone-300 rounded-lg p-4 shadow-xs space-y-2.5">
            <div class="font-sketch text-xs font-bold text-[#2A9D8F] uppercase tracking-wider">// Notebook Entry #001 — Introduction</div>
            <p class="text-sm sm:text-[15px] text-ink leading-relaxed">
              Hi, I'm <strong>Satya</strong>, a Full Stack Developer working as an
              <span class="highlight-teal">Assistant System Engineer at TCS</span> in Bengaluru. I have professional experience with
              <strong>React.js, Angular, Node.js, Express.js, PostgreSQL and MongoDB</strong>, focused on REST APIs, database integration and debugging applications across the stack.
            </p>
            <p class="text-sm text-inkMuted leading-relaxed">
              Outside work I build hands-on projects with <strong class="text-ink">Redis, Docker, graph databases and agent-based workflows</strong>, like a graph-based Security Operations Center on FalkorDB and a Chrome DevTools extension for API debugging. I graduated in Computer Science & System Engineering from KIIT University in 2025.
            </p>
            <div class="flex flex-wrap gap-2 pt-1">
              <button onclick="renderChapter(1, 'next')" class="px-3.5 py-1.5 rounded-lg bg-[#233142] hover:bg-[#2A9D8F] text-white font-sketch text-xs font-bold tracking-wider shadow transition-colors cursor-pointer">SEE MY PROJECTS →</button>
              <button onclick="renderChapter(3, 'next')" class="px-3.5 py-1.5 rounded-lg bg-white border border-stone-400 hover:border-ink text-ink font-sketch text-xs font-bold tracking-wider transition-colors cursor-pointer">EXPERIENCE</button>
              <button onclick="openResumeModal()" class="px-3.5 py-1.5 rounded-lg bg-white border border-stone-400 hover:border-ink text-ink font-sketch text-xs font-bold tracking-wider transition-colors cursor-pointer">READ RESUME</button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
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
          </div>
        </div>

      </div>
    </div>
  `,

  // -----------------------------------------------------------------------
  // CHAPTER 02: PROJECTS
  // -----------------------------------------------------------------------
  () => {
    const featured = PROJECTS.filter(p => p.featured);
    const earlier = PROJECTS.filter(p => !p.featured);
    return `
    <div class="chapter-view space-y-5">
      <div class="flex flex-wrap items-end justify-between gap-3 pr-24">
        <div>
          <span class="px-2.5 py-0.5 bg-[#E9C46A]/60 border border-amber-400/50 rounded font-sketch text-xs font-bold text-ink">[CHAPTER 02: PROJECTS]</span>
          <h2 class="font-hand text-3xl sm:text-4xl font-bold text-ink mt-1">Build Log & Project Polaroids</h2>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-1.5 font-sketch text-xs" role="group" aria-label="Filter projects">
        ${PROJECT_FILTERS.map(f => `
          <button onclick="filterProjects('${f.key}')" data-filter="${f.key}"
            class="project-filter-btn px-2.5 py-1 rounded border text-ink cursor-pointer transition-all ${f.cls}">${f.label}</button>`).join('')}
      </div>

      <div class="font-sketch text-xs font-bold text-ink underline decoration-[#E9C46A] decoration-4 underline-offset-4 pt-1">★ FEATURED BUILDS</div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 pt-3">
        ${featured.map((p) => projectCard(p, PROJECTS.indexOf(p))).join('')}
      </div>

      <div class="font-sketch text-xs font-bold text-inkMuted underline decoration-stone-300 decoration-4 underline-offset-4 pt-4">EARLIER BUILDS</div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 pt-3">
        ${earlier.map((p) => projectCard(p, PROJECTS.indexOf(p))).join('')}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-5 items-center pt-2">
        <div class="md:col-span-7 bg-[#FFF8DC] border border-amber-300 rounded-lg p-3.5">
          <span class="font-hand text-xl font-bold text-ink">
            ✎ Field note: from graph-based security tooling and DevTools extensions to full-stack coding platforms. Click any polaroid for the full report and links.
          </span>
        </div>
        <div class="md:col-span-5">
          <div class="sticky-note bg-[#F4978E] text-ink rounded-xs border border-rose-400/50" style="transform: rotate(-2deg);" onclick="window.open('${PROFILE.github}', '_blank', 'noopener')">
            <div class="font-sketch text-xs font-bold underline mb-1">MORE ON GITHUB:</div>
            <p class="font-hand text-xl font-bold">github.com/SPN288 ↗</p>
          </div>
        </div>
      </div>
    </div>`;
  },

  // -----------------------------------------------------------------------
  // CHAPTER 03: SKILLS
  // -----------------------------------------------------------------------
  () => `
    <div class="chapter-view space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3 pr-24">
        <div>
          <span class="px-2.5 py-0.5 bg-[#E76F51]/25 border border-[#E76F51]/50 rounded font-sketch text-xs font-bold text-[#C84B31]">[CHAPTER 03: SKILLS & STACK]</span>
          <h2 class="font-hand text-3xl sm:text-4xl font-bold text-ink mt-1">Subject-Wise Technical Notes</h2>
        </div>
      </div>

      <div class="flex flex-wrap gap-1.5 font-sketch text-xs" role="group" aria-label="Highlight a skill group">
        <button onclick="filterSkills('all')" class="px-2.5 py-1 rounded bg-[#233142] text-white cursor-pointer">Show All</button>
        ${SKILLS.map(s => `
          <button onclick="filterSkills('${s.cat}')" class="px-2.5 py-1 rounded border text-ink cursor-pointer ${s.btn}">Highlight ${s.label.charAt(0) + s.label.slice(1).toLowerCase()}</button>`).join('')}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-1">
        ${SKILLS.map((s, i) => `
          <div data-skill-cat="${s.cat}" class="skill-box bg-white/85 border-2 ${s.border} rounded-lg p-4 shadow-xs transition-all duration-300" style="transform: rotate(${[-0.6, 0.5, -0.4, 0.6, -0.5][i % 5]}deg);">
            <div class="flex items-center justify-between border-b border-dashed border-stone-300 pb-2 mb-2">
              <span class="font-sketch text-xs font-bold" style="color: ${s.color}">SUBJECT ${String.fromCharCode(65 + i)} // ${s.label}</span>
              <span class="font-mono text-[10px] text-inkMuted">${s.items.length} ITEMS</span>
            </div>
            <ul>
              ${s.items.map(item => `
                <li class="skill-check">
                  ${checkSvg(s.color)}
                  <span class="font-hand text-2xl font-bold text-ink leading-none">${item}</span>
                </li>`).join('')}
            </ul>
          </div>`).join('')}

        <div class="sticky-note bg-[#FFF8DC] border border-amber-300 rounded-xs self-start" style="transform: rotate(1.4deg);">
          <div class="font-sketch text-xs font-bold text-amber-900 mb-1">✎ STUDY NOTE:</div>
          <p class="font-hand text-xl font-bold text-ink leading-snug">
            Backend depth (APIs, auth, SQL + NoSQL + graph) with a frontend range from Angular to React Native.
          </p>
          <a href="${PROFILE.leetcode}" target="_blank" rel="noopener" onclick="event.stopPropagation()" class="inline-block mt-2 font-mono text-[11px] bg-white px-2.5 py-1 rounded border border-stone-300 text-ink hover:border-ink">
            PRACTICE LOG: LEETCODE ↗
          </a>
        </div>
      </div>
    </div>
  `,

  // -----------------------------------------------------------------------
  // CHAPTER 04: EXPERIENCE & EDUCATION
  // -----------------------------------------------------------------------
  () => `
    <div class="chapter-view space-y-5">
      <div class="pr-24">
        <span class="px-2.5 py-0.5 bg-[#F4A261]/45 border border-orange-400/60 rounded font-sketch text-xs font-bold text-ink">[CHAPTER 04: EXPERIENCE & LOGBOOK]</span>
        <h2 class="font-hand text-3xl sm:text-4xl font-bold text-ink mt-1">Work, Education & Certifications</h2>
      </div>

      <div class="relative pl-7 border-l-2 border-dashed border-[#E76F51] space-y-4 ml-2">
        ${EXPERIENCE.map(e => `
          <div class="bg-white/85 border border-stone-300 rounded-lg p-4 shadow-xs relative">
            <span class="w-4 h-4 rounded-full border-2 border-white shadow absolute -left-[37px] top-5" style="background-color: ${e.color}"></span>
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
              <span class="font-mono text-xs font-bold px-2 py-0.5 rounded ${e.textOnColor}" style="background-color: ${e.color}">${e.dates}</span>
              <span class="font-sketch text-xs font-bold ${e.noteColor || ''}" style="${e.noteColor ? '' : `color: ${e.color}`}">${e.note}</span>
            </div>
            <h3 class="font-hand text-2xl font-bold text-ink leading-tight">${e.title}</h3>
            <div class="font-sketch text-xs text-inkMuted">📍 ${e.place}</div>
            ${e.points.length ? `
              <ul class="list-disc pl-5 mt-2 space-y-1 text-xs sm:text-sm text-inkMuted leading-relaxed">
                ${e.points.map(pt => `<li>${pt}</li>`).join('')}
              </ul>` : ''}
          </div>`).join('')}
      </div>

      <div class="pt-2">
        <div class="font-sketch text-xs font-bold text-ink mb-3">📎 PINNED CERTIFICATIONS:</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${CERTIFICATIONS.map(c => `
            <div class="sticky-note rounded-xs border border-stone-300/70 !cursor-default" style="background-color: ${c.bg}; transform: rotate(${c.tilt}deg);">
              <p class="font-hand text-xl font-bold text-ink leading-snug">${c.name}</p>
              <div class="font-mono text-[10px] text-inkMuted mt-1.5">${c.by}</div>
            </div>`).join('')}
        </div>
      </div>
    </div>
  `,

  // -----------------------------------------------------------------------
  // CHAPTER 05: CONTACT
  // -----------------------------------------------------------------------
  () => `
    <div class="chapter-view space-y-5">
      <div class="pr-24">
        <span class="px-2.5 py-0.5 bg-[#457B9D]/25 border border-[#457B9D]/50 rounded font-sketch text-xs font-bold text-[#457B9D]">[CHAPTER 05: CONTACT]</span>
        <h2 class="font-hand text-3xl sm:text-4xl font-bold text-ink mt-1">Tear-Out Note & Dispatch Sheet</h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        <div class="lg:col-span-7 bg-[#FFFDF7] border-2 border-dashed border-stone-400 rounded-lg p-5 shadow-sm relative">
          <div class="flex items-center justify-between border-b border-stone-300 pb-2 mb-3">
            <span class="font-sketch text-xs font-bold text-ink">✂ TEAR-OUT DISPATCH MEMO</span>
            <span class="font-mono text-[11px] text-[#2A9D8F]">INBOX: OPEN</span>
          </div>

          <form id="contact-memo-form" class="space-y-3 text-xs">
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
              <textarea id="memo-message" name="message" rows="4" required placeholder="Write a quick note about a role, a collaboration, or just say hello..." class="w-full px-3 py-2 rounded bg-white border border-stone-300 focus:border-[#457B9D] outline-none font-sans resize-none"></textarea>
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
        </div>

        <div class="lg:col-span-5 space-y-4">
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
            <div class="grid grid-cols-2 gap-2 font-mono text-xs">
              <a href="${PROFILE.github}" target="_blank" rel="noopener" class="p-2.5 rounded border border-stone-300 bg-[#F8F3E6] hover:border-[#233142] text-ink font-semibold text-center transition-colors">GitHub ↗</a>
              <a href="${PROFILE.linkedin}" target="_blank" rel="noopener" class="p-2.5 rounded border border-stone-300 bg-[#E0F2FE] hover:border-[#457B9D] text-ink font-semibold text-center transition-colors">LinkedIn ↗</a>
              <a href="${PROFILE.leetcode}" target="_blank" rel="noopener" class="p-2.5 rounded border border-stone-300 bg-[#FEF3C7] hover:border-amber-500 text-ink font-semibold text-center transition-colors">LeetCode ↗</a>
              <button onclick="openResumeModal()" class="p-2.5 rounded border border-stone-300 bg-[#FCE7F3] hover:border-rose-400 text-ink font-semibold text-center transition-colors cursor-pointer">Resume.pdf</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  `,
];

// -------------------------------------------------------------------------
// 4. PAGE-TURN ENGINE & NAVIGATION
// -------------------------------------------------------------------------
const chapterContainer = document.getElementById('chapter-container');
const flipLeaf = document.getElementById('flip-leaf');
const pageIndicator = document.getElementById('page-indicator');
const prevBtn = document.getElementById('prev-page-btn');
const nextBtn = document.getElementById('next-page-btn');
const tabButtons = document.querySelectorAll('.chapter-tab');

function renderChapter(index, direction = 'none') {
  if (index < 0 || index >= chapters.length || isTurning) return;

  if (direction !== 'none') {
    isTurning = true;
    playPaperFlipSound();
    flipLeaf.classList.remove('turning-next', 'turning-prev');
    void flipLeaf.offsetWidth; // force reflow so the animation restarts
    flipLeaf.classList.add(direction === 'next' ? 'turning-next' : 'turning-prev');

    setTimeout(() => applyChapterDOM(index), 230);
    setTimeout(() => {
      flipLeaf.classList.remove('turning-next', 'turning-prev');
      isTurning = false;
    }, 620);
  } else {
    applyChapterDOM(index);
  }
}

function applyChapterDOM(index) {
  currentChapter = index;
  chapterContainer.innerHTML = chapters[index]();

  tabButtons.forEach((btn, idx) => {
    btn.classList.toggle('active', idx === index);
    btn.setAttribute('aria-current', idx === index ? 'page' : 'false');
  });

  pageIndicator.textContent = `PAGE 0${index + 1} / 0${chapters.length}`;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === chapters.length - 1;

  const hash = '#' + CHAPTER_SLUGS[index];
  if (location.hash !== hash) history.replaceState(null, '', hash);

  // Keep the top of the new page in view on small screens
  const shell = document.getElementById('notebook-shell');
  if (shell.getBoundingClientRect().top < 0) shell.scrollIntoView({ behavior: 'smooth', block: 'start' });

  if (index === 4) bindContactMemoForm();
}

function flipForward() {
  const nextIdx = (currentChapter + 1) % chapters.length;
  renderChapter(nextIdx, nextIdx === 0 ? 'prev' : 'next');
}

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = Number(btn.dataset.chapter);
    if (target === currentChapter) return;
    renderChapter(target, target > currentChapter ? 'next' : 'prev');
  });
});

prevBtn.addEventListener('click', () => {
  if (currentChapter > 0) renderChapter(currentChapter - 1, 'prev');
});

nextBtn.addEventListener('click', () => {
  if (currentChapter < chapters.length - 1) renderChapter(currentChapter + 1, 'next');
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
    if (currentChapter > 0) renderChapter(currentChapter - 1, 'prev');
  }
});

window.addEventListener('hashchange', () => {
  const idx = chapterFromHash();
  if (idx !== currentChapter) renderChapter(idx, idx > currentChapter ? 'next' : 'prev');
});

function chapterFromHash() {
  const slug = location.hash.replace('#', '').toLowerCase();
  const idx = CHAPTER_SLUGS.indexOf(slug);
  if (idx !== -1) return idx;
  return LEGACY_SLUGS[slug] ?? 0;
}

// -------------------------------------------------------------------------
// 5. PROJECT FILTER, SKILL HIGHLIGHTER, CONTACT FORM
// -------------------------------------------------------------------------
function filterProjects(category) {
  document.querySelectorAll('.project-card').forEach(card => {
    const match = category === 'all' ||
      (category === 'featured' ? card.dataset.featured === 'yes' : card.dataset.projectCat === category);
    card.classList.toggle('is-dimmed', !match);
  });
  document.querySelectorAll('.project-filter-btn').forEach(btn => {
    const active = btn.dataset.filter === category;
    btn.style.boxShadow = active ? '0 0 0 2px #1E2530' : '';
    btn.style.fontWeight = active ? '700' : '';
  });
}

function filterSkills(category) {
  document.querySelectorAll('.skill-box').forEach(box => {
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
// 6. PROJECT REPORT MODAL & RESUME MODAL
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
    visual.innerHTML = graphArt();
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
  if (!p.live && !p.github) {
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
// 7. INIT
// -------------------------------------------------------------------------
renderChapter(chapterFromHash(), 'none');
