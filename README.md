# AI Prep Roadmap

A personal web app holding a structured roadmap to prepare for **AI Engineer** and **Forward Deployed Engineer (FDE)** roles, built around a data/ETL architecture background.

- 9 phases, ~350 hours: Python & backend → Azure & DevOps → LLM foundations → RAG → Agents & MCP → Evals & LLMOps → FDE skills → Interview prep
- Curated courses and resources per phase (core vs optional, all free) and a portfolio project per phase
- Progress tracking, study-time log, skills self-assessment
- Adjustable pace: change hours/week and every date recalculates
- Works on phone and desktop; progress syncs across devices when deployed to Azure

## Structure

```
app/                         static front end (no build step)
  roadmap-data.js            all roadmap content – edit this to change phases, topics, resources
  app.js, styles.css, index.html
  staticwebapp.config.json   routes, GitHub sign-in, API runtime
api/                         Azure Functions (managed by Static Web Apps)
  src/functions/progress.js  GET/PUT /api/progress → one JSON blob per user in Azure Storage
deploy/azure-setup.sh        one-time Azure setup (run in Azure Cloud Shell)
.github/workflows/           added by Azure during setup; deploys on every push to main
```

## Install as an app

Open the site, sign in, then:
- **Laptop (Chrome or Edge):** click the install icon in the address bar.
- **iPhone (Safari):** Share → Add to Home Screen.
- **Android (Chrome):** menu → Install app.

## Run locally

Open `app/index.html` in a browser. Progress is saved in that browser (localStorage).

## Deploy to Azure (one time, ~5 minutes)

1. Open **Azure Cloud Shell** (Bash) at https://shell.azure.com.
2. Copy `deploy/azure-setup.sh` into Cloud Shell: either use **Manage files → Upload**, or run `nano setup.sh`, paste the script, and save. Then run `bash setup.sh` (or `bash azure-setup.sh` if uploaded).
3. The script creates a resource group, a **Free** Static Web App and a small storage account. It asks you to sign in to GitHub with a one-time code; Azure then commits a deploy workflow to this repo and the first deployment starts (about 2 minutes).
4. Every later push to `main` redeploys automatically.
5. Open the URL the script prints and sign in with GitHub.

### Cost

- Static Web Apps **Free** plan: $0 (includes the managed Functions API and GitHub sign-in).
- Storage account (Standard LRS, a few KB of JSON): a few cents per month at most.

### Security

- Every page and the API require GitHub sign-in.
- The API only reads/writes progress for the GitHub accounts in the `ALLOWED_GITHUB_USERS` app setting. Other signed-in GitHub users can see the roadmap content but have no access to your progress.
- No secrets are stored in the repo. The storage connection string lives in the Static Web App's app settings.

## Changing the roadmap

Edit `app/roadmap-data.js`. Keep existing `id` values stable: saved progress is keyed by id.
