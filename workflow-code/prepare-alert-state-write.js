const row = $input.item.json;

return {
  json: {
    'Alert Key': row.breachId,
    'Issue Key': row.issueKey,
    'Breach Type': row.activeBreach?.breachType || row.breachType || '',
    Status: row.breachStatus || row.status || '',
    'Escalation Level': String(row.escalationLevel ?? ''),
    'SLA Limit Min': String(row.breachSlaLimitMin ?? ''),
    'Threshold Min': String(row.thresholdMin ?? ''),
    'After Breach Min': String(row.afterBreachMin ?? ''),
    'First Alerted At IST': row.firstAlertedAt || new Date().toISOString(),
    'Last Alerted At IST': new Date().toISOString(),
    'Alert Count': String(row.alertCount || 1),
    'Alert Status': row.alertStatus || 'active',
  },
};
