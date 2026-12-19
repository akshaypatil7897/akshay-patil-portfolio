# Akshay Patil — Immersive Portfolio

A React + Vite portfolio with three full-screen stages:

1. **Welcome** — introduction, portrait and Enter My World action.
2. **Portal transition** — animated red/white tunnel; automatically moves to the dashboard.
3. **Portfolio dashboard** — About, Skills, Projects, Experience, Education and Contact.

## Run locally

Install Node.js (LTS), then open this folder in VS Code.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## Personalization

- Your uploaded portrait is stored at `public/images/akshay-patil.webp`.
- The small **AP** monogram is a CSS overlay on the shirt area; it does not alter your original photo.
- Update text, skills, project descriptions and links in `src/App.jsx`.
- Update colors, spacing and animation in `src/styles.css`.
- Add your final resume PDF as `public/Akshay_Patil_Resume.pdf` for the Download CV button to work.
- Confirm the exact company designation, joining dates and project details before publishing.

## Notes

This project uses a client-side stage transition (Welcome → Portal → Dashboard). The portal is a timed animation, not a separate URL route. It behaves as three distinct full-screen experiences inside one React application.
