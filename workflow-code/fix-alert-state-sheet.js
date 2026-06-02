/**
 * One-time: clear Alert_State tab and rebuild headers from Alert_State.csv.
 * WARNING: wipes alert dedup history (emails may resend for open breaches).
 *
 * Usage: node workflow-code/fix-alert-state-sheet.js
 */
const { spawnSync } = require('child_process');
const path = require('path');

const result = spawnSync(
  process.execPath,
  [path.join(__dirname, 'sync-sheets-config.js'), '--fix-alert-state-only'],
  { stdio: 'inherit' },
);

process.exit(result.status ?? 1);
