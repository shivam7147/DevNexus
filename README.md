<div align="center">

# DevNexus

### Real-Time Developer Collaboration, Milestone & Project Execution Platform

**Discover • Collaborate • Execute • Ship**

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4-010101?style=for-the-badge&logo=socket.io&logoColor=white)](https://socket.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Problem Statement](#problem-statement)
3. [Key Features](#key-features)
4. [Technology Stack](#technology-stack)
5. [System Architecture](#system-architecture)
6. [Folder Structure](#folder-structure)
7. [Screenshots](#screenshots)
8. [Installation & Setup](#installation--setup)
9. [Environment Variables](#environment-variables)
10. [Frontend & Backend Workflow](#frontend--backend-workflow)
11. [API & Realtime Event Documentation](#api--realtime-event-documentation)
12. [Deployment Instructions](#deployment-instructions)
13. [Author & Contact](#author--contact)

---

## Project Overview

**DevNexus** is a full-stack developer collaboration and project execution platform built to bring project discovery, team formation, milestone roadmaps, real-time messaging, and live activity streams into one cohesive workspace.

Engineered with **Next.js 15 App Router**, **React 19**, **TypeScript**, **PostgreSQL**, **Prisma ORM**, **NextAuth**, and a custom **Node.js + Socket.IO** runtime, DevNexus empowers solo builders and distributed engineering teams to recruit collaborators, govern access permissions, verify milestone deliverables, and communicate instantaneously.

---

## Problem Statement

Independent developers, open-source contributors, and early-stage engineering teams frequently struggle with fragmented tooling when building projects together:

- **Discovery Gap**: Finding active projects seeking collaborators by specific tech stacks and stages is scattered across forums and social feeds.
- **Disconnected Communication**: Project discussions happen in isolated chat apps disconnected from project permissions, team rosters, and milestone progress.
- **Lack of Deliverable Accountability**: Tracking contributor milestones, proof links, and approval workflows requires heavy enterprise project trackers that slow down small, fast-moving teams.
- **Stale Collaboration State**: Without real-time presence, read receipts, and instant notifications, distributed contributors lose momentum.

**DevNexus** solves these challenges by unifying public project discovery, role-based collaboration workflows, proof-backed milestone tracking, and Socket.IO real-time messaging inside a single platform.

---

## Key Features

### Authentication & Security
- **Multi-Provider Authentication**: Credentials login (email or username) alongside **Google OAuth** and **GitHub OAuth** via NextAuth.js.
- **Email OTP Verification**: Time-bound 6-digit verification codes delivered via Resend + React Email templates.
- **Password Recovery**: Cryptographically hashed (`SHA-256`) 15-minute password reset tokens and secure password rotation (`bcryptjs`).
- **API Rate Limiting & Correlation Tracing**: Sliding-window rate limiting (Upstash Redis with automatic in-memory fallback) and `x-correlation-id` request tracing middleware with structured Winston daily rotating logs.

### Developer Profiles & Achievements
- Public developer profiles with bio, avatar management (Cloudinary), GitHub, LinkedIn, and personal website links.
- Real-time username uniqueness validation.
- Gamified achievement tracking across completed milestones, awards, contribution stats, and top collaborators.

### Project Discovery & Management
- Create and manage projects across lifecycle stages (`IDEA`, `IN_PROGRESS`, `COMPLETED`) with `Public` or `Private` visibility.
- Rich metadata support including technology stack tags, topic tags, GitHub repository links, live demo URLs, and media galleries.
- Global instant search bar with debounced project suggestions and filtered exploration.

### Role-Based Team Collaboration
- Invite developers directly to a project or accept incoming join requests from public project pages.
- Granular collaborator access levels:
  - `LIMITED`: Contribute to milestones, participate in project chat rooms, and view team activity.
  - `FULL`: Co-manage project settings, review milestone update requests, and manage collaborators.
- Real-time `collab:sync` WebSocket synchronization across invitations, requests, and team rosters.

### Milestone Roadmap & Approval Workflow
- Structured milestones with `NOT_STARTED`, `IN_PROGRESS`, `COMPLETED`, and `SKIPPED` states.
- Proof URL submission and dedicated `PENDING` -> `APPROVED` / `REJECTED` completion review workflow for project owners and full-access maintainers.

### Real-Time Chat & Presence
- 1-on-1 Direct Messages, custom group conversations, and dedicated project chat rooms.
- Live typing indicators, online user presence subscriptions, message editing, soft deletion, message forwarding, image attachments, unread badges, and read receipts.

### Notifications, Activity Timeline & Community Feedback
- Live multi-device push notifications (`notification:new`) with optimistic read/read-all synchronization.
- Project-wide and user-wide chronological activity timelines.
- Project feedback system with star ratings, comments, and emoji reactions (`LIKE`, `LOVE`, `LAUGH`, `WOW`, `SAD`, `ANGRY`).

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript 5, Tailwind CSS 4, Radix UI, Framer Motion, SWR, React Hook Form, Zod |
| **Backend & Realtime** | Custom Node.js HTTP Server (`server.js`), Next.js Route Handlers, Socket.IO 4, Winston Logger |
| **Database & ORM** | PostgreSQL, Prisma ORM 6 |
| **Authentication** | NextAuth.js v4 (JWT strategy, Credentials, Google OAuth, GitHub OAuth), `bcryptjs` |
| **Media & Email** | Cloudinary (Media & Avatars), Resend + React Email (Transactional OTP & Reset Emails) |
| **Security & Caching** | Upstash Redis Rate Limiting (with in-memory sliding-window fallback), Zod Schema Validation |

---

## System Architecture

DevNexus runs a unified Node.js HTTP server (`server.js`) that mounts both the **Next.js 15 request handler** (serving React Server/Client Components and `/api/*` Route Handlers) and the **Socket.IO WebSocket server** on the same port. Route handlers access the shared `Socket.IO` instance to broadcast domain events immediately after Prisma database transactions commit.

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                        Client Browser (React 19)                        │
│        App Router UI  •  SWR Cache  •  Socket.IO Client  •  NextAuth    │
└───────────────────┬─────────────────────────────────┬───────────────────┘
                    │ HTTPS / REST (/api/*)           │ WebSocket (WSS)
                    ▼                                 ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                   Custom Node.js HTTP Server (server.js)                │
│  ┌───────────────────────────────────┐  ┌────────────────────────────┐  │
│  │   Next.js 15 Middleware & APIs    │  │     Socket.IO 4 Server     │  │
│  │  • Correlation ID Middleware      │◄─┤  • User & Chat Rooms       │  │
│  │  • NextAuth JWT & OAuth           │  │  • Presence Subscriptions  │  │
│  │  • Zod Validation & Rate Limiter  │  │  • Typing & Seen Events    │  │
│  └─────────────────┬─────────────────┘  └────────────────────────────┘  │
└────────────────────┼────────────────────────────────────────────────────┘
                     │
     ┌───────────────┼────────────────┬──────────────────┐
     ▼               ▼                ▼                  ▼
┌──────────┐   ┌───────────┐   ┌────────────┐   ┌─────────────────┐
│PostgreSQL│   │Cloudinary │   │   Resend   │   │  Upstash Redis  │
│ + Prisma │   │Media Store│   │Email Engine│   │  Rate Limiter   │
└──────────┘   └───────────┘   └────────────┘   └─────────────────┘
```

---

## Folder Structure

```text
devnexus/
├── prisma/
│   └── schema.prisma              # PostgreSQL models, relations, and enums
├── public/
│   ├── landing/                   # Product showcase visuals
│   └── site.webmanifest           # Web app manifest & icons
├── src/
│   ├── app/
│   │   ├── (dashboard)/           # Authenticated workspace routes
│   │   │   ├── achievements/      # Awards, milestones, top collaborators
│   │   │   ├── activity/          # Activity timeline & notifications center
│   │   │   ├── chat/              # Real-time DM, group & project chat rooms
│   │   │   ├── collaborations/    # Invites, join requests & team management
│   │   │   ├── profile/           # Profile view, edit, avatar & security
│   │   │   └── projects/          # Owned, collaborated, archived & detail tabs
│   │   ├── api/                   # REST API Route Handlers
│   │   │   ├── auth/              # NextAuth, sign-up, OTP & password reset
│   │   │   ├── chat/              # Rooms, messages, participants & uploads
│   │   │   ├── notifications/     # Fetch & read-state endpoints
│   │   │   ├── profile/           # User CRUD, avatar & username checks
│   │   │   ├── project/           # Projects, collabs, milestones & feedbacks
│   │   │   └── search/            # Projects, users & milestones search
│   │   ├── auth/                  # Sign-in, sign-up, OTP & password pages
│   │   ├── explore/               # Public project discovery & filtering
│   │   ├── project/[id]/          # Public project showcase page
│   │   ├── layout.tsx             # Root layout, fonts & global providers
│   │   └── page.tsx               # DevNexus landing page
│   ├── components/                # Modular UI, chat, project, auth & navbar components
│   ├── context/                   # NextAuth Session & Global Socket Sync provider
│   ├── helpers/                   # Transactional email dispatcher
│   ├── hooks/                     # SWR data & Socket.IO real-time hooks
│   ├── lib/                       # Prisma, Cloudinary, Resend, RateLimit & Logger
│   ├── templates/                 # React Email templates (VerifyEmail, ResetPassword)
│   ├── types/                     # TypeScript interfaces & NextAuth module declarations
│   ├── utils/                     # Permissions, hashing, Cloudinary & IP helpers
│   ├── validations/               # Zod request validation schemas
│   ├── middleware.ts              # Correlation ID API tracing middleware
│   └── socket.ts                  # Singleton Socket.IO browser client
├── .env.example                   # Environment variable template
├── next.config.ts                 # Next.js configuration & remote image domains
├── package.json                   # Scripts & dependencies
├── render.yaml                    # Render cloud deployment blueprint
└── server.js                      # Custom Node.js + Next.js + Socket.IO server
```

---

## Screenshots

| Unified Workspace Overview | Real-Time Collaboration Room |
| :---: | :---: |
| ![DevNexus Workspace Overview](public/landing/hero-dashboard.png) | ![DevNexus Collaboration Room](public/landing/collaboration-room.png) |

| Public Project Discovery | Milestone Roadmap & Approvals |
| :---: | :---: |
| ![DevNexus Project Discovery](public/landing/project-discovery.png) | ![DevNexus Milestone Roadmap](public/landing/milestone-roadmap.png) |

<div align="center">

**Live Activity & Multi-Device Notifications**

![DevNexus Activity and Notifications](public/landing/activity-notification.jpeg)

</div>

---

## Installation & Setup

### Prerequisites
- **Node.js** `v20+` (recommended `v22 LTS`)
- **npm** `v10+`
- **PostgreSQL** `v14+` (local instance or managed cloud Postgres such as Neon, Supabase, or Render)

### 1. Clone the Repository

```bash
git clone https://github.com/shivam7147/DevNexus.git
cd DevNexus
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your service credentials:

```bash
cp .env.example .env
```

*(On Windows PowerShell: `Copy-Item .env.example .env`)*

### 4. Generate Prisma Client & Run Migrations

```bash
npx prisma generate
npx prisma migrate dev
```

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

Configure the following variables in your `.env` file (see `.env.example`):

| Variable | Required | Description |
| :--- | :---: | :--- |
| `DATABASE_URL` | Yes | PostgreSQL connection string (`postgresql://...`) |
| `NEXTAUTH_URL` | Yes | Canonical URL of the app (e.g., `http://localhost:3000`) |
| `NEXTAUTH_SECRET` | Yes | Secret key used to encrypt NextAuth JWT sessions |
| `GOOGLE_CLIENT_ID` | Optional | Google OAuth 2.0 Client ID |
| `GOOGLE_CLIENT_SECRET` | Optional | Google OAuth 2.0 Client Secret |
| `GITHUB_CLIENT_ID` | Optional | GitHub OAuth App Client ID |
| `GITHUB_CLIENT_SECRET` | Optional | GitHub OAuth App Client Secret |
| `NEXT_PUBLIC_SOCKET_URL` | Yes | Public Socket.IO server origin (`http://localhost:3000`) |
| `SOCKET_CORS_ORIGIN` | Yes | Allowed CORS origin for Socket.IO connections |
| `NEXT_PUBLIC_API_BASE_URL` | Optional | Base URL for Axios API client (defaults to same-origin) |
| `RESET_PASSWORD_PAGE_URL` | Yes | Password reset UI URL (`http://localhost:3000/auth/reset-password`) |
| `CLOUDINARY_CLOUD_NAME` | Yes* | Cloudinary cloud name (*required for image uploads) |
| `CLOUDINARY_API_KEY` | Yes* | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Yes* | Cloudinary API secret |
| `FOLDER_NAME` | Optional | Cloudinary upload folder (defaults to `devnexus`) |
| `RESEND_API_KEY` | Yes* | Resend API key (*required for OTP & password reset emails) |
| `EMAIL_FROM` | Optional | Sender identity (defaults to `DevNexus <onboarding@resend.dev>`) |
| `UPSTASH_REDIS_REST_URL` | Optional | Upstash Redis REST URL (falls back to in-memory limiter if unset) |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Upstash Redis REST Token |

---

## Frontend & Backend Workflow

DevNexus uses a unified full-stack runtime where frontend views, REST API handlers, and Socket.IO WebSockets run together seamlessly:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts `server.js` in development mode with Next.js HMR and Socket.IO on port `3000` |
| `npm run build` | Generates the Prisma Client (`prisma generate`) and compiles the production Next.js bundle |
| `npm start` | Runs the production Node.js + Socket.IO server (`NODE_ENV=production node server.js`) |
| `npm run lint` | Runs ESLint with Next.js Core Web Vitals and TypeScript rules |

---

## API & Realtime Event Documentation

### REST API Endpoints

#### Authentication (`/api/auth/*`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/sign-up` | Register a new user and send an email verification OTP |
| `POST` | `/api/auth/verify-otp` | Verify a 6-digit email OTP code |
| `POST` | `/api/auth/resend-otp` | Request a fresh verification OTP |
| `POST` | `/api/auth/forgot-password` | Generate and email a 15-minute password reset link |
| `POST` | `/api/auth/reset-password` | Reset password using a valid token |
| `GET/POST` | `/api/auth/[...nextauth]` | NextAuth session, CSRF, Credentials, Google & GitHub OAuth |

#### User Profiles (`/api/profile/*`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/profile/mydata` | Fetch authenticated user's profile details |
| `GET` | `/api/profile/[username]` | Fetch a public developer profile by username |
| `GET` | `/api/profile/get-all-users` | List verified developers ordered by achievement points |
| `GET` | `/api/profile/username-uniqueness` | Check whether a username is available |
| `PUT/PATCH` | `/api/profile/update/my-profile` | Update name, bio, GitHub, LinkedIn, and website links |
| `PUT/PATCH` | `/api/profile/update/username` | Update account username |
| `PUT/PATCH` | `/api/profile/update/image` | Upload and update user avatar via Cloudinary |
| `DELETE` | `/api/profile/delete-image` | Remove current user avatar |
| `PUT/PATCH` | `/api/profile/update/password` | Change password for authenticated user |
| `POST` | `/api/profile/set-password` | Set password for OAuth-created accounts |
| `DELETE` | `/api/profile/remove-account` | Permanently delete user account and media |

#### Projects & Collaborations (`/api/project/*`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/project/create` | Create a new project with tech stack, tags, and screenshots |
| `GET` | `/api/project/details/[projectId]` | Fetch full workspace details for owner/collaborators |
| `GET` | `/api/project/public-details/[projectId]` | Fetch public showcase details for a project |
| `GET` | `/api/project/user-projects/owned` | List projects owned by the current user |
| `GET` | `/api/project/user-projects/collaborated` | List projects where the current user is a collaborator |
| `PUT/PATCH` | `/api/project/update/general/[projectId]` | Update project title, description, tags, and tech stack |
| `PUT` | `/api/project/update/settings/[projectId]` | Update project visibility and lifecycle status |
| `PATCH` | `/api/project/update/screenshots/[projectId]` | Upload or manage project screenshots |
| `PATCH` | `/api/project/update/social-links/[projectId]` | Update GitHub and Live Demo URLs |
| `DELETE` | `/api/project/delete/[projectId]` | Delete a project (owner only) and notify collaborators |
| `POST` | `/api/project/invite-collab/[projectId]` | Invite a developer to collaborate |
| `POST` | `/api/project/collab-request/[projectId]` | Request to join a public project |
| `GET` | `/api/project/invites/my` | List incoming collaboration invitations |
| `GET` | `/api/project/requests/my` | List outgoing join requests |
| `POST/PATCH` | `/api/project/join-invite/[projectId]` | Accept a project invitation |
| `POST/PATCH` | `/api/project/decline-invite/[projectId]` | Decline a project invitation |
| `DELETE` | `/api/project/cancel-invite/[projectId]` | Cancel a pending invitation |
| `POST/PATCH` | `/api/project/accept-collab/[projectId]` | Approve an incoming join request |
| `POST/PATCH` | `/api/project/reject-collab/[projectId]` | Reject an incoming join request |
| `GET` | `/api/project/collaborators/[projectId]` | List accepted collaborators and access levels |
| `DELETE` | `/api/project/remove-collab/[projectId]` | Remove a collaborator from a project |
| `DELETE` | `/api/project/leave-collab/[projectId]` | Leave a collaborated project |
| `GET` | `/api/project/activity-logs/[projectId]` | Fetch project activity log timeline |

#### Milestones & Feedbacks (`/api/project/milestones/*`, `/api/project/feedbacks/*`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/project/milestones/create/[projectId]` | Create a project milestone |
| `GET` | `/api/project/milestones/fetch-all/[projectId]` | Fetch all milestones for a project |
| `GET` | `/api/project/milestones/getDetails/[milestoneId]` | Fetch details for a single milestone |
| `PUT` | `/api/project/milestones/update/[milestoneId]` | Update milestone details |
| `PATCH` | `/api/project/milestones/update-completionStatus/[milestoneId]` | Update completion status & proof URL |
| `PUT` | `/api/project/milestones/approve-updateRequest/[milestoneId]` | Approve or reject a milestone update request |
| `DELETE` | `/api/project/milestones/delete/[milestoneId]` | Delete a milestone |
| `POST` | `/api/project/feedbacks/create/[projectId]` | Post a project rating and feedback comment |
| `GET` | `/api/project/feedbacks/fetch-all/[projectId]` | List all feedback and reactions for a project |
| `PUT/PATCH` | `/api/project/feedbacks/update/[feedbackId]` | Edit an existing feedback entry |
| `DELETE` | `/api/project/feedbacks/delete/[feedbackId]` | Delete a feedback entry |
| `POST` | `/api/project/feedback-reaction/create/[feedbackId]` | React to feedback with an emoji |
| `DELETE` | `/api/project/feedback-reaction/remove/[feedbackId]` | Remove emoji reaction from feedback |

#### Real-Time Chat, Notifications & Search (`/api/chat/*`, `/api/notifications/*`, `/api/search/*`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/chat/create` | Create a direct message, group chat, or project room |
| `GET` | `/api/chat/fetch-rooms` | List active chat rooms with unread counts |
| `GET` | `/api/chat/get-roomdata/[chatroomId]` | Fetch chat room metadata and participants |
| `GET` | `/api/chat/messages/fetch/[chatroomId]` | Cursor-paginated message history |
| `POST` | `/api/chat/messages/send/[chatroomId]` | Send text or image message and broadcast over Socket.IO |
| `PATCH` | `/api/chat/messages/edit/[messageId]` | Edit a sent message |
| `DELETE` | `/api/chat/messages/delete/[messageId]` | Soft-delete a message |
| `POST/PATCH` | `/api/chat/mark-read/[chatroomId]` | Mark room messages as read |
| `POST/PUT/DELETE` | `/api/chat/participants/*/[chatroomId]` | Add, fetch, remove, or leave group participants |
| `GET` | `/api/notifications/my` | Fetch user notifications and unread counter |
| `PATCH` | `/api/notifications/read/[notificationId]` | Mark a notification as read |
| `PATCH` | `/api/notifications/read-all` | Mark all notifications as read |
| `GET` | `/api/search/projects` | Search public projects by query, tech stack, tag, or status |
| `GET` | `/api/search/users` | Search verified developers by name, username, or bio |
| `GET` | `/api/search/milestones` | Search public milestones by query, status, or tech stack |

### Socket.IO Realtime Events

| Event | Direction | Purpose |
| :--- | :---: | :--- |
| `joinUser` / `leaveUser` | Client -> Server | Bind user socket to personal notification & presence room |
| `joinRoom` / `leaveRoom` | Client -> Server | Subscribe/unsubscribe to live events for a `chatRoomId` |
| `chat:presence:subscribe` | Client -> Server | Watch online/offline state for room participants |
| `chat:presence:state` | Server -> Client | Broadcast active online user IDs for a room |
| `chat:room:sync` | Server -> Client | Live sidebar preview & unread counter synchronization |
| `chat:message:new` | Server -> Client | Deliver newly sent messages in real time |
| `chat:message:edit` | Server -> Client | Synchronize edited message content |
| `chat:message:delete` | Server -> Client | Synchronize deleted message state |
| `chat:typing:start` / `stop` | Bidirectional | Live typing indicator broadcast |
| `chat:message:seen` | Bidirectional | Live read-receipt synchronization |
| `collab:sync` | Server -> Client | Refresh invitations, join requests, and project rosters |
| `activity:new` | Server -> Client | Push new project activity timeline entries |
| `notification:new` | Server -> Client | Deliver real-time toast & notification center alerts |
| `notification:read-sync` | Server -> Client | Synchronize notification read state across devices |

---

## Deployment Instructions

> **Important**: Because DevNexus uses a persistent **Socket.IO WebSocket server** inside `server.js`, deploy it to a persistent Node.js host (such as **Render**, **Railway**, **Fly.io**, or a **VPS**) rather than serverless-only functions.

### Deploying on Render (Blueprint Included)
1. Push this repository to your GitHub account (`https://github.com/shivam7147/DevNexus`).
2. In the [Render Dashboard](https://dashboard.render.com/), click **New +** -> **Blueprint** and connect your **DevNexus** repository.
3. Render automatically detects [`render.yaml`](render.yaml) with:
   - **Build Command**: `npm ci --include=dev && npm run build`
   - **Pre-Deploy Command**: `npx prisma migrate deploy`
   - **Start Command**: `npm start`
4. Populate the environment variables listed in [Environment Variables](#environment-variables) (setting `NEXTAUTH_URL`, `NEXT_PUBLIC_SOCKET_URL`, and `SOCKET_CORS_ORIGIN` to your deployed domain).

---

## Author & Contact

**Shivam Rao** — *Full-Stack Software Engineer*

- **GitHub**: [@shivam7147](https://github.com/shivam7147)
- **LinkedIn**: [Shivam Rao](https://www.linkedin.com/in/shivam-rao-dev/)

---

<div align="center">

If you find **DevNexus** useful, consider giving the repository a ⭐ on [GitHub](https://github.com/shivam7147/DevNexus)!

© 2026 DevNexus · Engineered by **Shivam Rao**

</div>
