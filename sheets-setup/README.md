# Google Sheets Setup for SLA Tracker

## Option A — Automated sync (recommended)

If n8n already has **Google Sheets OAuth2 API** credentials (same as the SLA tracker workflow):

```bash
node workflow-code/sync-sheets-config.js
```

This creates/updates these tabs in spreadsheet `1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y`:

- **Config_README** — start here: overview of every tab and when to edit what
- **SLA_Matrix** — full replace with TAB GUIDE + COLUMN GUIDE rows at top
- **Final_Statuses** — full replace with descriptions per status
- **Notification_Config** — full replace with Description column for each setting
- **Alert_State** — header + guide rows only (existing alert rows preserved)
- **Sheet1** — row 1 headers + (GUIDE) rows explaining each column

Guide rows (starting with `TAB GUIDE` or `COLUMN GUIDE`) are **ignored by the workflow** — they are documentation only.

## Option B — Manual import in Google Sheets

Open: https://docs.google.com/spreadsheets/d/1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y/edit

For each tab below:

1. Click **+** at the bottom to add a tab (or select existing tab)
2. Rename the tab exactly as shown
3. **File → Import → Upload** the CSV from `sheets-setup/`
4. Choose **Replace current sheet** (for config tabs)

| Tab name | CSV file |
|----------|----------|
| SLA_Matrix | `SLA_Matrix.csv` |
| Final_Statuses | `Final_Statuses.csv` |
| Notification_Config | `Notification_Config.csv` |
| Alert_State | `Alert_State.csv` |
| Sheet1 (row 1 only) | Paste header row from `Sheet1-headers.csv` |

**Sheet1 columns (clean layout):** ticket summary, minutes-based SLA fields, readable **Status Flow** (e.g. `1. RCA Discovery · 66 min · limit 45 min · BREACH · NOW`), **Time per Status (Min)**, and **Active Breach Summary** (current breach only — one line).

After import, run the n8n SLA tracker workflow once to verify config reads succeed.

If revised due date is not detected, check a sample issue execution output for the custom field key (e.g. `customfield_12345`) and update `revised_due_date_field` in Notification_Config.
