# Agent instructions

## Integration branch

Agents do not branch from `main` or open pull requests to `main` for ordinary work. Branch from `agent-dev`, push your branch, report, and the integrator merges it into `agent-dev`. Pull requests to `main` are only for exempt work and for the batch pull request. Full rules, local check commands and exemptions: [docs/agents/integration-branch.md](docs/agents/integration-branch.md).

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues on jvillalobos22/juanton-dev-portfolio, using the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the five default triage labels (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
