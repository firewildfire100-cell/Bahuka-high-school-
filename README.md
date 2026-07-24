# Bahuka High School Management System

A comprehensive, production-ready School Management System built with React, TypeScript, Vite, Tailwind CSS, and Firebase Firestore.

## 🌟 Key Features

- **Public Portal & Online Admission System**: Multi-step application form with instant PDF admit card generation and real-time Firestore database synchronization.
- **Admin Panel**: Student management, teacher directory, notice board updates, admission review/approval, fees management, and optical fiber network monitoring.
- **Student Portal**: Grade sheet viewer, fee history, routine tracking, and notice downloads.
- **Teacher Portal**: Class routine manager, result entry, and student attendance tools.
- **Parent Portal**: Student progress tracking and fee payment verification.
- **Canteen & Fiber Network Modules**: Smart meal card management and ISP line diagnostics.
- **Light & Dark Theme Toggle**: Full dark mode support persisted in local storage.
- **Bilingual Support**: English and Bengali (বাংলা) interface toggling.

---

## 📁 Project Structure

```
.
├── firebase.json              # Firebase Hosting & Firestore configuration
├── firestore.rules            # Firestore security rules
├── firebase-applet-config.json# Firebase app configuration & credentials
├── metadata.json              # App metadata
├── package.json               # NPM dependencies and scripts
├── server.ts                  # Production Node/Express server & Vite integration
├── vite.config.ts             # Vite bundler configuration
├── index.html                 # Main HTML entry point
├── src/
│   ├── main.tsx               # React DOM rendering root
│   ├── App.tsx                # Main Application component & global state
│   ├── types.ts               # Shared TypeScript interfaces & types
│   ├── index.css              # Global Tailwind CSS styling & dark mode custom variant
│   ├── lib/
│   │   ├── firebase.ts        # Firestore initialization & real-time listeners
│   │   ├── initialData.ts     # Initial seed data for school information
│   │   └── pdfGenerator.ts    # jsPDF helper for generating admit cards & receipts
│   └── components/
│       ├── auth/              # Portal login gateways & role switchers
│       ├── common/            # Modals, AI assistant, floating widgets
│       ├── layout/            # Navbar, Header, Footer navigation
│       ├── public/            # Online admission, notices, landing pages
│       ├── admin/             # Admin dashboard & management panels
│       ├── student/           # Student portal views
│       ├── teacher/           # Teacher portal views
│       ├── parent/            # Parent portal views
│       └── portal/            # Portal routers & dashboards
└── assets/                    # Static image assets and icons
```

---

## 🛠️ How to Run Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## 🚀 Building & Deploying to Web Hosting

### Production Build
```bash
npm run build
```
This generates optimized static files in the `dist/` directory.

### Deploying to Firebase Hosting

1. Install Firebase CLI (if not already installed):
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Deploy Firestore rules & Hosting:
   ```bash
   firebase deploy
   ```

---

## ⚡ Deployment on cPanel / Nginx / Vercel / Netlify

- **Static Hosting (Netlify/Vercel/GitHub Pages/cPanel)**: Upload the contents of the generated `dist/` folder after running `npm run build`.
- **Node.js Hosting (Cloud Run / VPS / Heroku)**: Run `npm run build` followed by `npm start` to serve using the full-stack server script (`server.ts`).
