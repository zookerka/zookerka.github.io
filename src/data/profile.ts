// All site copy lives here. No need to touch the layout.

export type Link = { label: string; href: string; handle?: string };

export type Project = {
  name: string;
  kicker: string;
  year: string;
  description: string;
  highlights: string[];
  tags: string[];
  image: string;
  imageAlt: string;
  // Long-form write-up shown in the project's pop-up
  details: ProjectDetails;
};

export type ProjectDetails = {
  summary: string;
  sections: { title: string; items: string[] }[];
};

export const profile = {
  name: "Dmitrii",
  role: "Software Engineer",
  years: 6,
  // second part renders dimmed
  headline: ["I build systems that stay fast", "and stay out of the way."],
  tagline:
    "Six years of backends, frontends and everything in between. Lately, teaching models to make sense of the world from above.",
  focus: "computer vision · remote sensing",

  about: [
    "Generalist by design: Python, C, C++ and TypeScript, from the database schema to the last pixel of the UI.",
    "I'm most at home where architecture meets performance. The right index, a queue on SKIP LOCKED or a hot loop rewritten in C++ usually beats adopting yet another framework.",
    "These days most of my time goes into ML, specifically how models see the planet from orbit and from a few hundred metres up.",
  ],

  experience: [
    {
      title: "Backend",
      text: "Services and APIs in Python and TypeScript. FastAPI, asyncio, Node, queues, caches, outboxes: the boring reliability that doesn't page you at 3 a.m.",
    },
    {
      title: "Frontend",
      text: "React and TypeScript. Interfaces that don't lag, don't need a manual, and look like someone actually thought about them.",
    },
    {
      title: "Trading bots",
      text: "Low-latency crypto bots: WebSocket feeds, in-memory order books, uvloop, and a profiler instead of gut feeling.",
    },
    {
      title: "Automation",
      text: "Scripts and pipelines that eat routine work. The best automation is the kind everyone forgets exists, because it just works.",
    },
  ],

  research: {
    title: "CV for satellite and aerial imagery",
    text: "A research project at the intersection of computer vision and remote sensing: detecting and analysing objects in satellite scenes and UAV footage, from geodata preprocessing to models that hold up across altitude, season and lighting.",
    tags: ["PyTorch", "YOLO", "ViT", "SAM", "GDAL", "rasterio", "ONNX"],
  },

  stack: [
    { label: "languages", items: ["Python", "C", "C++", "TypeScript", "SQL", "Bash"] },
    { label: "backend", items: ["FastAPI", "asyncio", "Node.js", "PostgreSQL", "Redis", "SQLAlchemy", "WebSockets"] },
    { label: "frontend", items: ["React", "Vite", "Tailwind", "TanStack Query"] },
    { label: "infra", items: ["Docker", "Linux", "GitHub Actions", "Caddy", "Prometheus", "Grafana"] },
  ],
  learning: ["PyTorch", "Computer Vision", "Transformers", "Remote Sensing", "ONNX Runtime"],

  projects: [
    {
      name: "Driftwatch",
      kicker: "Self-hosted website and API monitoring",
      year: "2026",
      description:
        "Watches pages and APIs, pulls out the data you care about with CSS/XPath, JSONPath or a plain-English description for an LLM, and alerts you on Telegram, a signed webhook or a live dashboard when a rule fires, like “price dropped below 100”.",
      highlights: [
        "Job queue lives in PostgreSQL: SKIP LOCKED and leases, no Celery",
        "Transactional outbox, so no lost or phantom alerts",
        "Two-layer SSRF defence, including DNS rebinding",
        "450+ tests against real Postgres and Redis, 93% coverage",
      ],
      tags: ["Python 3.13", "FastAPI", "PostgreSQL", "Redis", "React 19", "aiogram", "Claude API", "Docker"],
      image: "projects/driftwatch.png",
      imageAlt: "Driftwatch dashboard: active watches and recent alerts",
      details: {
        summary:
          "Driftwatch is a self-hosted platform for watching websites and APIs. It fetches pages on a schedule, extracts the fields that matter, keeps a versioned history of them and sends an alert when a rule matches. I built all of it: the API, the workers and scraping, the AI extraction, the Telegram bot, the dashboard and the deployment.",
        sections: [
          {
            title: "Architecture",
            items: [
              "A FastAPI API, a scheduler and workers (one of them drives headless Chromium for JavaScript-heavy pages), plus an optional Telegram bot, all around one PostgreSQL database.",
              "The job queue lives in that same database. Redis holds caches, rate-limit buckets and live events streamed to the dashboard over SSE.",
              "The React 19 dashboard uses TypeScript types generated from the API's OpenAPI schema, so frontend and backend cannot drift apart silently.",
            ],
          },
          {
            title: "Key engineering decisions",
            items: [
              "Job queue on PostgreSQL with SKIP LOCKED, leases and dedupe instead of Celery: one less moving part, and jobs commit in the same transaction as the data.",
              "Alerts go through a transactional outbox, so a worker crashing mid-check never loses an alert or sends one for a change that was rolled back.",
              "Two-layer SSRF defence: URL validation plus connect-time IP checks, which also stops DNS rebinding.",
              "Threshold rules are edge-triggered: one alert per crossing, not one per check.",
              "LLM cost control: results cached by content, input measured before sending, per-user token budgets, and no silent truncation.",
              "The Telegram bot is just another API client, with no back door into the database.",
            ],
          },
          {
            title: "Security and reliability",
            items: [
              "JWT access tokens with rotating httpOnly refresh cookies and reuse detection, API keys, Argon2 hashes, rate limits, CSP and HSTS.",
              "Webhooks signed with HMAC-SHA256, with a replay window and idempotency keys that stay stable across retries.",
              "Retries with exponential backoff, dead jobs with a retry button, and auto-pause with a “watch failing” alert after repeated failures.",
            ],
          },
          {
            title: "Testing and delivery",
            items: [
              "450+ backend and bot tests at 93% coverage, run against real PostgreSQL and Redis in throwaway containers. mypy --strict and ruff in CI.",
              "A concurrency suite where 8 workers with 4 slots each race over 500 jobs, and every job runs exactly once.",
              "An end-to-end test in CI: sign up, watch the demo shop, force a price change, and check that a correctly signed webhook arrives.",
              "Docker Compose for dev and prod, Caddy with automatic HTTPS, tag-to-deploy from GitHub Actions, backups, and Prometheus metrics with a Grafana dashboard.",
            ],
          },
        ],
      },
    },
    {
      name: "Verto",
      kicker: "Privacy-first posture monitor",
      year: "2026",
      description:
        "A desktop app that watches your posture through the webcam and gently nudges you to sit up. It calibrates to your own baseline instead of a textbook-perfect pose.",
      highlights: [
        "Computer vision runs fully on-device; raw frames are never uploaded or stored",
        "Delayed reminders react to sustained changes, not every fidget",
        "Sensitivity adapts to camera angle and desk height",
        "Site: Next.js App Router, Tailwind, Framer Motion, Cloudflare Workers",
      ],
      tags: ["Computer Vision", "On-device ML", "TypeScript", "React 19", "Next.js", "Zod"],
      image: "projects/verto.png",
      imageAlt: "Verto interface: posture quality, calibration and head-and-shoulders tracking",
      details: {
        summary:
          "Verto is a desktop app that helps you notice when you slouch. It reads your posture from the webcam, compares it with your own calibrated upright baseline and reminds you only when poor posture lasts. All processing happens on your machine. I built the Python desktop app and its marketing site.",
        sections: [
          {
            title: "How it works",
            items: [
              "OpenCV captures the webcam and MediaPipe finds pose landmarks. Nothing leaves the device.",
              "The posture signal compares the mouth and chin area with the shoulder line: a normalised distance in front view, an angle in side view.",
              "Calibration records your own upright baseline, so the app judges you against yourself, not against a textbook pose.",
              "A reminder timer reacts only to sustained deviation, so it doesn't nag you every time you shift in your chair.",
            ],
          },
          {
            title: "Desktop app (PySide6)",
            items: [
              "A guided onboarding flow checks the camera and calibration before monitoring starts, and comes back if setup was cancelled.",
              "Camera opening and preview run on worker threads, so the interface stays responsive.",
              "A dashboard with live metrics and a posture history graph, styled with design tokens and a Qt stylesheet.",
              "Cameras are remembered by their stable system ID rather than a fragile OpenCV index, and you can import your own reminder sounds.",
            ],
          },
          {
            title: "Making it robust",
            items: [
              "Settings are written atomically (temporary file, flush, replace), so a crash can't leave a half-written file.",
              "A versioned settings schema with migrations from older formats. A corrupted file is kept aside as .broken and defaults are restored.",
              "Config, cache and logs go to the correct per-OS directories. The reset tools have a dry-run mode and refuse to run while the app is open.",
              "Tests use temporary directories and never touch the real camera, notifications or user settings.",
            ],
          },
          {
            title: "Website",
            items: [
              "Next.js App Router, Tailwind and Framer Motion, deployed on Cloudflare Workers.",
              "Waitlist and support forms share Zod schemas between client and server, with a honeypot and rate limiting against spam.",
              "Typecheck, lint, Vitest unit tests and Playwright end-to-end tests.",
            ],
          },
        ],
      },
    },
    {
      name: "Futures Copy Bot",
      kicker: "Crypto trade bot for USDT-M futures",
      year: "2026",
      description:
        "Mirrors positions from signal portfolios onto Bitget USDT-M futures in near real time: same ticker, side and leverage, sized as a share of your own balance, and closed as soon as the source closes. Every open and close lands in Telegram with its PnL.",
      highlights: [
        "Bitget REST client written from scratch, with HMAC-signed requests",
        "Position size derived from balance %, so it scales with any account",
        "PostgreSQL ledger of every trade, entry, exit and PnL",
        "Telegram bot for portfolios, open and closed trades, locked to allow-listed users",
      ],
      tags: ["Python", "Bitget API", "USDT-M futures", "PostgreSQL", "aiogram", "Telegram"],
      image: "projects/futures-copy-bot.png",
      imageAlt: "Futures Copy Bot: USDT-M futures dashboard with PnL, win rate and Telegram trade alerts (demo data)",
      details: {
        summary:
          "A Python service that copy-trades crypto futures. It follows the open positions of signal portfolios, opens the same trades on Bitget USDT-M futures sized to the account's own balance, closes them when the source closes, and reports every step to Telegram.",
        sections: [
          {
            title: "How it works",
            items: [
              "A loop polls the source portfolios about once a second, with jitter, and compares their open positions with what the bot already holds.",
              "For a new signal it computes size = balance × position share × leverage ÷ price, using the ask for longs and the bid for shorts, then places a market order on Bitget.",
              "Each trade is recorded in PostgreSQL. When the source position disappears, the bot closes it on the exchange, calculates PnL in USDT and in percent, and updates the portfolio balance.",
              "Several portfolios can run side by side, each with its own exchange API keys.",
            ],
          },
          {
            title: "Safe to leave running",
            items: [
              "Positions opened before the bot started are ignored, so a restart never re-opens old trades.",
              "Signals are de-duplicated by their external ID per portfolio, and failed ones (an untradable ticker, a rejected order) are remembered instead of retried in a loop.",
              "A resized position is told apart from a closed one, so the bot doesn't close a trade by mistake.",
              "Tiny positions under 2% of the balance are skipped. HTTP calls have timeouts and retries with backoff, and balances are synced from the exchange on start.",
            ],
          },
          {
            title: "Exchange and Telegram",
            items: [
              "A Bitget REST client written from scratch: HMAC-SHA256 signed requests, leverage setup, market open and close, partial close, positions and prices.",
              "Telegram alerts for every open, close and error, with entry, margin, notional and PnL.",
              "An aiogram 3 bot that shows portfolios, open trades and closed trades with PnL. It answers only allow-listed users and splits long reports to fit Telegram's message limit.",
            ],
          },
        ],
      },
    },
  ] satisfies Project[],

  // Contacts. Example: { label: "Telegram", href: "https://t.me/username", handle: "@username" }
  links: [
    { label: "Email", href: "mailto:dmitriidevv@proton.me", handle: "dmitriidevv@proton.me" },
  ] as Link[],
};
