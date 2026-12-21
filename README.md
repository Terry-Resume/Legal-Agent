# Legal

**Live: [terry-resume.github.io/Legal-Agent](https://terry-resume.github.io/Legal-Agent/)**

Checks a studio agreement for missing or risky terms, with notes on California employment, IP and privacy law.

Built with React and Vite. All people, games and numbers are fictional.

## The problem

A studio signs contractor, revenue-share and offer agreements every month, and the risky gaps (no IP assignment, a non-compete California won't enforce) are easy to miss without a lawyer reading every one.

## Who it's for

The founder, as a first pass before sending an agreement to a lawyer, not instead of one.

## Key product decisions

- **A checklist, named as one.** It looks for clauses by their wording and says what it found, what it couldn't find and what to change.
- **No clean bill of health.** When every clause is found, the result says that this is not the same as the agreement being safe to sign, and lists what it does not check.
- **California first.** Notes cite the California rules a small studio most often runs into.

## What I left out

- Reading meaning rather than wording, which needs a model and a lawyer's review.

## How I'd measure it

- Agreements sent to a lawyer with every high-risk item already fixed.
- High-risk findings per agreement over time.

## What it shares

- Reviews can be saved to Documents
- The first next step can be sent to Assistant
- Sample agreements use the studio’s own people and games

It is a wording checklist in `src/reviewer.js`, not legal advice and not an AI model.

## How the apps share data

This is one of twelve apps for Lantern Row Games, a fictional studio. They are all published under one address, so they share storage in the visitor’s browser. `studio/` answers `fetch('/api/…')` calls from that storage and tells every open tab when something changes. There is no server and no sign-in. Each visitor has their own copy of the data, and “Reset sample data” in the app menu restores the original.

Every repository carries the same `studio/` folder, so a change to it needs copying to the other eleven.

The twelve apps, with the repository each one lives in:

| App | Repository | What it does |
| --- | --- | --- |
| [Projects](https://terry-resume.github.io/PM-Tool/) | `PM-Tool` | Roadmap, Gantt, sprints, burndown and project health |
| [Calendar](https://terry-resume.github.io/Calendar-Scheduler/) | `Calendar-Scheduler` | Meetings, availability and time-zone-aware booking |
| [Documents](https://terry-resume.github.io/Document-Repo/) | `Document-Repo` | Design docs, policies and templates with a naming rule |
| [People](https://terry-resume.github.io/HR-Tool/) | `HR-Tool` | Roster, hiring, onboarding, agreements and compliance |
| [Assistant](https://terry-resume.github.io/Executive-Assistant/) | `Executive-Assistant` | Action items, and follow-ups pulled from meeting notes |
| [Job search](https://terry-resume.github.io/Job-Agent/) | `Job-Agent` | The candidate side of hiring: openings scored against a profile |
| [Video](https://terry-resume.github.io/Video-Editor/) | `Video-Editor` | Edit plans, clips and captions from a transcript |
| [Social](https://terry-resume.github.io/Social-Media-Dash/) | `Social-Media-Dash` | Content pipeline, schedule and reach |
| [Finance](https://terry-resume.github.io/burnrate-finance/) | `burnrate-finance` | Burn, runway, budget against actual, and what-if runway |
| [Analytics](https://terry-resume.github.io/prism-analytics/) | `prism-analytics` | Self-serve charts and reports |
| [AI quality](https://terry-resume.github.io/PRD/) | `PRD` | Tests and a ship gate for AI features |
| **Legal** (this app) | `Legal-Agent` | A wording checklist for studio agreements |

Open any app and choose **How these apps connect** in the top bar for a three-step tour.

## Run it

```bash
npm install
npm run dev
npm test
npm run build
```

Run on its own, an app works with its own copy of the sample data. Pushing to `main` publishes the site through GitHub Actions.
