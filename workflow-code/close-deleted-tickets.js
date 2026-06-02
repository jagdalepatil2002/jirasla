const config = $('Merge Config').first().json;
const timezone = config.timezone || 'Asia/Kolkata';
const tz = timezone === 'IST' ? 'Asia/Kolkata' : timezone;
const sheetTicketMap = config.sheetTicketMap || {};
const finalStatuses = [...(config.finalStatuses || []), ...(config.terminalStatuses || [])];

function normalizeStatus(status) {
  return String(status || '').trim().toLowerCase();
}

function trackingStatus(row) {
  const value = String(row['Tracking Status'] || row.trackingStatus || 'Active').trim();
  return value || 'Active';
}

function isFinalOrTerminalStatus(status) {
  const s = normalizeStatus(status);
  return finalStatuses.some((name) => normalizeStatus(name) === s);
}

const currentKeys = new Set(
  $('Calculate Status Flow Times').all()
    .map((item) => item.json.issueKey)
    .filter(Boolean),
);

const activeAlertKeys = Object.values(config.alertStateMap || {})
  .filter((row) => String(row.alertStatus || '').toLowerCase() === 'active')
  .map((row) => row.issueKey)
  .filter(Boolean);

const activeSheetKeys = Object.entries(sheetTicketMap)
  .filter(([, row]) => trackingStatus(row).toLowerCase() === 'active')
  .map(([key]) => key);

const trackedKeys = [...new Set([...activeSheetKeys, ...activeAlertKeys])];
const nowStr = new Date().toLocaleString('en-IN', {
  timeZone: tz,
  dateStyle: 'medium',
  timeStyle: 'short',
});

const outputs = [];
for (const issueKey of trackedKeys) {
  if (currentKeys.has(issueKey)) continue;

  const existing = { ...(sheetTicketMap[issueKey] || { 'Issue Key': issueKey }) };
  if (trackingStatus(existing).toLowerCase() !== 'active') continue;

  const lastStatus = existing['Current Status'] || existing.currentStatus || '';
  const newTracking = isFinalOrTerminalStatus(lastStatus) ? 'Closed' : 'Deleted';

  outputs.push({
    json: {
      ...existing,
      'Issue Key': issueKey,
      'Tracking Status': newTracking,
      'Last Checked': nowStr,
    },
  });
}

return outputs;
