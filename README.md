# One Drop — Blood Donation & Donor Community Platform

One Drop is a web application concept that brings blood donors, people searching for blood, and donation communities together in one place. It provides donor registration, blood-search and emergency-request interfaces, donation certificates, and community features.

> **Project status:** Academic/demo project. The application currently uses sample donor, certificate, and community data. It is not connected to a verified blood-bank network and must not be used as an emergency medical service.

## Features

- **Home page:** Introduction to the platform and navigation to its main sections.
- **Why donate:** Educational information about the importance and impact of blood donation.
- **Find blood:** Search interface with blood-group filtering, blood-bank information, and an emergency broadcast form.
- **Become a donor:** Multi-step donor registration form for personal, location, and medical details.
- **User accounts:** Sign-up and sign-in pages with client-side CAPTCHA checks, remember-me support, and a pre-filled demo account.
- **Donation certificates:** Look up, generate, preview, and verify certificate records; certificates can be printed or saved as PDF through the browser.
- **Community:** Donor stories, upcoming blood-drive listings, and drive RSVP interactions.
- **Persistent demo state:** Most application data is stored in browser `localStorage`.

## Tech stack

| Area | Technology |
|---|---|
| Frontend | React 19 |
| Build tool / dev server | Vite |
| Routing | React Router |
| Styling | CSS |
| Backend | Node.js built-in `http` module |
| Data storage | JSON file (`data.json`) for account records; browser `localStorage` for most app features |

No database server or external UI framework is required by the current project.

## Project structure

```text
One-Drop-main/
├── index.html                 # Vite entry HTML
├── package.json               # Scripts and dependencies
├── package-lock.json
├── vite.config.js             # Vite config and /api proxy
├── server.js                  # Lightweight account API server
├── data.json                  # Demo account data / account storage
├── src/
│   ├── main.jsx               # React entry point
│   ├── App.jsx                # Routes and application layout
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── context/
│   │   └── OneDropContext.jsx # Shared state and persistence
│   ├── pages/                 # Application pages
│   └── styles/                # Page and global styles
├── css/                       # Legacy/static CSS files
├── html/                      # Legacy/static HTML pages
└── javaScript/                # Legacy/static JavaScript files
```

The Vite application is bootstrapped from the root `index.html` and `src/main.jsx`. The `html/`, `css/`, and `javaScript/` folders are also present in the repository as legacy/static implementation files.

## Prerequisites

Install the following before running the project:

- Node.js (LTS recommended)
- npm (included with Node.js)

Check your installation:

```bash
node --version
npm --version
```

## Installation

1. Download or clone this repository.
2. Open a terminal in the project root (the folder containing `package.json`).
3. Install dependencies:

```bash
npm install
```

## Run the application

The frontend and backend run as two separate processes during local development.

**Terminal 1 — start the backend API:**

```bash
npm start
```

The API server listens on `http://localhost:3000`.

**Terminal 2 — start the Vite frontend:**

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal (typically `http://localhost:5173`).

Vite is configured to proxy `/api` requests to `http://localhost:3000`, so keep the backend running while testing sign-up and sign-in.

## API endpoints

The Node.js server currently exposes the following account-related endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/users` | Returns the stored user records |
| `POST` | `/api/signup` | Validates required fields, checks for an existing email, and creates an account |
| `POST` | `/api/login` | Checks the submitted email and password against stored records |

Example sign-up request body:

```json
{
  "firstName": "Aarav",
  "lastName": "Sharma",
  "email": "aarav@example.com",
  "phone": "+91 9876543210",
  "password": "example-password"
}
```

The API stores account records in `data.json`. The other application features (such as donor records, requests, certificates, drive bookings, and community stories) are managed in the React context and persisted in the browser's `localStorage`; they are not currently backed by server-side database endpoints.

## Important security and deployment limitations

This repository is a learning/demo implementation and is **not production-ready**:

- Passwords are currently stored as plain text in `data.json`. Do not use real credentials.
- The API returns user records from `GET /api/users`; this should be restricted and redesigned before deployment.
- The server uses a lightweight JSON file rather than a production database.
- Authentication does not currently provide a production-grade session or token system.
- Donor availability, blood-group compatibility, locations, hospital details, and emergency requests are not verified against real institutions.
- The CAPTCHA is implemented in the client and is not a substitute for server-side abuse prevention.
- The application does not replace professional medical advice, emergency services, or official blood-bank procedures.
