# Jira SLA Tracker (n8n + Google Sheets + Gmail)

Monitors Jira ticket SLAs, writes results to Google Sheets, and sends breach / L2 / L3 escalation emails.

**For AI agents and detailed architecture:** read **[AGENTS.md](./AGENTS.md)** first — it contains workflow IDs, file map, deploy steps, and pitfalls.

## Quick start

```bash
git clone https://github.com/jagdalepatil2002/jirasla.git
cd jirasla
copy .env.example .env          # set N8N_MCP_TOKEN

node workflow-code/sync-sheets-config.js   # push sheet config from CSV
node workflow-code/deploy-workflow.js      # deploy workflow to n8n
```

## Links

- **n8n workflow:** https://tejasjagdaleassetcues.app.n8n.cloud/workflow/dxGQEYLrgw5hnrEp
- **Google Sheet:** https://docs.google.com/spreadsheets/d/1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y/edit
- **Jira:** https://assetcues26.atlassian.net

## Edit config without redeploy

Change tabs in the Google Sheet (or CSV under `sheets-setup/` + sync). See `sheets-setup/README.md`.

## Edit code

Change files in `workflow-code/`, then:

```bash
node workflow-code/build-workflow.js
node workflow-code/deploy-workflow.js
```
