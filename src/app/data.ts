import { AI, CLOUD, COMMERCE } from "./chapters";

export const profile = {
  name: "Michael Galindez",
  role: "Senior Software Engineer",
  focus: "AI Automation · Cloud Systems · Integrations",
  location: "Medellín, Colombia · Remote",
  email: "michaelgalindez274@gmail.com",
  linkedin: "https://linkedin.com/in/michaelgalindez",
  github: "https://github.com/R6Doc",
  cv: "/Michael-Galindez-CV.pdf",
};

export const stats = [
  { value: "5+", label: "years shipping production software" },
  { value: "12+", label: "brands supported on Shopify" },
  { value: "11", label: "restaurant locations on the Toast app" },
  { value: "30+", label: "client repos in an AI agent pipeline" },
];

export const pillars = [
  {
    title: "AI Automation",
    text: "Agents that do the work end to end: headless Claude Code, MCP servers, multi-agent pipelines with human approval, and self-hosted LLMs on my own GPU server.",
  },
  {
    title: "Cloud & Systems",
    text: "Serverless pipelines on AWS (Lambda, EventBridge, API Gateway, SAM), webhook services, and the small always-on infrastructure that keeps them running.",
  },
  {
    title: "Integrations & Product",
    text: "Toast POS, Stripe, Sage Intacct, PeopleVine, Shopify, Trello, Supabase — connecting the tools a business already uses, plus the apps and storefronts on top.",
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  tag: string;
  summary: string;
  problem: string;
  built: string[];
  impact: string[];
  stack: string[];
  link?: { label: string; href: string };
  samples?: { src: string; alt: string; width: number; height: number }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "art-studio",
    title: "Art Studio",
    client: "Sports bar and a lifestyle brand",
    tag: "AI Automation",
    summary:
      "A private web app where a marketing team types a request and an AI agent produces the finished, editable asset in Figma, Canva, Instagram Edits or Illustrator.",
    problem:
      "Game-day social posts were made as flattened AI images. Every late change — a new kickoff time, a cancelled game — meant regenerating or hand-fixing the whole piece.",
    built: [
      "Zero-dependency Node server that runs headless Claude Code per request (stream-json, session resume, budget caps) behind a mobile-friendly chat UI.",
      "Figma mode: text-free AI background plates, keyed cutouts, 3D type via the Plugin API, and every fact on its own named, editable layer.",
      "Canva mode for a second brand, and a Video mode that edits Reels in Instagram Edits through a secure helper relaying 267 MCP tools over Tailscale.",
      "Deterministic export: Figma → SVG with live text → Illustrator COM → editable .ai with post and story artboards.",
    ],
    impact: [
      "A late time change costs about $0.06 instead of a full regeneration.",
      "Captioned, trimmed Reels returned in about 2 minutes.",
      "Non-technical staff use it from a phone or iPad — no terminal.",
    ],
    stack: ["Node.js", "Claude Code", "MCP", "Figma API", "Canva", "Illustrator COM", "Python", "Tailscale"],
    samples: [
      { src: "/work/nfl-gameday-story.webp", alt: "NFL game-day story: a running player in an orange jersey over tall blue NFL GAMEDAY lettering, with the teams, time and date", width: 1080, height: 1920 },
      { src: "/work/after-hours-story.webp", alt: "Fashion story: an ace of hearts card reading After Hours Collection, on red envelopes with pearls and playing cards", width: 1080, height: 1920 },
      { src: "/work/nba-tipoff-story.webp", alt: "NBA story: two players reaching for the ball above two match-ups with tip-off times and the date", width: 1080, height: 1920 },
      { src: "/work/private-event-post.webp", alt: "Holiday post: a decorated wreath beside the words Closing at 4 PM for a private event", width: 1080, height: 1350 },
    ],
  },
  {
    slug: "ordering-app",
    title: "Restaurant ordering app",
    client: "Restaurant group · 11 locations",
    tag: "Mobile + Cloud",
    summary:
      "Lead developer on a React Native ordering and loyalty app integrated with Toast POS, with a Node / PostgreSQL backend on AWS Lambda.",
    problem:
      "The app ran against Toast's sandbox, loyalty lived on the phone, live card payments failed, and every launch downloaded megabytes of menus.",
    built: [
      "Moved the app and backend to live Toast orders, menus and payments; order creation is now verified server-side so it can't be tampered with.",
      "Server-side loyalty engine (1 pt per pre-tax dollar, tier multipliers, idempotent on the Toast order GUID) and in-store receipt claims.",
      "Upgraded Expo SDK 54 → 57 (React Native 0.86, React 19.2) with isolated EAS Update preview channels and CI builds.",
      "Fixed menu-modifier sync and a dining-option bug that tagged every order as a third-party delivery.",
    ],
    impact: [
      "137 of the app's 195 commits.",
      "Removed a 14 MB menu preload; modifier lookups went from 36–93 ms to ~7 ms.",
      "Verified loyalty points on live orders across locations.",
    ],
    stack: ["React Native", "Expo / EAS", "TypeScript", "Node.js", "PostgreSQL", "AWS Lambda", "Toast POS", "Auth0"],
  },
  {
    slug: "zadok",
    title: "Zadok Jewelers",
    client: "Luxury jewelry and watch retailer, Texas",
    tag: "Shopify",
    summary:
      "Ongoing Shopify engineering since January 2025 for a luxury jeweler: a certified pre-owned watch experience, servicing pages and automated product uploads.",
    problem:
      "Watch launches arrived as raw brand assets and strict specifications, and every product, filter and tracking event had to be right before going live.",
    built: [
      "Certified pre-owned experience: 360° viewer built from 36 images, metafield-driven specs, banners for 23 watch families and scoped filters.",
      "Python uploader that turns a brand's asset delivery into complete Shopify drafts, about 50 metafields and 16 images each, with a report of what is missing.",
      "Servicing-prices page with info modals, seasonal campaign pages, and analytics tracking to the brand's specification.",
      "Store-wide improvements: typed price ranges, accessible breadcrumbs, and FAQ sections staff can edit without code.",
    ],
    impact: ["260+ commits in almost two years.", "36 watches prepared by one automated run."],
    stack: ["Shopify OS 2.0", "Liquid", "Admin GraphQL", "Metafields", "Python", "Pillow"],
    link: { label: "zadok.com", href: "https://zadok.com" },
  },
  {
    slug: "intacct",
    title: "PeopleVine → Sage Intacct",
    client: "Private members' club",
    tag: "Cloud Integration",
    summary:
      "A serverless daily job that posts membership payments from PeopleVine into Sage Intacct as AR invoices — idempotent and refund-aware.",
    problem:
      "Finance was re-keying membership payments, and the original webhook-based design broke because of a malformed template payload upstream.",
    built: [
      "AWS SAM stack: EventBridge schedule → Lambda pulling the last 24 h of processed payments over a JWT-authenticated REST API.",
      "Find-or-create customers, create AR invoices and apply payments through Intacct's XML gateway.",
      "Deterministic invoice numbers so retries never double-post; zero-net refunds are skipped.",
      "Diagnosed the webhook failure from CloudWatch logs and replaced it with the scheduled design.",
    ],
    impact: ["Validated end to end against the client's sandboxes.", "Safe to re-run at any time."],
    stack: ["Python", "AWS Lambda", "EventBridge", "SAM", "CloudWatch", "REST", "XML APIs"],
  },
  {
    slug: "product-pipeline",
    title: "Product Onboarding Pipeline",
    client: "Two home-décor stores",
    tag: "Automation",
    summary:
      "From vendor link to Shopify draft: an intake app, a Trello design queue and a worker that publishes approved products to one or both stores.",
    problem: "Two home-décor stores tracked new products in a messy shared spreadsheet, then rebuilt each one by hand in Shopify.",
    built: [
      "Invite-only Next.js + Supabase app with four roles and row-level security on every table.",
      "Paste a vendor URL to prefill the product from Shopify JSON, JSON-LD and Open Graph data.",
      "Each submission creates a structured Trello card with zipped photos for the design team.",
      "A Node / TypeScript worker turns approved cards into Shopify drafts and comments the result back on the card.",
    ],
    impact: ["No more spreadsheet hand-offs between submitter, designer and developer.", "66 automated tests passing."],
    stack: ["Next.js", "Supabase", "PostgreSQL RLS", "Trello API", "Shopify Admin API", "Node.js"],
  },
  {
    slug: "seo-recovery",
    title: "Webflow → Shopify SEO Recovery",
    client: "DTC wellness brand",
    tag: "Systems + SEO",
    summary: "Repaired a site migration for a DTC wellness brand with scripted, backed-up Shopify API runs.",
    problem: "After moving from Webflow to Shopify, blog URLs had changed, redirects chained or conflicted, and high-traffic pages returned 404s.",
    built: [
      "Python tooling that matched ~490 Webflow posts to Shopify articles and merged Ahrefs 404s with existing redirects.",
      "Renamed 412 blog handles back to their original slugs, collision-safe and resumable.",
      "Executed a Search-Console-ranked plan to point traffic-earning URLs at the right articles.",
      "Restored legacy titles and meta descriptions after backing up 567 live SEO records.",
    ],
    impact: ["~1,600 managed redirects with zero two-hop chains.", "High-traffic pages recovered before Black Friday."],
    stack: ["Python", "Shopify Admin API", "Liquid", "Ahrefs", "Search Console"],
  },
  {
    slug: "aria",
    title: "Aria, my own coding agent",
    client: "Independent",
    tag: "AI Engineering",
    summary: "A Claude Code–style terminal agent that runs entirely on my own RTX 5090, plus a benchmark to choose its model.",
    problem: "I wanted an agent with real tools and memory that runs on local models — no per-token bills, no code leaving my network.",
    built: [
      "Full-screen Ink TUI with native tool calling: filesystem, terminal, git, web and vision.",
      "MCP client with OAuth / PKCE, persistent memory, automatic context compaction and three permission modes.",
      "Hidden-test benchmark (8 tasks, 63 checks) covering multi-file features, bug fixes, data cleanup and long-context reasoning.",
      "Inference tuning: 96k context with a q8_0 KV cache and live model hot-swap.",
    ],
    impact: ["Picked Qwen3.8-27B (12/12) over larger coder models.", "~3× faster throughput with 50% more context."],
    stack: ["TypeScript", "Ink", "MCP", "OAuth", "llama.cpp", "Qwen", "WSL"],
  },
];

