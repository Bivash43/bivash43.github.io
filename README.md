# bivash43.github.io

Personal portfolio web application for **Bivash Magar**, built as an interactive Bento Grid with React, Vite, and Tailwind CSS.

## Features

- **Interactive Bento Grid Layout** with mouse-tracking spotlight cards and light/dark theme toggle
- **Project Sentinel Pipeline Simulator** visualizing the event-driven fraud detection flow
- **XAI Drift Audit Research Tracker** reflecting ongoing Masters in Research dissertation milestones
- **personal-assistant Roadmap Tracker** synced with phase-by-phase build status
- **AMNIL Technologies Experience Spotlight** and filterable Technical Stack matrix
- **Automated GitHub Pages Deployment** via GitHub Actions

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Updating Content

All profile details, project summaries, roadmap milestones, experience highlights, and skills are centralized in `src/data/portfolio.js`.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which installs dependencies, runs `npm run build`, and publishes `dist/` to GitHub Pages. Ensure **Settings → Pages → Source** is set to **GitHub Actions**.
