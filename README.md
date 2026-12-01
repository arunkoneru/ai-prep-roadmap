# AI Prep Roadmap

A personal web app holding a structured roadmap to prepare for **AI Engineer** and **Forward Deployed Engineer (FDE)** roles, built around a data/ETL architecture background.

- 9 phases, ~350 hours: Python & backend → Azure & DevOps → LLM foundations → RAG → Agents & MCP → Evals & LLMOps → FDE skills → Interview prep
- Curated courses and resources per phase (core vs optional, free vs paid) and a portfolio project per phase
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
.github/workflows/           deploys on every push to main
```

## Run locally

Open `app/index.html` in a browser. Progress is saved in that browser (localStorage).

## Deploy to Azure (one time, ~5 minutes)

1. Open **Azure Cloud Shell** (Bash) at https://shell.azure.com.
2. Run:
   ```bash
   curl -fsSL https://raw.githubusercontent.com/arunkoneru/ai-prep-roadmap/main/deploy/azure-setup.sh -o setup.sh
   ```
   The repo is private, so if that fails, paste the contents of `deploy/azure-setup.sh` into a file in Cloud Shell instead. Then run `bash setup.sh`.
3. The script creates a resource group, a **Free** Static Web App and a small storage account, then prints a deployment token.
4. Add the token as a GitHub Actions secret named `AZURE_STATIC_WEB_APPS_API_TOKEN` (the script prints the exact link), then re-run the **Deploy to Azure Static Web Apps** workflow.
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
