// Folder structure data
// Each folder has an id, name, parent (null for root folders), type, and optional content

export const folders = [
  // Root folders (shown on desktop)
  {
    id: 1,
    name: 'About Me',
    parent: null,
    type: 'folder',
    icon: 'folder',
  },
  {
    id: 2,
    name: 'Projects',
    parent: null,
    type: 'folder',
    icon: 'folder',
  },
  {
    id: 3,
    name: 'Skills',
    parent: null,
    type: 'folder',
    icon: 'folder',
  },
  {
    id: 4,
    name: 'Experience',
    parent: null,
    type: 'folder',
    icon: 'folder',
  },
  {
    id: 5,
    name: 'Contact',
    parent: null,
    type: 'folder',
    icon: 'folder',
  },
  {
    id: 6,
    name: 'Education',
    parent: null,
    type: 'folder',
    icon: 'folder',
  },

  // About Me contents
  {
    id: 101,
    name: 'bio.txt',
    parent: 1,
    type: 'file',
    icon: 'text',
    content: `Aditya Kulkarni
Burnaby, British Columbia, Canada

Software Engineer at Bridgemark Advisors Ltd.

Bachelor of Science in Computing Science
Simon Fraser University
September 2020 – December 2024`,
  },
  {
    id: 102,
    name: 'resume.pdf',
    parent: 1,
    type: 'file',
    icon: 'pdf',
    content: 'resume.pdf',
  },
  {
    id: 103,
    name: 'resume.txt',
    parent: 1,
    type: 'file',
    icon: 'text',
    content: `Aditya Kulkarni
(778)-227-3607 | adityakul0314@gmail.com | aditya-kulkarni | Ad1tya-007

Experience

Bridgemark Advisors Ltd.                    June 2025 – Present
Software Engineer                           Vancouver, Canada
• Built AlphaScript AI, an AI medical scribe using React and TypeScript, with live transcription, customizable templates, and crash-safe audio and transcript recovery via IndexedDB so clinicians can continue visits after browser refreshes or crashes.
• Delivered full-stack billing with Stripe Elements, subscriptions, webhooks, and invoices; synchronized subscription and payment state in MongoDB and shipped in-app transaction history for subscription-gated workflows on web and mobile.
• Implemented real-time job notifications using WebSockets and React Query with automatic reconnect and exponential backoff; removed access tokens from socket URLs to reduce leakage risk in logs and proxies.
• Owned release automation on AWS ECR and ECS and GitHub Actions CI for frontend and backend, including container builds, ECS task definition updates, and deploys that wait for service stability before finishing.
• Added Jest and Cypress test coverage on critical clinical and billing flows to catch regressions before release.

Pielabs                                     October 2024 – December 2024
Software Engineer Intern                    Vancouver, Canada
• Contributed reusable functions and test flows to a cross-platform mobile automation framework using Swift and Appium, reducing manual testing effort for Android apps.
• Improved input handling and swipe gesture reliability across different device configurations for automated UI tests.
• Collaborated with the engineering team to integrate the testing system into the CI/CD pipeline so automated tests ran consistently with new updates.

Nightingale Security                        November 2022 – July 2023
Software Engineer Intern                    Vancouver, Canada
• Developed a React and TypeScript dashboard that improved planning and monitoring of drone missions, replacing older Angular components.
• Implemented real-time mission updates and location tracking using Leaflet.js, Redux, and backend API endpoints.
• Used React Query to improve client-side caching and data fetching performance, reducing load times and improving UI responsiveness; wrote Cypress end-to-end tests for core mission workflows.

Projects

Axiom | Research Engine                     December 2026 – Present
• Built the Next.js research workspace with live SSE run graph, plan and evidence review with citation provenance, follow-up lineage, shareable read-only reports, and full-history run search.
• Architected a durable multi-agent research pipeline using FastAPI, LangGraph, and Postgres with supervisor, researcher, critic, and synthesizer roles, a 10-state run machine, pause/resume/cancel, and worker recovery that preserves completed task outputs after restart.
• Designed two-stage human approval for plans and evidence, binding each decision to a SHA-256 snapshot and rejecting stale mutations before synthesis.
• Hardened the agent pipeline against direct and indirect prompt injection using rate limits, deterministic and LLM gates, nonced untrusted-data framing, hidden-text stripping on fetched pages, and an admin audit trail.

Education

Simon Fraser University                     September 2020 – December 2024
Bachelor of Science in Computing Science    Vancouver, Canada

Technical Skills

Frontend: React, Next.js, TypeScript, Tailwind, Redux, React Query, React Native
Backend: Node.js, Express, FastAPI, MongoDB, PostgreSQL, Supabase, MySQL
AI and Agents: LangGraph, prompt injection defenses, real-time transcription workflows
Infrastructure and Tools: AWS (ECS, ECR), GitHub Actions, Stripe, WebSockets, IndexedDB, Git, Figma, CI/CD
Testing: Jest, Cypress, Appium`,
  },

  // Projects contents - nested folders
  {
    id: 201,
    name: 'prodlines',
    parent: 2,
    type: 'folder',
    icon: 'folder',
  },
  {
    id: 202,
    name: 'Axiom',
    parent: 2,
    type: 'folder',
    icon: 'folder',
  },
  {
    id: 203,
    name: 'whatsapp-cli',
    parent: 2,
    type: 'folder',
    icon: 'folder',
  },

  // Prodlines project contents
  {
    id: 2011,
    name: 'README.md',
    parent: 201,
    type: 'file',
    icon: 'markdown',
    content: `# ProdLines

A dashboard that shows production code ownership across your engineering team. Connect GitHub repos and see who owns the most lines currently in production—only merged code counts.

## What it does

- **Production LOC leaderboard** — Real ownership metrics based on what's actually shipped, not vanity stats
- **Multi-repo dashboard** — Connect several repos and see an overview across your team
- **Trend tracking** — Compare snapshots over time to see how LOC and contributor counts change
- **Notifications** — Email, Discord, and Slack alerts when stats sync
- **Read-only access** — Uses GitHub OAuth; no tokens stored and no writes to your repos

## Tech stack

- **Next.js 16** (App Router) · **React 19**
- **Supabase** — Auth (GitHub OAuth), Postgres, RLS
- **TanStack Query** · **Redux Toolkit**
- **Tailwind CSS** · **Radix UI**
- **Vercel** — Hosting & Analytics

## Links

- Live: prodlines.vercel.app
- Repo: github.com/Ad1tya-007/prodlines`,
  },
  {
    id: 2012,
    name: 'screenshots',
    parent: 201,
    type: 'folder',
    icon: 'folder',
  },

  // Prodlines - Screenshots folder
  {
    id: 20121,
    name: 'prodlines1.jpeg',
    parent: 2012,
    type: 'file',
    icon: 'image',
    content: '/src/data/projects/prodlines/prodlines1.jpeg',
  },
  {
    id: 20122,
    name: 'prodlines2.jpeg',
    parent: 2012,
    type: 'file',
    icon: 'image',
    content: '/src/data/projects/prodlines/prodlines2.jpeg',
  },
  {
    id: 20123,
    name: 'prodlines3.jpeg',
    parent: 2012,
    type: 'file',
    icon: 'image',
    content: '/src/data/projects/prodlines/prodlines3.jpeg',
  },
  {
    id: 20124,
    name: 'prodlines4.jpeg',
    parent: 2012,
    type: 'file',
    icon: 'image',
    content: '/src/data/projects/prodlines/prodlines4.jpeg',
  },

  // Axiom project contents
  {
    id: 2021,
    name: 'README.md',
    parent: 202,
    type: 'file',
    icon: 'markdown',
    content: `# Axiom

Durable research engine. Research that survives failure.

Axiom plans a question, gathers evidence, checks citations, and writes a report. A person approves the evidence before synthesis. The run is stored in Postgres, so a worker can restart without throwing away completed tasks.

## What it does

- **Planned research runs** — A supervisor plans the question, then researchers gather evidence through a tool gateway
- **Citation checks** — A critic validates citations before a person approves the evidence
- **Human approval** — Synthesis waits until the evidence is approved
- **Durable runs** — Pause, resume, cancel, and worker restart keep completed tasks
- **Evaluation suite** — Twenty fixed questions score completion, citation precision, evidence coverage, and recovery

## Tech stack

- **Next.js 16** · **React 19**
- **FastAPI** · **Pydantic** · **SQLAlchemy**
- **PostgreSQL** · **LangGraph**
- **Vercel** — Frontend
- **Railway** — API and worker

## Links

- Live: use-axiom.vercel.app
- Repo: github.com/Ad1tya-007/Axiom`,
  },
  {
    id: 2022,
    name: 'screenshots',
    parent: 202,
    type: 'folder',
    icon: 'folder',
  },

  // Axiom - Screenshots folder
  {
    id: 20221,
    name: '08-home.png',
    parent: 2022,
    type: 'file',
    icon: 'image',
    content: '/src/data/projects/axiom/08-home.png',
  },
  {
    id: 20222,
    name: '09-composer.png',
    parent: 2022,
    type: 'file',
    icon: 'image',
    content: '/src/data/projects/axiom/09-composer.png',
  },
  {
    id: 20223,
    name: '10-run-arrived.png',
    parent: 2022,
    type: 'file',
    icon: 'image',
    content: '/src/data/projects/axiom/10-run-arrived.png',
  },
  {
    id: 20224,
    name: '14-approval.png',
    parent: 2022,
    type: 'file',
    icon: 'image',
    content: '/src/data/projects/axiom/14-approval.png',
  },
  {
    id: 20225,
    name: '15-completed.png',
    parent: 2022,
    type: 'file',
    icon: 'image',
    content: '/src/data/projects/axiom/15-completed.png',
  },
  {
    id: 20226,
    name: '16-report.png',
    parent: 2022,
    type: 'file',
    icon: 'image',
    content: '/src/data/projects/axiom/16-report.png',
  },
  {
    id: 20227,
    name: '17-citation-drawer.png',
    parent: 2022,
    type: 'file',
    icon: 'image',
    content: '/src/data/projects/axiom/17-citation-drawer.png',
  },
  {
    id: 20228,
    name: '20-evaluations.png',
    parent: 2022,
    type: 'file',
    icon: 'image',
    content: '/src/data/projects/axiom/20-evaluations.png',
  },

  // whatsapp-cli project contents (no screenshots)
  {
    id: 2031,
    name: 'README.md',
    parent: 203,
    type: 'file',
    icon: 'markdown',
    content: `# whatsapp-cli

A TypeScript command-line tool that sends WhatsApp messages from the terminal using a personal WhatsApp account. The published binary is \`wacli\`, available on npm as \`@adityakul0314/wacli\`.

## What it does

- **Send from the terminal** — Text messages and supported files (images, documents) to a phone number or a saved contact
- **Contact lookup** — \`-c\` matches saved contacts first, then offers an interactive picker of up to 5 candidates
- **Chat and account tools** — List recent chats, list contacts, check whether a number is on WhatsApp, show the logged-in account, and log out
- **QR login** — First run prints a QR code; scan it from WhatsApp → Linked Devices. The session is stored in \`~/.wacli\`
- **Safe media rules** — Video files are rejected and are never sent as playable media or as documents

## Highlights

- Command registry: each CLI command is a module under \`src/cli/commands/\` and loads automatically
- Shared client lifecycle: connect → run command → destroy → exit
- Reads WhatsApp Web Store data for chats and contacts so current ID formats keep working
- Uses system Chrome when present, otherwise bundled Chromium, and fails fast on a mismatched browser profile
- Clears stale Chrome lock files after unclean exits so the next command can start

## Tech stack

- **TypeScript** · **Node.js 16+**
- **whatsapp-web.js** (pinned fork for current WhatsApp Web IDs)
- **Commander** · **@inquirer/select** · **qrcode-terminal**
- **Puppeteer / Chrome** for the WhatsApp Web session

## How to run

Install from npm:

\`\`\`bash
npm install -g @adityakul0314/wacli
wacli --help
wacli me
wacli send -n 14165551234 -m "Hello from CLI"
wacli send -c "Mom" -f ./photo.jpg -m "From today"
wacli list -l 10
\`\`\`

Or from source:

\`\`\`bash
git clone https://github.com/Ad1tya-007/whatsapp-cli.git
cd whatsapp-cli
npm install
npm run build
npm run dev -- me
\`\`\`

Phone numbers need a country code and no \`+\`, spaces, or dashes (for example \`14165551234\`).

## Links

- Repo: https://github.com/Ad1tya-007/whatsapp-cli
- npm: https://www.npmjs.com/package/@adityakul0314/wacli
- License: MIT`,
  },

  // Skills contents
  {
    id: 301,
    name: 'frontend.txt',
    parent: 3,
    type: 'file',
    icon: 'text',
    content: `Frontend
React, Next.js, TypeScript, Tailwind, Redux, React Query, React Native`,
  },
  {
    id: 302,
    name: 'backend.txt',
    parent: 3,
    type: 'file',
    icon: 'text',
    content: `Backend
Node.js, Express, FastAPI, MongoDB, PostgreSQL, Supabase, MySQL`,
  },
  {
    id: 303,
    name: 'ai_and_agents.txt',
    parent: 3,
    type: 'file',
    icon: 'text',
    content: `AI and Agents
LangGraph, prompt injection defenses, real-time transcription workflows`,
  },
  {
    id: 304,
    name: 'infrastructure_and_tools.txt',
    parent: 3,
    type: 'file',
    icon: 'text',
    content: `Infrastructure and Tools
AWS (ECS, ECR), GitHub Actions, Stripe, WebSockets, IndexedDB, Git, Figma, CI/CD`,
  },
  {
    id: 305,
    name: 'testing.txt',
    parent: 3,
    type: 'file',
    icon: 'text',
    content: `Testing
Jest, Cypress, Appium`,
  },

  // Experience contents
  {
    id: 401,
    name: 'Bridgemark.txt',
    parent: 4,
    type: 'file',
    icon: 'text',
    content: `Bridgemark Advisors Ltd.
Software Engineer
June 2025 – Present
Vancouver, Canada

• Built AlphaScript AI, an AI medical scribe using React and TypeScript, with live transcription, customizable templates, and crash-safe audio and transcript recovery via IndexedDB so clinicians can continue visits after browser refreshes or crashes.
• Delivered full-stack billing with Stripe Elements, subscriptions, webhooks, and invoices; synchronized subscription and payment state in MongoDB and shipped in-app transaction history for subscription-gated workflows on web and mobile.
• Implemented real-time job notifications using WebSockets and React Query with automatic reconnect and exponential backoff; removed access tokens from socket URLs to reduce leakage risk in logs and proxies.
• Owned release automation on AWS ECR and ECS and GitHub Actions CI for frontend and backend, including container builds, ECS task definition updates, and deploys that wait for service stability before finishing.
• Added Jest and Cypress test coverage on critical clinical and billing flows to catch regressions before release.`,
  },
  {
    id: 402,
    name: 'Pielabs.txt',
    parent: 4,
    type: 'file',
    icon: 'text',
    content: `Pielabs
Software Engineer Intern
October 2024 – December 2024
Vancouver, Canada

• Contributed reusable functions and test flows to a cross-platform mobile automation framework using Swift and Appium, reducing manual testing effort for Android apps.
• Improved input handling and swipe gesture reliability across different device configurations for automated UI tests.
• Collaborated with the engineering team to integrate the testing system into the CI/CD pipeline so automated tests ran consistently with new updates.`,
  },
  {
    id: 403,
    name: 'Nightingale_Security.txt',
    parent: 4,
    type: 'file',
    icon: 'text',
    content: `Nightingale Security
Software Engineer Intern
November 2022 – July 2023
Vancouver, Canada

• Developed a React and TypeScript dashboard that improved planning and monitoring of drone missions, replacing older Angular components.
• Implemented real-time mission updates and location tracking using Leaflet.js, Redux, and backend API endpoints.
• Used React Query to improve client-side caching and data fetching performance, reducing load times and improving UI responsiveness; wrote Cypress end-to-end tests for core mission workflows.`,
  },

  // Contact contents
  {
    id: 501,
    name: 'email.txt',
    parent: 5,
    type: 'file',
    icon: 'text',
    content: 'adityakul0314@gmail.com',
  },
  {
    id: 502,
    name: 'phone.txt',
    parent: 5,
    type: 'file',
    icon: 'text',
    content: '(778)-227-3607',
  },
  {
    id: 503,
    name: 'social_links.txt',
    parent: 5,
    type: 'file',
    icon: 'text',
    content: `GitHub: github.com/Ad1tya-007
LinkedIn: linkedin.com/in/aditya-kulkarni-a4a46523a`,
  },
  {
    id: 504,
    name: 'location.txt',
    parent: 5,
    type: 'file',
    icon: 'text',
    content: 'Burnaby, British Columbia, Canada',
  },

  // Education contents
  {
    id: 601,
    name: 'simon_fraser_university.txt',
    parent: 6,
    type: 'file',
    icon: 'text',
    content: `Simon Fraser University
Bachelor of Science in Computing Science
September 2020 – December 2024
Vancouver, Canada`,
  },
];

