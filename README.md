# Aarush Jain — Portfolio
Live (after deploy): https://aarush1137.github.io/portfolio/
Vite + React + TypeScript + Tailwind CSS. Grainy-gradient themes (Obsidian Copper / Midnight Teal / Paper Grain), Cmd+K palette, featured LoopForge + UnSmoke, filterable GitHub archive, timeline, skills.
## Develop
npm install && npm run dev
## Build
npm run build  (base /portfolio/)
## Deploy
Push to main; GitHub Actions (.github/workflows/deploy.yml) builds and deploys to GitHub Pages. Repo Settings → Pages → Source: GitHub Actions.
## Update resume
Replace public/aarush_resume.pdf, commit, push.
## Add a project
Edit repos/featured arrays in src/App.tsx, commit, push.
