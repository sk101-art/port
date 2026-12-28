const G_ = 'https://github.com/sk101-art/',
  D = 'https://sk101-art.github.io/',
  $ = (i) => document.getElementById(i),
  html = document.documentElement;
const LV3 = ['Beginner', 'Intermediate', 'Pro'];
__PROJECTS__;

const PROJECTS = [
  [
    'autosre',
    'Auto-SRE',
    '18 of 18',
    'test incidents given the right service and fix',
    'When a server breaks, four AI agents argue over the cause and test the fix in a sandbox before it runs. It also blocked all 6 destructive plans. Built with a team at a hackathon.',
    D + 'tcp/',
    G_ + 'tcp',
  ],
  [
    'hermes',
    'HERMES',
    '104',
    'tests saved from one bad update',
    'Finds unsafe packages in a codebase, updates them and proves that the update works. Run on 31 real repositories.',
    D + 'hermes/',
    G_ + 'hermes',
  ],
  [
    'forex',
    'FX Move Forecast',
    '90%',
    'of real moves landed inside the forecast range',
    'Forecasts how far a currency could move around an economic event. Tested over 4,081 event hours, with the rules fixed before the test.',
    D + 'forex/',
    G_ + 'forex',
  ],
  [
    'daemon',
    'Daemon Hour',
    '200+',
    'people used it live, in 25 teams',
    'The platform behind a college tech event, running on the day itself.',
    'https://daemon-hour.vercel.app',
    G_ + 'daemon',
  ],
  [
    'civicpulse',
    'CivicPulse',
    '686',
    'tests passing across 67 API routes',
    'Records road damage and repairs with evidence signed on the phone that took it.',
    'https://civic-pulse-cyan-ten.vercel.app',
    G_ + 'CivicPulse',
  ],
];

// the real interface inside each screenshot, in percent: x, y, w, h, name. The agents rebuild it piece by piece.
const UI = {
  autosre: [
    [0.8, 1.2, 18, 97, 'Sidebar'],
    [20, 1.4, 79, 6.2, 'Top bar'],
    [20.5, 9.5, 70, 10.5, 'Incident'],
    [20.5, 23, 76.5, 11, 'Run scenario'],
    [20.5, 36, 76.5, 12.3, 'Pipeline'],
    [20.5, 50.5, 38, 34.3, 'Agent debate'],
    [59.2, 50.5, 37.8, 34.3, 'Sandbox stages'],
    [20.5, 86.8, 38, 10, 'Policy gate'],
    [59.2, 86.8, 39.5, 11.5, 'Recovery'],
  ],
  hermes: [
    [0, 0, 17, 100, 'Sidebar'],
    [18.5, 0.5, 79, 6, 'Path'],
    [19.5, 9.3, 40, 15, 'Verdict'],
    [71, 9.3, 27, 7, 'Sync'],
    [19.5, 26.5, 78, 8.7, 'Ask'],
    [19.5, 37.8, 78, 40.8, 'Ready fixes'],
    [19.5, 81, 27.2, 19, 'mitmproxy'],
    [46.7, 81, 25.2, 19, 'excalidraw'],
    [72, 81, 25.5, 19, 'fastapi'],
  ],
  forex: [
    [0, 0, 99, 5.6, 'Top bar'],
    [0, 5.7, 14.4, 94.3, 'Sidebar'],
    [15.3, 8.4, 83, 5.4, 'Notice'],
    [15.3, 15.5, 83, 9, 'Market now'],
    [15.3, 26.8, 83, 10.4, 'Quick guide'],
    [15.3, 39.4, 27.2, 21.6, 'EURUSD'],
    [43.1, 39.4, 27.2, 21.6, 'GBPUSD'],
    [70.9, 39.4, 27.2, 21.6, 'USDJPY'],
    [15.3, 62.3, 83, 21.8, 'More pairs'],
    [15.3, 86, 83, 12.2, 'Cost by hour'],
  ],
  daemon: [
    [15.8, 22.9, 68.4, 54.2, 'Console'],
    [18.7, 27.4, 17.3, 45, 'Hourglass'],
    [37.8, 27.4, 30, 6, 'Title'],
    [37.8, 35, 42.8, 6.8, 'Status'],
    [37.8, 43, 42.8, 8.2, 'Team ID'],
    [37.8, 52.5, 42.8, 8.3, 'Access code'],
    [37.8, 62.3, 42.8, 6.3, 'Engage'],
  ],
  civicpulse: [
    [0, 0, 17, 100, 'Sidebar'],
    [17.2, 0, 82, 8.6, 'Top bar'],
    [19.4, 12.5, 45, 11, 'Greeting'],
    [85.8, 15.5, 11.4, 6.5, 'Report'],
    [19.4, 27.5, 78, 12.2, 'Counts'],
    [19.4, 43.5, 44.6, 56, 'My reports'],
    [65.8, 43.5, 31.4, 23.8, 'Contribution'],
    [65.8, 70.2, 31.4, 27, 'Pilot area'],
  ],
};
$('work').insertAdjacentHTML(
  'beforeend',
  PROJECTS.map(
    (p) =>
      `<article class="plate" id="${p[0]}"><a class="slab q" data-b="ui" data-ui="${p[0]}" href="${p[5]}"><span class="shot" ${p[0] === 'civicpulse' ? 'style="aspect-ratio:1200/587"' : ''}><img src="img/${p[0]}.jpg" alt="Screenshot of ${p[1]}"></span></a><div class="txt q" data-b="img"><h3 class="num" data-form>${p[1]}</h3><p class="tl">${INFO[p[0]].tag}</p><p>${INFO[p[0]].home}</p><ul class="does">${INFO[p[0]].does.map((d) => `<li>${d}</li>`).join('')}</ul><p class="by">${INFO[p[0]].by}</p><div class="l"><a href="#project-${p[0]}">How it works</a><a href="${p[5]}">Open it</a><a href="${p[6]}">See the code</a></div></div></article>`,
  ).join(''),
);
$('rail').innerHTML = [
  ['President, Mobile App Development Club', '2026–27 AY'],
  ['Secretary, Mobile App Development Club', '2025–26 AY'],
  ['Co-host, Quantum X, Game Design track', '2025–26 AY'],
  ['President, STEM Club', '2024–25 AY'],
  ['Winner, Turn Coat Competition, SARGAM', '2024'],
]
  .map((r) => `<li class="q" data-b="img"><b>${r[0]}</b><span>${r[1]}</span></li>`)
  .join('');
