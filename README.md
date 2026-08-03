# ⚡ Manya Garg - Premium Software Developer Portfolio

A state-of-the-art, ATS-friendly, highly responsive portfolio website designed for **Manya Garg** (Software Developer / Full Stack Developer / Java Developer).

Built with **React 18**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, **Canvas Confetti**, and **EmailJS**.

---

## ✨ Features & Highlights

- 🎨 **Dark Theme & Glassmorphism Aesthetics**: Tailored dark color palette (`#0F172A`, `#111827`, `#1E293B`) with blue-purple neon gradients (`#3B82F6`, `#8B5CF6`) and cyan highlights (`#06B6D4`).
- ⚡ **Lightning Fast & Responsive**: Built with Vite and Tailwind CSS, fully optimized for Desktop, Laptop, Tablet, and Mobile displays.
- 🚀 **Interactive Hero Section**: Includes typewriter animation cycling through developer roles, custom 3D developer avatar, background glowing blobs, and call-to-action buttons.
- 🎓 **About Section**: Highlights final-year CS background, core Java skills, full-stack interests, and DSA problem-solving mindset.
- 💡 **Skill Matrix**: Categorized skill cards featuring animated proficiency progress bars, level tags, and icons.
- 💻 **Glassmorphism Projects Showcase**: 5 featured projects (*Mentor Mentee Connect*, *Blogging Website*, *Job Portal*, *Calculator*, and *Library Management System*) with generated preview images, tech badges, and modal popups.
- 📜 **Interactive Experience Timeline**: Vertical milestone timeline outlining academic projects, DSA practice, and full-stack achievements.
- 🏆 **Animated Counters & Confetti**: Milestone statistics counter with interactive celebratory canvas confetti effects.
- 🐙 **GitHub Integration**: Profile statistics, contribution activity heatmap grid, streak counter, and top languages distribution.
- 📬 **Interactive Contact Form**: Integrated with EmailJS and client-side status validation.
- 🌟 **Special Effects**: Ambient canvas particle background, mouse cursor glow follower, smooth scroll indicator progress bar, and sticky navbar.

---

## 🛠️ Tech Stack

- **Frontend Core**: React 18, HTML5, CSS3, JavaScript (ES6+)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v3, PostCSS, Autoprefixer
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Extras**: Canvas-Confetti, EmailJS

---

## 📁 Folder Structure

```
portfolio/
├── public/
│   └── assets/               # Hero avatar and project preview screenshots
├── src/
│   ├── components/
│   │   ├── About.jsx         # Background & education section
│   │   ├── Achievements.jsx  # Animated counter cards & confetti
│   │   ├── BackgroundParticles.jsx # Canvas floating node background
│   │   ├── Contact.jsx       # Contact form & social cards
│   │   ├── Experience.jsx    # Interactive timeline section
│   │   ├── Footer.jsx        # Minimal footer & back to top
│   │   ├── GithubStats.jsx   # GitHub stats & contribution heatmap
│   │   ├── Hero.jsx          # Hero header & typewriter animation
│   │   ├── LoadingScreen.jsx # Entrance loading animation
│   │   ├── MouseGlow.jsx     # Cursor glow follower
│   │   ├── Navbar.jsx        # Sticky glassmorphism header & scroll progress
│   │   ├── ProjectModal.jsx  # Expanded project modal breakdown
│   │   ├── Projects.jsx      # Glassmorphism project cards
│   │   └── Skills.jsx        # Categorized skills & animated progress bars
│   ├── App.jsx               # Main App composition
│   ├── index.css             # Tailwind imports & custom glassmorphism styles
│   └── main.jsx              # React root entrypoint
├── index.html                # Main HTML template with Google Fonts & SEO
├── tailwind.config.js        # Custom theme colors & animation tokens
├── vite.config.js            # Vite build configuration
└── package.json              # Project dependencies & scripts
```

---

## 🚀 Quick Start & Local Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 🌐 Deployment Instructions

### Vercel (Recommended)
1. Push this repository to your GitHub account.
2. Log in to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Keep framework preset as **Vite** and click **Deploy**.

### Netlify
1. Log in to [Netlify](https://netlify.com).
2. Drag and drop the `dist/` folder after running `npm run build` or link your GitHub repo.
3. Build command: `npm run build`
4. Publish directory: `dist`

---

© Manya Garg | Designed & Built for Product-Based Company Placements.
