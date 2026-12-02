# Red Line & Storyboard

- **Talk Title**: DevOps in the age of GenAI
- **Talk Slug**: `agents-in-ops`
- **Event / Audience**: Internal RBI talk for Ops, SRE, and platform engineers
- **Target Duration**: 20 minutes (11 slides), then live demo
- **Theme / Style**: RBI branding with Matthias's visual storytelling
- **Story Hook**: Replay a product incident twice: first as the manual investigation a DevOps engineer runs across tools and web searches, then as a workflow the engineer has taught agents to run.
- **Golden Takeaway**: The role shifts from repeatedly assembling the investigation by hand to building, testing, and improving the agents that run it.

## Red Line Narrative Arc

1. **Manual Investigation (4 min)**: One alert sends the engineer through internal systems, Google, and Stack Overflow. Search results suggest hypotheses; evidence from the workload tests them.
2. **The Role Shift (4 min)**: Replay the manual investigation and identify its repeatable parts. The DevOps engineer now designs that workflow.
3. **Build the Workflow (5 min)**: Custom agents use skills for the investigation method and approved MCP tools for access to systems. A prompt or an alert can start the workflow.
4. **Automated Outputs (5 min)**: The workflow publishes a source-linked incident dashboard and opens a draft GitHub pull request for review. Show actual elapsed time in the demo instead of promising a fixed latency.
5. **Takeaway & Demo (2 min)**: A pod dies in an isolated product environment. Follow the workflow from alert to dashboard to draft PR.

## Planned Slide-by-Slide Storyboard

The on-slide text below excludes the RBI footer.

| # | Chapter Folder | Slide File | Layout | On-Slide Text | Picture Concept & Emotion | Key Spoken Message | Status |
|---|---|---|---|---|---|---|---|
| 01 | `01-hook` | `01-title.md` | 01 Cover | DevOps in the age of GenAI | Browser windows become a connected workflow; curiosity. | Introduce the same incident investigated two ways. | Done |
| 02 | `01-hook` | `02-on-call-scramble.md` | 07 Mega Number | One alert. Eight systems. | On-call engineer surrounded by screens; recognition. | Recreate the tab-switching and public searches of manual RCA. | Done |
| 03 | `02-role-shift` | `03-manual-rca.md` | 12 Framed Visual | Clues are not a root cause. | Evidence converges into a timeline; skepticism. | Separate observed events, hypotheses, and evidence that tests them. | Done |
| 04 | `02-role-shift` | `04-role-shift.md` | 08 Two Columns | From tab hunter to agent builder. | The same work shown as manual steps and a repeatable workflow; possibility. | Engineers design and test the investigation instead of performing each step every time. | Done |
| 05 | `03-workflow` | `05-investigation-skill.md` | 05 Statement + Picture | Teach the agent how to investigate. | Investigation checklist; clarity. | Encode scope, evidence checks, source citations, and missing-data behavior in skills. | Done |
| 06 | `03-workflow` | `06-mcp-tools.md` | 12 Framed Visual | MCP connects the tools. | Four pairs of systems connect to one workflow; relief. | Skills define the method; authorized MCP tools provide access. | Done |
| 07 | `03-workflow` | `07-workflow-trigger.md` | 08 Two Columns | One prompt. Or one alert. | Two entry points into the same flow; anticipation. | A manual prompt or an automated alert can start the same workflow. | Done |
| 08 | `04-outputs` | `08-incident-dashboard.md` | 12 Framed Visual | What happened? Show the evidence. | Illustrative dashboard with timeline and evidence; clarity. | Show impact, probable cause, linked observations, open questions, and measured time to first report. | Done |
| 09 | `04-outputs` | `09-draft-pull-request.md` | 12 Framed Visual | From finding to proposed fix. | Draft PR preview tied to incident evidence; payoff. | The agent opens a draft GitHub PR when evidence supports a change. Review, merge, and deploy stay separate. | Done |
| 10 | `05-takeaways` | `10-build-the-investigation.md` | 05 Statement + Picture | Build the investigation once. | One workflow reused across incidents; payoff. | Invest engineering time in making diagnosis repeatable and improving it. | Done |
| 11 | `05-takeaways` | `11-demo-handoff.md` | 12 Framed Visual | Same incident. Now watch the agents. | A lost pod leads to a dashboard and draft PR; suspense. | Switch to the isolated product demo and verify the dashboard and draft PR. | Done |
