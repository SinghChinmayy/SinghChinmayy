# Chinmay Singh

Early-career software engineer focused on backend development, infrastructure, and systems engineering.

I’m a B.Tech Computer Science & AI student at Manipal Institute of Technology, learning by building public projects and writing about the decisions, trade-offs, and unfinished parts behind them. I like writing the failing test first, keeping a record of why each decision was made, and leaving systems easier to change than I found them.

[Website](https://chinmaysingh.me) · [Blog](https://chinmaysingh.me/blogs) · [Resume](https://chinmaysingh.me/resume) · [LinkedIn](https://www.linkedin.com/in/singhchinmay/) · [Email](mailto:dev@chinmaysingh.me)

## Experience

- **Co-founder & Founding Engineer, [Sticky](https://chinmaysingh.me/projects/sticky)** (Nov 2026, now archived): a desktop learning companion that explains anything on screen with animated visual steps.
- **Software Engineering Intern, QTech India** (remote, May – Jul 2026): built a Python, FastAPI and PostgreSQL ingestion and ETL pipeline on AWS for an enterprise broadcasting client, and monitored production jobs in CloudWatch.
- **Freelance Software Developer** (Feb 2024 – present): 5+ web, mobile and cloud projects delivered from development through deployment. [Work with me](https://chinmaysingh.me/work-with-me).

## What I’m working on

- Backend services with clear APIs, persistence, and operational boundaries
- Infrastructure that is understandable, observable, and safe to change
- Building with AI coding agents without giving up tests, reviews, or a readable history
- Technical writing about architecture, reliability, and lessons from building

## Selected projects

Each case study follows the same shape: the problem, how it was built, the hardest engineering challenge (only where the repository shows one), the evidence, and the limitations.

### Car Dealership Inventory System

[Case study](https://chinmaysingh.me/projects/car-dealership-inventory) · [source](https://github.com/SinghChinmayy/Kata-Car-Dealership-Inventory-System) · [live demo](https://car-dealership-inventory-umber.vercel.app)

A full-stack inventory system built test-first with AI coding agents: a FastAPI and PostgreSQL API with atomic purchases (20 concurrent buyers, 5 cars, exactly 5 sales), soft delete, and audited restocks, plus a React SPA. Every merge passes four required CI checks, then CI migrates Neon before deploying to Vercel. A kata with a public demo, not a real dealership’s production system.

`Python` `FastAPI` `PostgreSQL` `React` `TypeScript` `Playwright` `GitHub Actions`

### ChaosLab

[Case study](https://chinmaysingh.me/projects/chaoslab-petclinic) · [source](https://github.com/SinghChinmayy/chaoslab-petclinic) · [dependency map](https://singhchinmayy.github.io/chaoslab-petclinic/)

Guarded chaos experiments for the Spring PetClinic microservices: it maps service dependencies, predicts the user impact of a failure, injects one bounded fault, and reverts it automatically. In one recorded run, crashing the Visits service left the gateway returning HTTP 200 with the owner’s visits missing; the watchdog reverted the fault after 9.3 seconds. A local prototype.

`Python` `Spring Boot` `Docker Compose` `Prometheus` `Grafana` `Locust` `Zipkin`

### Kidney Care

[Case study](https://chinmaysingh.me/projects/kidney-care) · [source](https://github.com/SinghChinmayy/kidney-care-health-tracker)

An offline-first Flutter engineering prototype: every write lands in local SQLite first, then a sync engine reconciles it with Supabase/Postgres using last-write-wins and row-level security. It is a learning project, not a production medical system, and its test suite currently has 5 known failures.

`Flutter` `Dart` `Drift` `SQLite` `Supabase` `PostgreSQL`

### Muse

[Case study](https://chinmaysingh.me/projects/muse) · [source](https://github.com/SinghChinmayy/Muse) · [website](https://muse.chinmaysingh.me)

A macOS menu bar app that makes the Magic Mouse surface work like a small trackpad: one finger moves the cursor, two fingers scroll, and an optional tap clicks. It reads raw touches through Apple’s private MultitouchSupport framework and filters scroll and pointer events in a CGEventTap, inferring which device sent them from touch timing. Built test-first: 79 unit tests and 100% line coverage of the core logic. Open source; a macOS update could break the private framework it relies on.

`Swift` `AppKit` `SwiftUI` `Core Graphics` `Swift Testing`

### Sticky

[Project page](https://chinmaysingh.me/projects/sticky) · [website](https://sticky.chinmaysingh.me)

A desktop companion I co-founded: ask about text, a PDF, code, a web page or a circled part of the screen, and a stickman answers beside you or acts the explanation out on an animated whiteboard. An Electron app that streams lessons as short action lines through the user's own Claude Code or Codex CLI, with optional local speech. Early stage; the source is private.

`Electron` `JavaScript` `Canvas` `Claude Code` `Codex`

### Nextpage

[Case study](https://chinmaysingh.me/projects/nextpage-journal) · [source](https://github.com/SinghChinmayy/ai-journal)

A local-first Markdown journal for macOS that keeps every note as a plain `.md` file in a folder you choose, with atomic autosave and conflict detection when files change outside the app. Stage 1 makes no AI or sync requests; both are planned. It is a fork of an open source editor, and its test target currently fails to compile.

`Swift` `macOS` `Markdown`

### OpsLens

[Case study](https://chinmaysingh.me/projects/opslens) · [source](https://github.com/SinghChinmayy/OpsLens)

An AI infrastructure investigator I’m designing, formerly named Aegis: a Go agent harness that explains why a service is failing or slow from cited evidence, using bounded, read-only diagnostics, with its own built-in evaluator. It’s at the design stage: the repository has a product direction and a plan, and no application code yet.

`Go` `REST` `PostgreSQL` `Prometheus` `OpenTelemetry`

### NLP Search Engine

[Case study](https://chinmaysingh.me/projects/nlp-search-engine) · [write-up](https://chinmaysingh.me/blogs/search-engine-stage-1)

A search engine built from scratch in Python to learn how retrieval works: four isolated stages (loader, normaliser, tokenizer, index manager) producing an inverted index with keyword lookup. Stage 1 only, with no ranking or semantic search yet. The code is private for now, so the write-up is the public evidence.

`Python` `Regex` `Unicode (NFKC)`

## Learning in public

- [Engineering-Notes](https://github.com/SinghChinmayy/Engineering-Notes): SQL concept notes and solved interview-style problems, with the reasoning behind each query.
- [homelab](https://github.com/SinghChinmayy/homelab): a Docker Compose media stack managed with Portainer, with optional Tailscale access. Under construction.
- [snippetbox](https://github.com/SinghChinmayy/snippetbox): a small Go web application for practising Go’s HTTP patterns.

## Writing

- [Red, Green, Robot: How I Build Software with AI Agents Now](https://chinmaysingh.me/blogs/ai-assisted-tdd-workflow)
- [Building Offline-First Local Persistence in Flutter with Kidney Care](https://chinmaysingh.me/blogs/offline-first-local-persistence-flutter-kidney-care)
- [Building the Core of a Search Engine Step by Step (Stage 1)](https://chinmaysingh.me/blogs/search-engine-stage-1)
- [Monolith or Microservices? Choosing the Right Architecture for Scale](https://chinmaysingh.me/blogs/monolith-or-microservices-choosing-the-right-architecture-for-scale)

## This repository

This repository is the source for my personal portfolio website. It uses Astro, TypeScript, MDX, and native CSS, and is deployed through Cloudflare Pages. The visual system is described in [design.md](design.md).

```bash
npm install
npm run dev
```

The production build runs with:

```bash
npm run build
```

I’m early in my career and still learning. The project pages are deliberately specific about what is implemented, what is planned, and what has not been validated yet.
