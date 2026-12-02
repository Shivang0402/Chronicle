# Chronicle.

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Georgia&size=28&duration=3500&pause=1200&color=8B7E74&center=true&vCenter=true&width=750&height=50&lines=A+Quiet+Sanctuary+for+Your+Thoughts.;Your+thoughts.+Your+space.+Your+Chronicle.;Some+things+are+worth+writing+down." alt="Chronicle - A Quiet Sanctuary for Your Thoughts." />
</p>
<p align="center">A personal journaling app for writing, reflecting, and preserving the moments that matter.</p>

<p align="center">
  <a href="https://www.writechronicle.online/"><img src="https://img.shields.io/badge/LIVE%20APPLICATION-Visit%20Chronicle-8B7E74?style=for-the-badge&logo=vercel&logoColor=white" alt="Live application"/></a>
  <a href="https://github.com/Shivang0402/Chronicle"><img src="https://img.shields.io/badge/SOURCE%20CODE-GitHub-24292F?style=for-the-badge&logo=github&logoColor=white" alt="GitHub repository"/></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=flat-square&logo=react&logoColor=black"/>
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=nodedotjs&logoColor=white"/>
  <img src="https://img.shields.io/badge/Express.js-API-000000?style=flat-square&logo=express&logoColor=white"/>
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-Language-F7DF1E?style=flat-square&logo=javascript&logoColor=black"/>
</p>

---

## About

Chronicle is a private journaling space for thoughts, experiences, and reflections. It focuses on writing without social pressure, with organization, insights, exports, and user control over data.

---

## Features

| | |
| --- | --- |
| **Journaling** ? Create, edit, and revisit long-form entries. | **Search & Organization** ? Search, filter, sort by date, mood, and tags. |
| **Insights** ? Monthly activity, mood distribution, writing stats. | **Export** ? Formatted PDF exports. |
| **Image Uploads** ? Authenticated Cloudinary-backed entry images. | **Encryption & Recovery** ? Client-side AES-256-GCM, passphrase + Recovery Key. |
| **Authentication** ? Register, verify email, password reset, JWT-protected APIs. | **Avatar & Account** ? Deterministic SVG avatars; profile and account deletion. |

---

## Tech Stack

<p align="center"><img src="https://skillicons.dev/icons?i=react,vite,tailwind,js,nodejs,express,mongodb,docker,git,github,postman" alt="Technology logos"/></p>

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, Framer Motion, React Router |
| Backend | Node.js, Express.js, MongoDB, Mongoose |
| Auth/Email | JWT, bcrypt, Resend |
| Media/Crypto | Cloudinary, Multer, Web Crypto API, Argon2id, AES-256-GCM |
| Tooling/Deploy | Docker, Postman, Node test runner, Vercel, Render, MongoDB Atlas |

---

## Architecture

```mermaid
flowchart LR
    A["User"] --> B["React Frontend"]
    B --> C["Client-side Encryption"]
    C --> D["Express API"]
    D --> E["Auth & Validation"]
    E --> F["Controllers"]
    F --> G[("MongoDB")]
    F --> H["Cloudinary"]
    F --> I["Resend"]
    F --> J["Avatar/PDF"]
```

- **Auth:** bcrypt passwords, email verification, JWT-protected routes.
- **E2EE:** Entries encrypted client-side; passphrase wraps master key; Recovery Key required for passphrase reset.
- **Data:** User-scoped entries in MongoDB; images in Cloudinary; account deletion removes account and entries.

---

## Getting Started

### Prerequisites
Node.js 22+, npm, MongoDB, Cloudinary, Resend (optional locally), Git.

### Environment Variables

| Variable | Scope | Purpose |
| --- | --- | --- |
| `MONGO_URI`, `JWT`, `CLIENT_URL` | Backend | Core config (required) |
| `RESEND_API_KEY`, `RESEND_FROM` | Backend | Email delivery (production) |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Backend | Image uploads |
| `VITE_API_URL` | Frontend | API origin for deployed frontend |

### Run Locally

```bash
git clone https://github.com/Shivang0402/Chronicle.git
cd Chronicle
npm ci
# create .env with backend vars
npm run dev
```

```bash
cd frontend
npm ci
npm run dev
```

API: `http://localhost:4444` ? App: `http://localhost:5173` ? Docker: `docker compose up --build`

---

## API Overview

Base: `/api`. Protected routes require `Authorization: Bearer <token>`.

| Area | Endpoints |
| --- | --- |
| Auth | `/auth/register`, `/auth/login`, `/auth/verify-email`, `/auth/resend-verification`, `/auth/forgot-password`, `/auth/reset-password`, `/auth/change-password`, `/auth/profile`, `/auth/account` |
| Chronicle | `/chronicle/getchronicles`, `/chronicle`, `/chronicle/:id`, `/chronicle/search`, `/chronicle/stats`, `/chronicle/moods`, `/chronicle/tags`, `/chronicle/export` |
| Media/E2EE/Avatar | `/upload`, `/avatar?seed=&size=`, `/e2ee/metadata` |
| Health | `/health` |

---

## Deployment & Security

| Component | Platform |
| --- | --- |
| Frontend / Backend / DB / Media / Email | Vercel / Render / MongoDB Atlas / Cloudinary / Resend |

- Secrets in env vars only; never commit `.env`.
- Passwords hashed with bcrypt; user-scoped JWT-protected access.
- E2EE depends on passphrase/Recovery Key; if both lost, encrypted entries are unrecoverable.
- Account deletion permanently removes account and journal entries.

---

## Author

**Shivang Pandey** ? [GitHub](https://github.com/Shivang0402)

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Georgia&size=22&duration=3500&pause=1500&color=8B7E74&center=true&vCenter=true&width=500&height=40&lines=Some+things+are+worth+writing+down." alt="Some things are worth writing down."/>
  <br/><strong>Chronicle.</strong> ? <a href="https://www.writechronicle.online/">Explore the application</a>
</p>
