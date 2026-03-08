# RunbookForge

RunbookForge converts incident summaries into actionable on-call runbooks using AI.

## What it does
- Takes an incident + constraints
- Calls Compute Community LLM endpoint
- Returns triage checklist, remediation steps, rollback criteria, and postmortem outline

## How to Run (from zero)
### Prerequisites
- Git
- Node.js 18+

### Setup
1. `git clone https://github.com/sundaiclaw/sundai-runbookforge.git`
2. `cd sundai-runbookforge`
3. `npm install`

### Run
1. `CC_API_KEY=<your_key> CC_BASE_URL=https://computecommunity.com/sundai-server/v1 CC_MODEL=MiniMaxAI/MiniMax-M2.5 npm start`
2. Open `http://localhost:10000`

## Limitations
- Output quality depends on prompt quality.
- No org-specific runbook memory or ticket integrations yet.

Build on Sundai Club on March 8, 2026  
Sundai Project: TO_BE_FILLED