$('tags').innerHTML = [
  ['SAP Certified, Generative AI Developer', 'SAP, 2026'],
  ['AI and Innovation: How MongoDB Enables a Resilient AI Strategy', 'MongoDB skill badge, July 2026'],
  ['Building AI Agents with MongoDB', 'MongoDB skill badge, July 2026'],
  ['Building AI-Powered Search with MongoDB Vector Search', 'MongoDB skill badge, July 2026'],
  ['Building RAG Apps Using MongoDB', 'MongoDB skill badge, July 2026'],
  ['MongoDB Basics for Students', 'MongoDB skill badge, July 2026'],
  ['Agent Builder', 'Dataiku, 2026'],
  ['Generative AI Practitioner', 'Dataiku, 2026'],
  ['Core Designer', 'Dataiku, 2026'],
  ['Cloud Computing', 'NPTEL'],
  ['Prompt Engineering and Programming with OpenAI', 'Columbia+'],
  ['Linux and Git', 'SINE IIT Bombay'],
]
  .map((r) => `<li class="q" data-b="img">${r[0]}<span>${r[1]}</span></li>`)
  .join('');

const SIG = __SIGNATURE__,
  AGENTS = [
    'Python',
    'TypeScript',
    'JavaScript',
    'Java',
    'C',
    'SQL',
    'FastAPI',
    'Next.js',
    'React',
    'PostgreSQL',
    'SQLite',
    'Prisma',
    'Ollama',
    'RAG',
    'Embeddings',
    'AI agents',
    'LLMs',
    'PyTorch',
    'n8n',
    'Git',
    'Linux',
    'MongoDB',
    'Leaflet',
    'Playwright',
  ],
  M = AGENTS.length;
let seed = 9;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
  soft = (x) => {
    x = Math.max(0, Math.min(1, x));
    return x * x * (3 - 2 * x);
  },
  still = matchMedia('(prefers-reduced-motion:reduce)').matches;
