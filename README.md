# Malak Gamal - Professional Portfolio

A beautiful, modern, and fully responsive student portfolio website designed for **Malak Gamal**, a second-year Business Technology Student at CIC Zayed Campus.

## ✨ Tech Stack & Libraries
* **Framework**: React (Vite + TypeScript)
* **Styling**: Tailwind CSS v4 (Vanilla CSS tokens, custom HSL palettes, class-based dark mode)
* **Animations**: Framer Motion (Scroll stagger entrances, moving gradient blobs, dynamic slide transitions, AnimatePresence)
* **Form & Validation**: React Hook Form + Zod resolvers
* **Mailing**: EmailJS Integration (browser-based secure SMTP proxy)
* **Icons**: React Icons (Fa Icons pack)

---

## 🚀 Key Features
1. **Interactive Hero Section**: Large Playfair Display typography, backdrop gradient motion blobs, and immediate Resume action buttons.
2. **About Me Credentials**: Showcases student bios, delegate actions at X-Project, British Council courses, and language metadata badges.
3. **Scroll Count-up Stats**: Custom counters that animate from 0 to target metrics (graduation year, projects, current academic level) upon viewport focus.
4. **Animated Skills Grid**: Categorized proficiency grid (Technical Skills and Tools & Development) with custom scroll-triggered progress bars.
5. **Featured Projects Showcase**: Scale-staggered cards with translateY hover lifts, shadow highlights, tags, and new-tab live/source links.
6. **Robust Contact Form**: Full email/name/message validation feedback with loading spinner overlays, auto-dismissing success banners, and error status panels.
7. **Accessibility & Access Controls**:
   - Focus outline highlights and descriptive `aria-label` labels.
   - Dynamic motion checks that adapt to browser `prefers-reduced-motion` settings.
8. **Scroll Progress Indicator**: Top fixed progress bar in rosewood tracking reading position.
9. **Responsive Hamburger Navigation**: Sticky backdrop-blur header that turns into a collapsible drop-down hamburger menu on mobile.

---

## 🛠️ Local Development

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 2. Installation
Clone the repository and install the dependencies:
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the project root:
```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

### 4. Running Locally
Start the development server:
```bash
npm run dev
```
Open your browser and navigate to the local address displayed in the terminal (typically `http://localhost:5173`).

---

## 📦 Production Build & Testing
To compile the project for production, run:
```bash
npm run build
```
The output bundle will be generated inside the `dist/` directory. You can test it locally by running:
```bash
npm run preview
```

---

## ☁️ Deployment on Vercel

This repository is ready for immediate deployment on [Vercel](https://vercel.com/).

### Deployment Steps:
1. Log in to Vercel and click **Add New Project**.
2. Import this repository.
3. In the **Build & Development Settings**, verify the defaults:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Expand the **Environment Variables** section and configure your EmailJS keys:
   * `VITE_EMAILJS_SERVICE_ID`
   * `VITE_EMAILJS_TEMPLATE_ID`
   * `VITE_EMAILJS_PUBLIC_KEY`
5. Click **Deploy**. Vercel will automatically build the site and deploy it.
