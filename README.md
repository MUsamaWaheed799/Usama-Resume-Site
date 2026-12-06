# Muhammad Usama Waheed – Online Resume

A static, Vercel-ready resume website built with Next.js (App Router), React, TypeScript, Tailwind CSS, and Lucide icons. It has a one-page profile (hero, about, experience, skills, projects, achievements, education, certifications, contact) and a dedicated `/resume` route with an in-site PDF viewer.

## Features
- Sticky navbar with active-section highlighting, smooth scrolling, and a mobile hamburger menu
- `/resume` viewer: all pages rendered locally with pdf.js, zoom in/out, page navigation, Download PDF, Print Resume, Open PDF, and a fallback with open/download links
- NaSCoN'26 certificate preview (click to enlarge, Esc to close)
- SEO metadata, Open Graph tags, favicon, semantic HTML, keyboard-accessible controls
- No backend, no API keys, no environment variables

## Tech stack
Next.js 15, React 19, TypeScript, Tailwind CSS 3, lucide-react, pdfjs-dist 4.10.38 (pinned).

## Project structure
```
src/
  app/        layout.tsx, page.tsx, globals.css, icon.svg, resume/page.tsx
  components/ Navbar, Hero, About, Experience, Skills, Projects, Achievements,
              Education, Certifications, ResumeViewer, Contact, Footer, Section
  data/       resume.ts   (all content lives here)
  types/      index.ts
public/
  resume/Muhammad_Usama_Waheed_CV.pdf
  images/profile.jpg, nascon-certificate.jpg
  pdf.worker.min.mjs      (pdf.js worker, copied from node_modules/pdfjs-dist/build)
```

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Update your content
- Text, links, skills, projects: edit `src/data/resume.ts`.
- New CV: replace `public/resume/Muhammad_Usama_Waheed_CV.pdf` (keep the same file name).
- If you ever upgrade `pdfjs-dist`, re-copy `node_modules/pdfjs-dist/build/pdf.worker.min.mjs` to `public/pdf.worker.min.mjs` so the versions match.

## Upload to GitHub
Create an empty repository on GitHub first, then:
```bash
git init
git add .
git commit -m "Initial professional resume website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Deploy on Vercel
1. Sign in at vercel.com and choose **Add New → Project**.
2. Import your GitHub repository.
3. Leave the defaults (Framework: Next.js, build command `next build`) and click **Deploy**.
4. Open the generated URL and check `/resume`.

## Testing checklist
- [ ] Home page loads, no console errors
- [ ] Every navbar link scrolls to its section; Resume opens `/resume`
- [ ] Mobile menu opens, closes, and navigates
- [ ] `/resume` shows all 3 pages; zoom and page buttons work
- [ ] Download PDF saves the file; Open PDF opens a new tab; Print Resume opens the print dialog
- [ ] Certificate opens in a larger preview and closes with Esc or the close button
- [ ] LinkedIn, GitHub, AquaX-AI, email, and phone links work
- [ ] `npm run build` succeeds
