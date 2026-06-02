const items = $input.all();
const outputs = [];

for (const item of items) {
  const row = item.json || {};
  const issueKey = String(row['Issue Key'] || '').trim();
  if (!issueKey || issueKey === 'Issue Key' || issueKey.startsWith('(GUIDE')) continue;

  const existing = String(row['Tracking Status'] || row.trackingStatus || '').trim();
  if (existing) continue;

  const current = String(row['Current Status'] || '').trim().toLowerCase();
  let tracking = 'Active';
  if (current.includes('deleted from jira') || current.includes('(ticket deleted')) {
    tracking = 'Deleted';
  } else if (current.startsWith('closed')) {
    tracking = 'Closed';
  }

  outputs.push({
    json: {
      'Issue Key': issueKey,
      'Tracking Status': tracking,
    },
  });
}

return outputs.length
  ? outputs
  : [{ json: { 'Issue Key': '__none__', 'Tracking Status': '' } }];