export const moreWork = [
  {
    group: "Commerce",
    accent: COMMERCE,
    items: [
      { title: "CareHub", text: "At Path Technologies: Stripe subscriptions, coupons and gifting, a multilingual care-pathway builder and memorial pages for a grief-support platform." },
      { title: "Shopify storefronts", text: "Custom themes for nutrition, lifestyle and membership brands: subscription product pages, scroll-synced sections, carousels, accessibility passes and an email gate for recipes." },
      { title: "Holiday catalog launch", text: "27 products in about two days: 294 SEO-renamed images, staged GraphQL uploads, metafield mapping and 26 bundle deals via browser automation." },
      { title: "Spirits catalog", text: "326 products scraped and cleaned into 266 across 15 brands, then turned into sell sheets in one click by custom Figma plugins. A Python step recovers data from 176 old Illustrator files." },
    ],
  },
  {
    group: "Automation and integrations",
    accent: CLOUD,
    items: [
      { title: "AI agent delivery pipeline", text: "Figma analysis, development, code review, visual QA and human approval, with automatic hand-offs across 30+ client repositories." },
      { title: "Screenshot to Shopify section", text: "An internal studio that generates images with several AI models and turns a screenshot into a working Shopify section." },
      { title: "AI product photography", text: "A repeatable five-shot image set for a jewelry brand, from one reference photo per piece." },
      { title: "Match-day graphics", text: "A dashboard that drives Illustrator on a designer's Mac, with schedules and logos for NFL, NBA, MLB and 138 college football teams." },
      { title: "Trello as a CMS", text: "Webhooks publish events and blog posts from Trello to a website, and a separate service keeps cards on two boards in sync both ways." },
      { title: "Siigo import", text: "Turns messy accounting spreadsheets into reviewed Siigo ERP vouchers, with AI-assisted extraction, saved rules and a dry run before posting." },
      { title: "Team AI server", text: "An RTX 5090 machine serving local LLMs and ComfyUI, plus the team's automations, behind Tailscale and Cloudflare Tunnels." },
    ],
  },
  {
    group: "AI and native apps",
    accent: AI,
    items: [
      { title: "Claude Code from an iPhone", text: "SwiftUI app and a Python daemon that stream live terminal sessions over Tailscale, built on a security-audited fork of the open-source Coucou macOS app." },
      { title: "Luna", text: "Computer-use agent that drives macOS from screenshots with a self-hosted vision model, an animated cursor and step-by-step approval." },
      { title: "Aria Voice", text: "Offline voice assistant with its own wake word, Whisper speech recognition, a self-hosted LLM and meeting summaries." },
      { title: "HandControl", text: "Swift 6 macOS app that turns a webcam into a touch-free mouse with Apple Vision hand tracking." },
      { title: "Expense tracker for iOS", text: "Logs spending from bank text messages through Shortcuts, charts it, and turns voice memos into task lists." },
    ],
  },
  {
    group: "Websites",
    accent: COMMERCE,
    items: [
      { title: "Sports bar website", text: "WordPress rebuilt as a bilingual, WCAG AA Next.js site with about 25 routes and events fed from Trello." },
      { title: "Hostel website", text: "Bilingual redesign with a validated Markdown blog, a booking bar wired to Cloudbeds and an SEO-safe WordPress migration." },
      { title: "Restaurant brand site", text: "Hand-built editorial site with a Spanish menu and WhatsApp booking." },
    ],
  },
];

