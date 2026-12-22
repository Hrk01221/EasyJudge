<div align="center">

<img src="/Frontend//public/easyjudge-intro-poster.jpg" alt="EasyJudge" width="720" />

# EasyJudge

**Practice algorithms. Race your friends. Climb the ranks.**

A competitive programming platform: an online judge, live contests, 1v1 coding duels, and a built-in AI coach that gives hints instead of answers.

[![Status](https://img.shields.io/badge/status-in%20development-f87171?style=for-the-badge)](#roadmap)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827)](#tech-stack)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](#tech-stack)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white)](#tech-stack)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](#tech-stack)
[![License](https://img.shields.io/badge/license-MIT-111827?style=for-the-badge)](#license)

[Features](#-features) · [Architecture](#-architecture) · [Tech stack](#-tech-stack) · [Getting started](#-getting-started) · [Roadmap](#-roadmap)

</div>

---

## Why EasyJudge?

Most judges are either a bare problem list or a noisy contest site. EasyJudge is built around the loop that makes people improve:

- **Solve** a problem, get a verdict in seconds.
- **Get unstuck** with hints from the AI Companion, which asks questions before it shows code.
- **Compete** in timed contests with live standings, or in 1v1 duels against someone near your level.
- **See progress** as a complexity-based rank that rewards faster, cleaner solutions.

## ✨ Features

| | Feature | What it does |
|---|---|---|
| 🧩 | **Problemset** | Filter by tags, rating, and status. Solved and tried marks show at a glance. |
| ⚖️ | **Judge** | Compiles and runs your code in an isolated sandbox against hidden tests. Verdicts stream in live. |
| 🏆 | **Contests** | ICPC-style scoring, live standings, freeze before the end, virtual participation, and clarifications. |
| ⚔️ | **Duels** | Matchmaking by rating, four problems, live score, forfeits, and Elo-based rating. |
| 📈 | **Complexity ranks** | Nine tiers from O(n!) to O(1), with provisional ranks, best-case tracking, and rank-up diffs. |
| 🤖 | **AI Companion** | Graduated hints: a nudge first, then an idea, then an outline. Blocked during rated contests. |
| 🧪 | **Testcase Generator** | Write a generator and reference solution, check them with a stress test, then publish. |
| 📝 | **Learn & blogs** | Tutorials, editorials, and community posts with Markdown and math. |
| 🛠️ | **Hosting & admin** | Create contests, manage problems, moderate users and reports. |
| 💻 | **Compiler** | Run code with custom input without submitting. |

## 🏗️ Architecture

Untrusted code never runs on the same machine as user data.

```mermaid
flowchart LR
    U([Browser]) -- HTTPS / REST --> API
    U -- WebSocket --> RT[Realtime gateway]

    subgraph App server
        API[FastAPI API] --> PG[(PostgreSQL)]
        API --> R[(Redis)]
        API --> MQ{{RabbitMQ}}
        RT <--> R
        SCH[Scheduler] --> R
        SCH --> PG
    end

    subgraph Judge server
        MQ --> W[Judge workers ×3]
        W --> SB[[Sandbox per run]]
    end

    W -- verdict --> API
    W -. tests .-> S3[(Object storage)]
    API -. AI calls .-> LLM[LLM API]
```

- **Modular monolith.** One FastAPI app organised by feature (`auth`, `problems`, `submissions`, `contests`, `duels`, …). Modules talk only through their service layer.
- **Judge isolation.** Each run gets a fresh sandbox (isolate or nsjail) with no network, cgroup limits, and a non-root user.
- **Live updates.** One WebSocket per tab. Redis pub/sub fans out events, and sequence numbers allow replay after a reconnect.
- **Consistency.** The outbox pattern keeps database writes and queue messages in step. Verdicts are idempotent.

## 🧰 Tech stack

**Frontend**
- React 19, TypeScript, Vite, Tailwind CSS v4
- TanStack Query (server state), React Router
- CodeMirror 6 for the editor, KaTeX for math, DOMPurify for user content

**Backend**
- FastAPI, Pydantic v2, SQLAlchemy 2.0 (async), Alembic
- PostgreSQL 16, Redis 7, RabbitMQ 3
- Judge workers with isolate / nsjail in Docker

**Infrastructure**
- Docker Compose, Caddy (HTTPS and reverse proxy)
- Cloudflare (DNS, CDN, DDoS protection, Pages, R2 for test files)
- GitHub Actions for CI/CD

## 🚀 Getting started

> **Note:** the backend and judge are still in development. The commands below are the intended setup and will work once those services land in this repo.

### Prerequisites
- Docker and Docker Compose
- Node.js 20+ and npm
- Python 3.12+ and [uv](https://docs.astral.sh/uv/)
- On Windows: WSL 2 (keep the repo inside the Linux filesystem for fast file watching)

### 1. Clone

```bash
git clone https://github.com/<your-username>/easyjudge.git
cd easyjudge
```

### 2. Start infrastructure

```bash
docker compose -f compose.dev.yml up -d   # PostgreSQL, Redis, RabbitMQ
```

### 3. Backend

```bash
cd backend
cp .env.example .env          # set DATABASE_URL, REDIS_URL, JWT_SECRET
uv sync
uv run alembic upgrade head
uv run uvicorn app.main:app --reload
```

### 4. Frontend

```bash
cd frontend
npm install
npm run api:gen               # generate typed API client from the OpenAPI schema
npm run dev                   # http://localhost:5173
```

The Vite dev server proxies `/api` to the backend, so cookies and WebSockets behave the same as in production.

### 5. Run the judge (optional locally)

```bash
docker compose -f compose.judge.yml up     # builds one image per language
```

### Tests

```bash
cd backend && uv run pytest              # unit + integration (real Postgres via testcontainers)
cd frontend && npm test                  # component tests (Vitest + Testing Library)
npx playwright test                      # end-to-end flows
```

## 📁 Project structure

```text
easyjudge/
├── backend/
│   ├── app/
│   │   ├── core/          # config, db, redis, security, errors
│   │   ├── modules/       # auth, problems, submissions, contests, ratings, duels, community, ai, admin
│   │   └── realtime/      # WebSocket gateway and Redis fan-out
│   ├── judge/             # queue worker, sandbox wrappers, checkers, per-language images
│   ├── migrations/        # Alembic
│   └── tests/
├── frontend/
│   └── src/
│       ├── api/           # generated client and query keys
│       ├── features/      # problems, contests, duels, ai, …
│       └── shared/        # UI kit, hooks, utilities
├── compose.dev.yml
└── compose.judge.yml
```

## 🗺️ Roadmap

- [x] Product and visual design (all main pages, desktop and mobile)
- [x] Backend system design and data model
- [x] Landing page components
- [ ] **Phase 1: core judge.** Auth, problems, submissions, one worker (C++ and Python)
- [ ] **Phase 2: practice.** Problemset filters, profiles, status page, live verdicts, more languages
- [ ] **Phase 3: contests.** Hosting, registration, ICPC standings, freeze, ratings
- [ ] **Phase 4: community.** Blogs, editorials, discussions, notifications, search
- [ ] **Phase 5: duels.** Matchmaking, live duel page, duel rating
- [ ] **Phase 6: AI and tooling.** AI Companion, test generator, plagiarism checks
- [ ] **Phase 7: scale.** Split realtime, more workers, read replicas, partitioning

## 🤝 Contributing

Contributions are welcome once Phase 1 is merged.

1. Fork the repo and create a branch: `git checkout -b feat/your-feature`
2. Keep commits small and use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`).
3. Make sure `ruff`, `mypy`, `pytest`, and the frontend type check pass.
4. Open a pull request describing what changed and why.

Want to contribute problems? Write one with the problem package format (statement, tests, checker, validator, and reference solution). See `docs/problem-format.md`.

## 🔐 Security

Found a vulnerability, especially one involving the judge sandbox? Please don't open a public issue. Email **security@easyjudge.dev** with the details, and we'll respond within 72 hours.

## 📜 License

Released under the [MIT License](LICENSE).

---

<div align="center">

Built by **Hridoy Nandi (hrk)** · Ahsanullah University of Science and Technology

If EasyJudge helps you, a ⭐ on the repo helps others find it.

</div>