export const DESKTOP_ID = 'desktop';
export const TRASH_ID = 'trash';

export const desktopFolder = {
  id: DESKTOP_ID,
  name: 'Desktop',
  parent: null,
  type: 'folder',
  icon: 'folder',
};

export const trashFolder = {
  id: TRASH_ID,
  name: 'Trash',
  parent: null,
  type: 'folder',
  icon: 'folder',
};

// Helper functions
export const getFolderById = (id) => {
  if (id === DESKTOP_ID) return desktopFolder;
  if (id === TRASH_ID) return trashFolder;
  return folders.find((folder) => folder.id === id);
};

export const getChildrenOfFolder = (parentId) => {
  if (parentId === DESKTOP_ID) {
    return folders.filter((folder) => folder.parent === null);
  }
  if (parentId === TRASH_ID) {
    return [];
  }
  return folders.filter((folder) => folder.parent === parentId);
};

export const getRootFolders = () => {
  return folders.filter((folder) => folder.parent === null);
};

export const getPathSegments = (folderId) => {
  if (folderId === DESKTOP_ID) {
    return [{ id: DESKTOP_ID, name: 'Desktop' }];
  }
  if (folderId === TRASH_ID) {
    return [{ id: TRASH_ID, name: 'Trash' }];
  }

  const segments = [];
  let currentFolder = getFolderById(folderId);

  while (currentFolder) {
    segments.unshift({ id: currentFolder.id, name: currentFolder.name });
    currentFolder = currentFolder.parent
      ? getFolderById(currentFolder.parent)
      : null;
  }

  return segments;
};

export const searchItems = (query) => {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return folders.filter((item) => item.name.toLowerCase().includes(needle));
};