export const experience = [
  {
    role: "Senior Software Engineer — AI Automation & Systems",
    company: "Chameleon Collabo",
    period: "2024 — Present",
    text: "Cloud architecture, integrations and AI automation for US brands in hospitality, retail and luxury. Lead on a restaurant ordering app; builder of the agency's AI automation platform and server.",
  },
  {
    role: "Node.js Developer",
    company: "Path Technologies",
    period: "2022 — 2024",
    text: "Full-stack on CareHub: Node, GraphQL (WunderGraph), Supabase, PostgreSQL, Stripe billing flows.",
  },
  {
    role: "Software Developer & Automation Engineer",
    company: "Freelance",
    period: "2022 — 2024",
    text: "Shopify storefronts and apps, Python automation, self-hosted AI on Linux GPU servers.",
  },
  {
    role: "Software Engineer (Internship)",
    company: "Truora Inc.",
    period: "2020",
    text: "Identity-verification platform with Go, MongoDB and Terraform.",
  },
  {
    role: "Full-Stack Software Engineering",
    company: "Holberton School",
    period: "2020 — 2021",
    text: "Graduate. Low-level C, Linux, Python, JavaScript and systems fundamentals.",
  },
];

export const skills = [
  { group: "Cloud & DevOps", items: ["AWS Lambda", "API Gateway", "EventBridge", "SAM", "CloudWatch", "Google Cloud", "Vercel", "Docker", "GitHub Actions", "Cloudflare", "Tailscale", "Linux"] },
  { group: "AI & Automation", items: ["LLM agents", "MCP", "Claude Code / API", "Multi-agent workflows", "llama.cpp", "ComfyUI", "Whisper", "Playwright"] },
  { group: "Backend", items: ["Node.js", "TypeScript", "Python", "GraphQL", "PostgreSQL", "Supabase", "Prisma", "FastAPI", "Flask", "Go"] },
  { group: "Frontend & Mobile", items: ["React", "Next.js", "React Native", "Expo", "SwiftUI", "Tailwind", "Shopify / Liquid"] },
  { group: "Integrations", items: ["Toast POS", "Stripe", "Shopify Admin API", "Sage Intacct", "PeopleVine", "Auth0", "Trello", "Klaviyo"] },
  { group: "Creative tools", items: ["Figma plugins", "Adobe Illustrator scripting (ExtendScript)", "After Effects batch rendering", "Canva", "AI image generation"] },
];
