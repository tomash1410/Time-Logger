# Log My Time

A minimal Next.js app for logging time to Jira. Enter your work sessions for the day, preview the Jira payloads, and post worklogs in one click.

## Features

- Define aliases (friendly names → Jira ticket keys)
- Build a day's schedule with sequential start times (from 09:00)
- Preview the exact JSON payload before sending
- Post all worklogs to Jira in one click

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in your Jira credentials:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```
JIRA_BASE_URL=https://yourcompany.atlassian.net
JIRA_EMAIL=you@yourcompany.com
JIRA_API_TOKEN=your_api_token_here
```

Generate a Jira API token at: https://id.atlassian.com/manage-profile/security/api-tokens

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

1. Push to a GitHub repo
2. Import the repo in [Vercel](https://vercel.com)
3. Add the three environment variables in your Vercel project settings
4. Deploy

## Aliases

The app ships with placeholder aliases (`PROJ-001`, `PROJ-002`, etc.). Replace these with your real Jira ticket keys using the Edit/Delete buttons in the UI. Changes are in-memory only — to make them permanent, edit the `defaultAliases` array in `components/TimeLogTab.tsx`.
