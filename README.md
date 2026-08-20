# Lost & Found AI 🔍 — 1-Photo Campus & Community Item Recovery Platform

> **OOSC 4.0 Hackathon Submission** • Organized by Google Developer Group (GDG), IIIT Allahabad  
> Open Source Flagship Challenge • Category: FOSS Community Utility & Campus Apps

[![Built With React](https://img.shields.io/badge/Built_With-React_19_%2B_Vite-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Styled_With-Tailwind_CSS-38BDF8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)
[![GDG IIITA](https://img.shields.io/badge/GDG-IIIT_Allahabad-EA4335?style=for-the-badge&logo=google)](https://iiita.ac.in)

**Lost & Found AI** is an open-source, ultra-simple community recovery platform designed for college campuses, hostels, libraries, and public places. It solves the daily problem of lost student belongings (ID cards, wireless earbuds, keys, lab notebooks, wallets) by enabling 1-click photo reporting, automated AI visual & semantic match scanning, and secure ownership verification.

---

## 🌟 Key Features

* 📱 **Ultra-Simple UI**: Designed so anyone — from students to campus security guards — can post a lost/found item in 10 seconds.
* 🤖 **AI Match Scanner (`aiMatchEngine.js`)**: Scans all reported found items using category, location proximity, and keyword similarity to generate a match confidence score (e.g. 96% Match!).
* 🔒 **Ownership Verification**: Asks secret verification questions before revealing finder contact details to prevent fraud.
* 🚨 **1-Click "RUN JUDGE SIMULATION" Engine**: Interactive 30-second live demo banner for hackathon judges to witness a complete item recovery cycle.

---

## ⚡ The 2-Minute Judge Workflow

```
[ITEM LOST/FOUND] 
      │
      ▼
[1-CLICK PHOTO REPORT] ➔ Upload photo or select category (Keys/ID Cards/Electronics)
      │
      ▼
[AI SCANNER ENGINE] ➔ Scans database & calculates Match Score (e.g., 96% Match!)
      │
      ▼
[OWNERSHIP VERIFICATION] ➔ Finder security question (e.g., "What color is the tag?")
      │
      ▼
[CONTACT & RECOVERY] ➔ Call finder + mark item RECOVERED 🎉
```

---

## 💻 Tech Stack

* **Frontend**: React 19, Vite, Tailwind CSS
* **Icons**: Lucide React
* **Delight**: Canvas Confetti
* **Hosting**: Netlify / Vercel ready (`npm run build`)

---

## 🚀 Quickstart & Local Setup

```bash
# 1. Clone repository
git clone https://github.com/YOUR_USERNAME/lost-and-found-ai.git

# 2. Navigate into directory
cd lost-and-found-ai

# 3. Install dependencies
npm install

# 4. Start dev server
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## 📄 License

Distributed under the **MIT License**. Free & open-source for college campuses and FOSS communities.
