import { workflow, node, trigger, ifElse, expr } from '@n8n/workflow-sdk';

const Schedule___Check_Jira_Tickets = node({
  type: 'n8n-nodes-base.scheduleTrigger',
  version: 1.3,
  config: {
    name: "Schedule - Check Jira Tickets",
    parameters: {
  "rule": {
    "interval": [
      {
        "field": "minutes",
        "minutesInterval": 2
      }
    ]
  }
}
  }
});

const Read_SLA_Matrix = node({
  type: 'n8n-nodes-base.googleSheets',
  version: 4.7,
  config: {
    name: "Read SLA Matrix",
    parameters: {
  "operation": "read",
  "documentId": {
    "__rl": true,
    "value": "1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y",
    "mode": "list",
    "cachedResultName": "SLA TRACKING SETUP",
    "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y/edit"
  },
  "sheetName": {
    "__rl": true,
    "value": "SLA_Matrix",
    "mode": "name"
  },
  "options": {}
}
  }
});

const Read_Final_Statuses = node({
  type: 'n8n-nodes-base.googleSheets',
  version: 4.7,
  config: {
    name: "Read Final Statuses",
    parameters: {
  "operation": "read",
  "documentId": {
    "__rl": true,
    "value": "1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y",
    "mode": "list",
    "cachedResultName": "SLA TRACKING SETUP",
    "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y/edit"
  },
  "sheetName": {
    "__rl": true,
    "value": "Final_Statuses",
    "mode": "name"
  },
  "options": {}
},
    executeOnce: true
  }
});

const Read_Notification_Config = node({
  type: 'n8n-nodes-base.googleSheets',
  version: 4.7,
  config: {
    name: "Read Notification Config",
    parameters: {
  "operation": "read",
  "documentId": {
    "__rl": true,
    "value": "1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y",
    "mode": "list",
    "cachedResultName": "SLA TRACKING SETUP",
    "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y/edit"
  },
  "sheetName": {
    "__rl": true,
    "value": "Notification_Config",
    "mode": "name"
  },
  "options": {}
},
    executeOnce: true
  }
});

const Read_Status_Escalation = node({
  type: 'n8n-nodes-base.googleSheets',
  version: 4.7,
  config: {
    name: "Read Status Escalation",
    parameters: {
  "operation": "read",
  "documentId": {
    "__rl": true,
    "value": "1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y",
    "mode": "list",
    "cachedResultName": "SLA TRACKING SETUP",
    "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y/edit"
  },
  "sheetName": {
    "__rl": true,
    "value": "Status_Escalation",
    "mode": "name"
  },
  "options": {}
},
    executeOnce: true
  }
});

const Read_Alert_State = node({
  type: 'n8n-nodes-base.googleSheets',
  version: 4.7,
  config: {
    name: "Read Alert State",
    parameters: {
  "operation": "read",
  "documentId": {
    "__rl": true,
    "value": "1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y",
    "mode": "list",
    "cachedResultName": "SLA TRACKING SETUP",
    "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y/edit"
  },
  "sheetName": {
    "__rl": true,
    "value": "Alert_State",
    "mode": "name"
  },
  "options": {}
},
    executeOnce: true
  }
});

const Read_Sheet1_Tickets = node({
  type: 'n8n-nodes-base.googleSheets',
  version: 4.7,
  config: {
    name: "Read Sheet1 Tickets",
    parameters: {
  "operation": "read",
  "documentId": {
    "__rl": true,
    "value": "1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y",
    "mode": "list",
    "cachedResultName": "SLA TRACKING SETUP",
    "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y/edit"
  },
  "sheetName": {
    "__rl": true,
    "value": "gid=0",
    "mode": "list",
    "cachedResultName": "Sheet1"
  },
  "options": {}
},
    executeOnce: true
  }
});

const Merge_Config = node({
  type: 'n8n-nodes-base.code',
  version: 2,
  config: {
    name: "Merge Config",
    parameters: {
  "jsCode": "const slaRows = $('Read SLA Matrix').all().map(i => i.json);\nconst finalRows = $('Read Final Statuses').all().map(i => i.json);\nconst configRows = $('Read Notification Config').all().map(i => i.json);\nconst statusEscalationRows = $('Read Status Escalation').all().map(i => i.json);\nconst alertRows = $('Read Alert State').all().map(i => i.json);\nconst sheetRows = $('Read Sheet1 Tickets').all().map(i => i.json);\n\nfunction isGuideText(value) {\n  const text = String(value || '').trim();\n  return text.startsWith('TAB GUIDE') || text.startsWith('COLUMN GUIDE');\n}\n\nfunction isGuideRow(row) {\n  return isGuideText(row.Description)\n    || isGuideText(row.description)\n    || isGuideText(row.Key)\n    || isGuideText(row.key)\n    || isGuideText(row.Status)\n    || isGuideText(row.status)\n    || isGuideText(row['Alert Key'])\n    || isGuideText(row.alertKey)\n    || isGuideText(row.Level)\n    || isGuideText(row.level);\n}\n\nfunction parseAfterBreachMin(value) {\n  const n = parseInt(String(value ?? '').trim(), 10);\n  return Number.isFinite(n) && n > 0 ? n : null;\n}\n\nfunction normalizeFieldName(name) {\n  return String(name || '').toLowerCase().replace(/[_\\s]+/g, ' ').trim();\n}\n\n/** Google Sheets / CSV may vary header spacing or casing — match flexibly. */\nfunction pickRowField(row, ...candidates) {\n  for (const candidate of candidates) {\n    if (!candidate) continue;\n    const direct = row[candidate];\n    if (direct !== undefined && direct !== null && String(direct).trim() !== '') {\n      return String(direct).trim();\n    }\n  }\n\n  const normalizedEntries = Object.entries(row).map(([key, value]) => ({\n    key,\n    norm: normalizeFieldName(key),\n    value,\n  }));\n\n  for (const candidate of candidates) {\n    const normCandidate = normalizeFieldName(candidate);\n    const match = normalizedEntries.find((entry) => entry.norm === normCandidate);\n    if (match && String(match.value ?? '').trim() !== '') {\n      return String(match.value).trim();\n    }\n  }\n\n  return '';\n}\n\nconst notificationConfig = {};\nfor (const row of configRows) {\n  if (isGuideRow(row)) continue;\n  const key = String(row.Key || row.key || '').trim();\n  const value = row.Value ?? row.value;\n  if (!key) continue;\n  notificationConfig[key.trim()] = value;\n}\n\nconst statusEscalationMap = {};\nfor (const row of statusEscalationRows.filter((r) => !isGuideRow(r))) {\n  const status = String(row.Status || row.status || '').trim();\n  if (!status || status === 'Status') continue;\n\n  statusEscalationMap[status.toLowerCase()] = {\n    status,\n    breach: {\n      level: 1,\n      tier: 'breach',\n      afterBreachMin: 0,\n      subjectPrefix: pickRowField(row, 'Breach Subject Prefix', 'breachSubjectPrefix') || '[SLA BREACH]',\n      toEmails: pickRowField(row, 'Breach To', 'breachTo', 'Breach TO'),\n      ccEmails: pickRowField(row, 'Breach CC', 'breachCc', 'Breach Cc'),\n      bccEmails: pickRowField(row, 'Breach BCC', 'breachBcc', 'Breach Bcc'),\n    },\n    l2AfterBreachMin: parseAfterBreachMin(pickRowField(row, 'L2 After Breach Min', 'l2AfterBreachMin')),\n    l2: {\n      level: 2,\n      tier: 'L2',\n      subjectPrefix: pickRowField(row, 'L2 Subject Prefix', 'l2SubjectPrefix') || '[ESCALATION L2]',\n      toEmails: pickRowField(row, 'L2 To', 'l2To', 'L2 TO'),\n      ccEmails: pickRowField(row, 'L2 CC', 'l2Cc', 'L2 Cc'),\n      bccEmails: pickRowField(row, 'L2 BCC', 'l2Bcc', 'L2 Bcc'),\n    },\n    l3AfterBreachMin: parseAfterBreachMin(pickRowField(row, 'L3 After Breach Min', 'l3AfterBreachMin')),\n    l3: {\n      level: 3,\n      tier: 'L3',\n      subjectPrefix: pickRowField(row, 'L3 Subject Prefix', 'l3SubjectPrefix') || '[URGENT ESCALATION L3]',\n      toEmails: pickRowField(row, 'L3 To', 'l3To', 'L3 TO'),\n      ccEmails: pickRowField(row, 'L3 CC', 'l3Cc', 'L3 Cc'),\n      bccEmails: pickRowField(row, 'L3 BCC', 'l3Bcc', 'L3 Bcc'),\n    },\n  };\n}\n\nconst slaMatrix = slaRows\n  .filter(r => r.Status && r.Status !== 'Status' && !isGuideRow(r))\n  .map(r => ({\n    status: r.Status,\n    highest: r.Highest ?? '',\n    high: r.High ?? '',\n    medium: r.Medium ?? '',\n    team: r['Owner Team'] || r.ownerTeam || '',\n    slaType: (r['SLA Type'] || r.slaType || 'duration').toLowerCase(),\n  }));\n\nconst finalStatuses = finalRows\n  .map(r => r.Status || r.status)\n  .filter(s => s && s !== 'Status' && !isGuideText(s));\n\nconst terminalStatuses = slaMatrix\n  .filter(r => r.slaType === 'terminal')\n  .map(r => r.status);\n\nconst noAlertStatuses = [...new Set([...finalStatuses, ...terminalStatuses])];\n\nconst trackedSheetKeys = sheetRows\n  .map((r) => r['Issue Key'] || r.issueKey)\n  .filter((key) => {\n    const k = String(key || '').trim();\n    return k && k !== 'Issue Key' && !k.startsWith('(GUIDE') && !k.startsWith('TAB GUIDE');\n  });\n\nconst sheetTicketMap = {};\nfor (const row of sheetRows) {\n  const key = String(row['Issue Key'] || row.issueKey || '').trim();\n  if (!key || key === 'Issue Key' || key.startsWith('(GUIDE') || key.startsWith('TAB GUIDE')) continue;\n  sheetTicketMap[key] = row;\n}\n\nconst alertStateMap = {};\nfor (const row of alertRows) {\n  if (isGuideRow(row)) continue;\n\n  const issueKey = row['Issue Key'] || row.issueKey;\n  let alertKey = row['Alert Key'] || row.alertKey;\n  if (!issueKey || !alertKey || alertKey === 'Alert Key' || String(alertKey).startsWith('(GUIDE')) continue;\n\n  const status = row.Status || row.status;\n  if (!status) continue;\n\n  let escalationLevel = parseInt(row['Escalation Level'] || row.escalationLevel || '0', 10) || null;\n  if (!escalationLevel) {\n    escalationLevel = (() => {\n      const match = String(alertKey || '').match(/\\|L(\\d+)$/i);\n      if (match) return parseInt(match[1], 10);\n      if (String(alertKey || '').includes('|active|')) return 1;\n      return 1;\n    })();\n  }\n\n  alertKey = `${issueKey}|${String(status).trim().toLowerCase()}|L${escalationLevel}`;\n\n  alertStateMap[alertKey] = {\n    alertKey,\n    issueKey,\n    breachType: row['Breach Type'] || row.breachType,\n    status,\n    escalationLevel,\n    slaLimitMin: row['SLA Limit Min'] ?? row.slaLimitMin ?? null,\n    thresholdMin: row['Threshold Min'] ?? row.thresholdMin ?? null,\n    afterBreachMin: row['After Breach Min'] ?? row.afterBreachMin ?? null,\n    firstAlertedAt: row['First Alerted At IST'] || row.firstAlertedAt,\n    lastAlertedAt: row['Last Alerted At IST'] || row.lastAlertedAt,\n    alertCount: parseInt(row['Alert Count'] || row.alertCount || '0', 10),\n    alertStatus: row['Alert Status'] || row.alertStatus || 'active',\n  };\n}\n\nconst finalsJql = noAlertStatuses.map(s => `\"${s.replace(/\"/g, '\\\\\"')}\"`).join(', ');\nconst project = notificationConfig.jira_project || 'DEMO';\nconst updatedDays = parseInt(notificationConfig.jira_updated_days || '14', 10);\n\nconst jql = noAlertStatuses.length\n  ? `project = \"${project}\" AND statusCategory != Done AND status NOT IN (${finalsJql}) AND updated >= -${updatedDays}d ORDER BY updated DESC`\n  : `project = \"${project}\" AND statusCategory != Done AND updated >= -${updatedDays}d ORDER BY updated DESC`;\n\nreturn [{\n  json: {\n    slaMatrix,\n    finalStatuses,\n    terminalStatuses,\n    noAlertStatuses,\n    notificationConfig,\n    statusEscalationMap,\n    alertStateMap,\n    sheetTicketMap,\n    trackedSheetKeys,\n    jql,\n    timezone: notificationConfig.timezone || 'Asia/Kolkata',\n    defaultEmails: notificationConfig.default_emails || 'tejasjagdale00@gmail.com, tejas.jagdale@assetcues.com',\n    revisedDueDateField: notificationConfig.revised_due_date_field || 'Revised due date',\n    emailTheme: (() => {\n      const raw = String(notificationConfig.email_theme || notificationConfig.emailTheme || 'light').trim().toLowerCase();\n      if (raw === 'light' || raw === 'l') return 'light';\n      if (raw === 'dark' || raw === 'd') return 'dark';\n      return 'light';\n    })(),\n    emailVideoUrl: String(notificationConfig.email_video_url || 'https://d1pj1zqgt7za9d.cloudfront.net/wp-content/uploads/2025/12/22154534/AC-Logo-element-video_1_1_1.webm').trim(),\n    emailLogoGifUrl: String(\n      notificationConfig.email_logo_gif_url\n      || 'https://files.catbox.moe/nqnlnl.gif',\n    ).trim(),\n    emailLogoUrl: String(notificationConfig.email_logo_url || notificationConfig.email_video_poster_url || 'https://raw.githubusercontent.com/aniketv31/Logo-New/main/AssetCues-Logo.png').trim(),\n    emailVideoPosterUrl: String(notificationConfig.email_video_poster_url || 'https://raw.githubusercontent.com/aniketv31/Logo-New/main/AssetCues-Logo.png').trim(),\n  },\n}];\n"
},
    executeOnce: true
  }
});

const Fetch_All_Jira_Issues = node({
  type: 'n8n-nodes-base.httpRequest',
  version: 4.4,
  config: {
    name: "Fetch All Jira Issues",
    parameters: {
  "url": "https://assetcues26.atlassian.net/rest/api/3/search/jql",
  "authentication": "predefinedCredentialType",
  "nodeCredentialType": "jiraSoftwareCloudApi",
  "sendQuery": true,
  "queryParameters": {
    "parameters": [
      {
        "name": "jql",
        "value": "={{ $('Merge Config').first().json.jql }}"
      },
      {
        "name": "fields",
        "value": "*navigable"
      },
      {
        "name": "expand",
        "value": "changelog"
      },
      {
        "name": "maxResults",
        "value": "100"
      }
    ]
  },
  "options": {
    "batching": {
      "batch": {
        "batchSize": 1,
        "batchInterval": 1000
      }
    },
    "pagination": {}
  }
},
    executeOnce: true
  }
});

const Extract_Issues_from_Response = node({
  type: 'n8n-nodes-base.code',
  version: 2,
  config: {
    name: "Extract Issues from Response",
    parameters: {
  "jsCode": "const items = $input.all();\nconst allIssues = [];\nfor (const item of items) {\n  const response = item.json;\n  if (response.issues && Array.isArray(response.issues)) allIssues.push(...response.issues);\n}\nreturn allIssues.map(issue => ({ json: issue }));"
}
  }
});

const Calculate_Status_Flow_Times = node({
  type: 'n8n-nodes-base.code',
  version: 2,
  config: {
    name: "Calculate Status Flow Times",
    parameters: {
  "mode": "runOnceForEachItem",
  "jsCode": "const item = $input.item.json;\r\nconst config = $('Merge Config').first().json;\r\nconst slaMatrix = config.slaMatrix || [];\r\nconst timezone = config.timezone || 'Asia/Kolkata';\r\nconst revisedDueDateField = config.revisedDueDateField || 'Revised due date';\r\n\r\nconst istFormatter = new Intl.DateTimeFormat('en-IN', {\r\n  timeZone: timezone,\r\n  dateStyle: 'medium',\r\n  timeStyle: 'short',\r\n});\r\n\r\nfunction formatIST(isoOrDate) {\r\n  if (!isoOrDate) return '';\r\n  return istFormatter.format(new Date(isoOrDate));\r\n}\r\n\r\nfunction formatDurationMin(totalMin) {\r\n  const m = Math.max(0, Math.round(totalMin));\r\n  const h = Math.floor(m / 60);\r\n  const min = m % 60;\r\n  if (h === 0) return `${min} min`;\r\n  return `${h}h ${min} min`;\r\n}\r\n\r\nfunction buildStatusFlowSummary(detailedStatusFlow) {\r\n  if (!detailedStatusFlow?.length) return '';\r\n  return detailedStatusFlow.map((step, idx) => {\r\n    const isNow = step.toStatus === 'CURRENT';\r\n    const segments = [`${idx + 1}. ${step.fromStatus}`, `${step.durationMin} min`];\r\n    if (step.slaLimitMin !== null && step.slaLimitMin !== undefined) {\r\n      segments.push(`limit ${step.slaLimitMin} min`);\r\n    }\r\n    if (step.slaBreached) segments.push('BREACH');\r\n    if (isNow) segments.push('NOW');\r\n    return segments.join(' · ');\r\n  }).join('  →  ');\r\n}\r\n\r\nfunction buildTimePerStatus(totalTimeInStatuses) {\r\n  if (!totalTimeInStatuses || !Object.keys(totalTimeInStatuses).length) return '';\r\n  return Object.entries(totalTimeInStatuses)\r\n    .map(([status, min]) => `${status}: ${Math.round(min)} min`)\r\n    .join('  |  ');\r\n}\r\n\r\nfunction buildActiveBreachSummary(slaBreached, currentStatus, slaBreachReason, allBreaches) {\r\n  if (!slaBreached) return '';\r\n  const active = (allBreaches || []).find(\r\n    (b) => b.breachType === 'current' || b.breachType === 'duedate',\r\n  );\r\n  if (active) return active.breachReason;\r\n  return slaBreachReason || `${currentStatus}: SLA breached`;\r\n}\r\n\r\nfunction parseTimingToMinutes(timingStr) {\r\n  if (!timingStr || timingStr === 'Due Date' || timingStr === '—' || timingStr === '-') return null;\r\n  const str = String(timingStr).trim();\r\n  const match = str.match(/(\\d+)\\s*(Min|Hrs?)/i);\r\n  if (!match) return null;\r\n  const value = parseInt(match[1], 10);\r\n  const unit = match[2].toLowerCase();\r\n  return unit.startsWith('min') ? value : value * 60;\r\n}\r\n\r\nfunction normalizeDateValue(value) {\r\n  if (!value) return null;\r\n  if (typeof value === 'string') return value.split('T')[0];\r\n  return null;\r\n}\r\n\r\nfunction resolveRevisedDueDate(fields, fieldConfig) {\r\n  if (!fields) return null;\r\n\r\n  const standard = normalizeDateValue(fields.duedate);\r\n\r\n  if (fieldConfig && fieldConfig.startsWith('customfield_')) {\r\n    return normalizeDateValue(fields[fieldConfig]);\r\n  }\r\n\r\n  if (fieldConfig && fields[fieldConfig]) {\r\n    return normalizeDateValue(fields[fieldConfig]);\r\n  }\r\n\r\n  const dateCustomFields = [];\r\n  for (const [key, value] of Object.entries(fields)) {\r\n    if (!key.startsWith('customfield_')) continue;\r\n    const normalized = normalizeDateValue(value);\r\n    if (normalized) dateCustomFields.push({ key, date: normalized });\r\n  }\r\n\r\n  const others = dateCustomFields.filter(f => f.date !== standard);\r\n  if (others.length === 1) return others[0].date;\r\n\r\n  if (others.length > 1) {\r\n    const later = others\r\n      .filter(f => !standard || f.date > standard)\r\n      .sort((a, b) => b.date.localeCompare(a.date));\r\n    if (later.length) return later[0].date;\r\n  }\r\n\r\n  return null;\r\n}\r\n\r\nfunction getEffectiveDueDate(fields, fieldConfig) {\r\n  const standard = normalizeDateValue(fields?.duedate);\r\n  const revised = resolveRevisedDueDate(fields, fieldConfig);\r\n  if (!standard && !revised) return { standard: null, revised: null, effective: null };\r\n  if (!standard) return { standard: null, revised, effective: revised };\r\n  if (!revised) return { standard, revised: null, effective: standard };\r\n  const effective = standard >= revised ? standard : revised;\r\n  return { standard, revised, effective };\r\n}\r\n\r\nfunction findRule(statusName) {\r\n  return slaMatrix.find(r => r.status === statusName)\r\n    || slaMatrix.find(r => r.status.toLowerCase() === (statusName || '').toLowerCase());\r\n}\r\n\r\nfunction isNoAlertStatus(statusName, noAlertStatuses) {\r\n  const s = (statusName || '').trim().toLowerCase();\r\n  if (!s) return false;\r\n  if ((noAlertStatuses || []).some((x) => (x || '').trim().toLowerCase() === s)) return true;\r\n  const rule = findRule(statusName);\r\n  return rule?.slaType === 'terminal' || rule?.slaType === 'none';\r\n}\r\n\r\nfunction getDueDateEODIST(dueDateStr) {\r\n  if (!dueDateStr) return null;\r\n  const [y, m, d] = dueDateStr.split('-').map(Number);\r\n  return new Date(Date.UTC(y, m - 1, d, 18, 29, 59));\r\n}\r\n\r\nfunction getSLAForStatus(statusName, priority, effectiveDueDate, enteredAt) {\r\n  const rule = findRule(statusName);\r\n  if (!rule) return { slaType: 'none', slaLimitMin: null, owner: null };\r\n  if (rule.slaType === 'terminal' || rule.slaType === 'none') {\r\n    return { slaType: rule.slaType, slaLimitMin: null, owner: rule.team };\r\n  }\r\n\r\n  const priorityLower = (priority || '').toLowerCase();\r\n  let timingValue;\r\n  if (priorityLower === 'highest') timingValue = rule.highest;\r\n  else if (priorityLower === 'high') timingValue = rule.high;\r\n  else timingValue = rule.medium;\r\n\r\n  if (rule.slaType === 'duedate' || timingValue === 'Due Date') {\r\n    if (!effectiveDueDate) {\r\n      return { slaType: 'duedate', slaLimitMin: null, owner: rule.team, dueDateMissing: true };\r\n    }\r\n    const dueEOD = getDueDateEODIST(effectiveDueDate);\r\n    const entered = new Date(enteredAt);\r\n    const allowedMin = Math.round((dueEOD - entered) / 60000);\r\n    return { slaType: 'duedate', slaLimitMin: allowedMin > 0 ? allowedMin : 0, owner: rule.team, dueDate: effectiveDueDate };\r\n  }\r\n\r\n  const slaLimitMin = parseTimingToMinutes(timingValue);\r\n  return { slaType: 'duration', slaLimitMin, owner: rule.team };\r\n}\r\n\r\nfunction evaluateBreach(slaRule, durationMin, now, effectiveDueDate) {\r\n  if (slaRule.slaType === 'terminal' || slaRule.slaType === 'none') {\r\n    return { breached: false, reason: 'No SLA for this status' };\r\n  }\r\n  if (slaRule.slaType === 'duedate') {\r\n    if (slaRule.dueDateMissing || !effectiveDueDate) {\r\n      return { breached: false, reason: 'Due date not set — tracking phase duration only' };\r\n    }\r\n    const dueEOD = getDueDateEODIST(effectiveDueDate);\r\n    if (now > dueEOD) {\r\n      const overdueMin = Math.round((now - dueEOD) / 60000);\r\n      return {\r\n        breached: true,\r\n        reason: `Passed effective due date ${effectiveDueDate} (overdue by ${overdueMin} min)`,\r\n      };\r\n    }\r\n    return { breached: false, reason: 'Within effective due date' };\r\n  }\r\n  if (slaRule.slaLimitMin === null) {\r\n    return { breached: false, reason: 'No SLA limit configured' };\r\n  }\r\n  if (durationMin > slaRule.slaLimitMin) {\r\n    return {\r\n      breached: true,\r\n      reason: `Exceeded ${slaRule.slaLimitMin} min limit by ${durationMin - slaRule.slaLimitMin} min`,\r\n    };\r\n  }\r\n  return { breached: false, reason: 'No breach' };\r\n}\r\n\r\nconst dueDates = getEffectiveDueDate(item.fields, revisedDueDateField);\r\nconst effectiveDueDate = dueDates.effective;\r\nconst now = new Date();\r\n\r\nconst result = {\r\n  issueKey: item.key,\r\n  issueId: item.id,\r\n  summary: item.fields.summary,\r\n  currentStatus: item.fields.status.name,\r\n  priority: item.fields.priority?.name || 'None',\r\n  assignee: item.fields.assignee?.displayName || 'Unassigned',\r\n  assigneeEmail: item.fields.assignee?.emailAddress || '',\r\n  created: item.fields.created,\r\n  createdIST: formatIST(item.fields.created),\r\n  updated: item.fields.updated,\r\n  updatedIST: formatIST(item.fields.updated),\r\n  dueDate: dueDates.standard,\r\n  revisedDueDate: dueDates.revised,\r\n  effectiveDueDate,\r\n  timezone: 'IST',\r\n  statusHistory: [],\r\n  detailedStatusFlow: [],\r\n  totalTimeInStatuses: {},\r\n  currentStatusDurationMin: 0,\r\n  currentStatusEnteredAt: null,\r\n  currentStatusEnteredAtIST: null,\r\n  slaBreached: false,\r\n  slaBreachReason: '',\r\n  slaLimitMin: null,\r\n  slaOwner: null,\r\n  slaType: null,\r\n  totalFlowTimeMin: 0,\r\n  allBreaches: [],\r\n};\r\n\r\nconst statusChanges = [];\r\nif (item.changelog && item.changelog.histories) {\r\n  for (const history of item.changelog.histories) {\r\n    for (const historyItem of history.items || []) {\r\n      if (historyItem.field === 'status') {\r\n        statusChanges.push({\r\n          timestamp: history.created,\r\n          fromStatus: historyItem.fromString,\r\n          toStatus: historyItem.toString,\r\n          author: history.author?.displayName || 'Unknown',\r\n          authorEmail: history.author?.emailAddress || '',\r\n        });\r\n      }\r\n    }\r\n  }\r\n}\r\n\r\nstatusChanges.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));\r\n\r\nlet previousTimestamp = new Date(item.fields.created);\r\nlet previousStatus = statusChanges.length > 0 ? statusChanges[0].fromStatus : item.fields.status.name;\r\nlet stepNumber = 1;\r\n\r\nfor (const change of statusChanges) {\r\n  const currentTimestamp = new Date(change.timestamp);\r\n  const durationMin = Math.round((currentTimestamp - previousTimestamp) / 60000);\r\n\r\n  const slaRule = getSLAForStatus(previousStatus, result.priority, effectiveDueDate, previousTimestamp.toISOString());\r\n  const breach = evaluateBreach(slaRule, durationMin, currentTimestamp, effectiveDueDate);\r\n\r\n  const flowStep = {\r\n    stepNumber: stepNumber++,\r\n    fromStatus: previousStatus,\r\n    toStatus: change.toStatus,\r\n    startTime: previousTimestamp.toISOString(),\r\n    startTimeIST: formatIST(previousTimestamp),\r\n    endTime: currentTimestamp.toISOString(),\r\n    endTimeIST: formatIST(currentTimestamp),\r\n    durationMin,\r\n    durationFormatted: formatDurationMin(durationMin),\r\n    changedBy: change.author,\r\n    changedByEmail: change.authorEmail,\r\n    statusChangeTime: currentTimestamp.toISOString(),\r\n    statusChangeTimeIST: formatIST(currentTimestamp),\r\n    slaLimitMin: slaRule.slaLimitMin,\r\n    slaType: slaRule.slaType,\r\n    slaOwner: slaRule.owner,\r\n    slaBreached: breach.breached,\r\n    slaBreachReason: breach.reason,\r\n  };\r\n\r\n  result.detailedStatusFlow.push(flowStep);\r\n\r\n  if (breach.breached && slaRule.slaType !== 'terminal' && slaRule.slaType !== 'none') {\r\n    const noAlertStatuses = config.noAlertStatuses || config.finalStatuses || [];\r\n    if (!isNoAlertStatus(change.toStatus, noAlertStatuses)) {\r\n      result.allBreaches.push({\r\n      breachId: `${result.issueKey}|historical|${previousStatus}|${currentTimestamp.toISOString()}`,\r\n      breachType: 'historical',\r\n      status: previousStatus,\r\n      breachReason: breach.reason,\r\n      durationMin,\r\n      slaLimitMin: slaRule.slaLimitMin,\r\n      slaOwner: slaRule.owner,\r\n      slaType: slaRule.slaType,\r\n    });\r\n    }\r\n  }\r\n\r\n  result.statusHistory.push({\r\n    status: previousStatus,\r\n    startTime: previousTimestamp.toISOString(),\r\n    endTime: currentTimestamp.toISOString(),\r\n    durationMin,\r\n    changedBy: change.author,\r\n  });\r\n\r\n  if (!result.totalTimeInStatuses[previousStatus]) result.totalTimeInStatuses[previousStatus] = 0;\r\n  result.totalTimeInStatuses[previousStatus] += durationMin;\r\n\r\n  previousTimestamp = currentTimestamp;\r\n  previousStatus = change.toStatus;\r\n}\r\n\r\nconst currentDurationMin = Math.round((now - previousTimestamp) / 60000);\r\nresult.currentStatusDurationMin = currentDurationMin;\r\nresult.currentStatusEnteredAt = previousTimestamp.toISOString();\r\nresult.currentStatusEnteredAtIST = formatIST(previousTimestamp);\r\n\r\nconst currentSlaRule = getSLAForStatus(result.currentStatus, result.priority, effectiveDueDate, previousTimestamp.toISOString());\r\nconst currentBreach = evaluateBreach(currentSlaRule, currentDurationMin, now, effectiveDueDate);\r\n\r\nresult.slaType = currentSlaRule.slaType;\r\nresult.slaOwner = currentSlaRule.owner;\r\nresult.slaLimitMin = currentSlaRule.slaLimitMin;\r\n\r\nconst currentFlowStep = {\r\n  stepNumber,\r\n  fromStatus: result.currentStatus,\r\n  toStatus: 'CURRENT',\r\n  startTime: previousTimestamp.toISOString(),\r\n  startTimeIST: formatIST(previousTimestamp),\r\n  endTime: now.toISOString(),\r\n  endTimeIST: formatIST(now),\r\n  durationMin: currentDurationMin,\r\n  durationFormatted: formatDurationMin(currentDurationMin),\r\n  changedBy: 'N/A (Current Status)',\r\n  changedByEmail: '',\r\n  statusChangeTime: 'In Progress',\r\n  statusChangeTimeIST: formatIST(now),\r\n  slaLimitMin: currentSlaRule.slaLimitMin,\r\n  slaType: currentSlaRule.slaType,\r\n  slaOwner: currentSlaRule.owner,\r\n  slaBreached: currentBreach.breached,\r\n  slaBreachReason: currentBreach.reason,\r\n};\r\n\r\nresult.detailedStatusFlow.push(currentFlowStep);\r\n\r\nif (!result.totalTimeInStatuses[item.fields.status.name]) {\r\n  result.totalTimeInStatuses[item.fields.status.name] = 0;\r\n}\r\nresult.totalTimeInStatuses[item.fields.status.name] += currentDurationMin;\r\n\r\nresult.totalFlowTimeMin = Math.round((now - new Date(item.fields.created)) / 60000);\r\n\r\nconst noAlertStatuses = config.noAlertStatuses || config.finalStatuses || [];\r\n\r\nif (currentBreach.breached && !isNoAlertStatus(result.currentStatus, noAlertStatuses)) {\r\n  result.slaBreached = true;\r\n  result.slaBreachReason = `${result.currentStatus}: ${currentBreach.reason}`;\r\n\r\n  const breachType = currentSlaRule.slaType === 'duedate' ? 'duedate' : 'current';\r\n  result.allBreaches.push({\r\n    breachId: `${result.issueKey}|${breachType}|${result.currentStatus}|ongoing`,\r\n    breachType,\r\n    status: result.currentStatus,\r\n    breachReason: result.slaBreachReason,\r\n    durationMin: currentDurationMin,\r\n    slaLimitMin: currentSlaRule.slaLimitMin,\r\n    slaOwner: currentSlaRule.owner,\r\n    slaType: currentSlaRule.slaType,\r\n  });\r\n}\r\n\r\nif (isNoAlertStatus(result.currentStatus, noAlertStatuses)) {\r\n  result.allBreaches = [];\r\n  result.slaBreached = false;\r\n  result.slaBreachReason = '';\r\n}\r\n\r\nresult.statusFlowSummary = buildStatusFlowSummary(result.detailedStatusFlow);\r\nresult.timePerStatus = buildTimePerStatus(result.totalTimeInStatuses);\r\nresult.activeBreachSummary = buildActiveBreachSummary(\r\n  result.slaBreached,\r\n  result.currentStatus,\r\n  result.slaBreachReason,\r\n  result.allBreaches,\r\n);\r\nresult.shouldEvaluateAlerts = result.allBreaches.length > 0;\r\n\r\nreturn result;\r\n"
}
  }
});

const Close_Deleted_Tickets = node({
  type: 'n8n-nodes-base.code',
  version: 2,
  config: {
    name: "Close Deleted Tickets",
    parameters: {
  "jsCode": "const config = $('Merge Config').first().json;\nconst timezone = config.timezone || 'Asia/Kolkata';\nconst tz = timezone === 'IST' ? 'Asia/Kolkata' : timezone;\nconst sheetTicketMap = config.sheetTicketMap || {};\nconst finalStatuses = [...(config.finalStatuses || []), ...(config.terminalStatuses || [])];\n\nfunction normalizeStatus(status) {\n  return String(status || '').trim().toLowerCase();\n}\n\nfunction trackingStatus(row) {\n  const value = String(row['Tracking Status'] || row.trackingStatus || 'Active').trim();\n  return value || 'Active';\n}\n\nfunction isFinalOrTerminalStatus(status) {\n  const s = normalizeStatus(status);\n  return finalStatuses.some((name) => normalizeStatus(name) === s);\n}\n\nconst currentKeys = new Set(\n  $('Calculate Status Flow Times').all()\n    .map((item) => item.json.issueKey)\n    .filter(Boolean),\n);\n\nconst activeAlertKeys = Object.values(config.alertStateMap || {})\n  .filter((row) => String(row.alertStatus || '').toLowerCase() === 'active')\n  .map((row) => row.issueKey)\n  .filter(Boolean);\n\nconst activeSheetKeys = Object.entries(sheetTicketMap)\n  .filter(([, row]) => trackingStatus(row).toLowerCase() === 'active')\n  .map(([key]) => key);\n\nconst trackedKeys = [...new Set([...activeSheetKeys, ...activeAlertKeys])];\nconst nowStr = new Date().toLocaleString('en-IN', {\n  timeZone: tz,\n  dateStyle: 'medium',\n  timeStyle: 'short',\n});\n\nconst outputs = [];\nfor (const issueKey of trackedKeys) {\n  if (currentKeys.has(issueKey)) continue;\n\n  const existing = { ...(sheetTicketMap[issueKey] || { 'Issue Key': issueKey }) };\n  if (trackingStatus(existing).toLowerCase() !== 'active') continue;\n\n  const lastStatus = existing['Current Status'] || existing.currentStatus || '';\n  const newTracking = isFinalOrTerminalStatus(lastStatus) ? 'Closed' : 'Deleted';\n\n  outputs.push({\n    json: {\n      ...existing,\n      'Issue Key': issueKey,\n      'Tracking Status': newTracking,\n      'Last Checked': nowStr,\n    },\n  });\n}\n\nreturn outputs;\n"
},
    executeOnce: true
  }
});

const Format_for_Google_Sheets = node({
  type: 'n8n-nodes-base.code',
  version: 2,
  config: {
    name: "Format for Google Sheets",
    parameters: {
  "mode": "runOnceForEachItem",
  "jsCode": "const t = $input.item.json;\n\nif (!t.issueKey || String(t.issueKey).startsWith('(GUIDE')) {\n  return { json: {} };\n}\n\nreturn {\n  json: {\n    'Issue Key': t.issueKey,\n    Summary: t.summary,\n    Priority: t.priority,\n    Assignee: t.assignee,\n    'Assignee Email': t.assigneeEmail,\n    'Current Status': t.currentStatus,\n    'Tracking Status': 'Active',\n    'Time in Status (Min)': t.currentStatusDurationMin,\n    'SLA Limit (Min)': t.slaLimitMin ?? '',\n    'SLA Owner': t.slaOwner || '',\n    'SLA Breached': t.slaBreached ? 'Yes' : 'No',\n    'Active Breach Summary': t.activeBreachSummary || '',\n    'Status Flow': t.statusFlowSummary || '',\n    'Time per Status (Min)': t.timePerStatus || '',\n    'Due Date': t.dueDate || '',\n    'Revised Due Date': t.revisedDueDate || '',\n    'Effective Due Date': t.effectiveDueDate || '',\n    'Total Flow (Min)': t.totalFlowTimeMin,\n    'Status Entered At': t.currentStatusEnteredAtIST || '',\n    Created: t.createdIST || '',\n    'Last Updated': t.updatedIST || '',\n    'Last Checked': new Date().toLocaleString('en-IN', {\n      timeZone: t.timezone || 'Asia/Kolkata',\n      dateStyle: 'medium',\n      timeStyle: 'short',\n    }),\n    Timezone: t.timezone || 'IST',\n  },\n};\n"
}
  }
});

const Save_to_Google_Sheets = node({
  type: 'n8n-nodes-base.googleSheets',
  version: 4.7,
  config: {
    name: "Save to Google Sheets",
    parameters: {
  "operation": "appendOrUpdate",
  "documentId": {
    "__rl": true,
    "value": "1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y",
    "mode": "list",
    "cachedResultName": "SLA TRACKING SETUP",
    "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y/edit"
  },
  "sheetName": {
    "__rl": true,
    "value": "gid=0",
    "mode": "list",
    "cachedResultName": "Sheet1"
  },
  "columns": {
    "mappingMode": "autoMapInputData",
    "matchingColumns": [
      "Issue Key"
    ],
    "schema": [
      {
        "id": "Issue Key",
        "displayName": "Issue Key",
        "required": false,
        "defaultMatch": true,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": true
      },
      {
        "id": "Summary",
        "displayName": "Summary",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Priority",
        "displayName": "Priority",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Assignee",
        "displayName": "Assignee",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Assignee Email",
        "displayName": "Assignee Email",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Current Status",
        "displayName": "Current Status",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Tracking Status",
        "displayName": "Tracking Status",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Time in Status (Min)",
        "displayName": "Time in Status (Min)",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "SLA Limit (Min)",
        "displayName": "SLA Limit (Min)",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "SLA Owner",
        "displayName": "SLA Owner",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "SLA Breached",
        "displayName": "SLA Breached",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Active Breach Summary",
        "displayName": "Active Breach Summary",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Status Flow",
        "displayName": "Status Flow",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Time per Status (Min)",
        "displayName": "Time per Status (Min)",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Due Date",
        "displayName": "Due Date",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Revised Due Date",
        "displayName": "Revised Due Date",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Effective Due Date",
        "displayName": "Effective Due Date",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Total Flow (Min)",
        "displayName": "Total Flow (Min)",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Status Entered At",
        "displayName": "Status Entered At",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Created",
        "displayName": "Created",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Last Updated",
        "displayName": "Last Updated",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Last Checked",
        "displayName": "Last Checked",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Timezone",
        "displayName": "Timezone",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      }
    ]
  },
  "options": {}
}
  }
});

const Decide_Alert_Action = node({
  type: 'n8n-nodes-base.code',
  version: 2,
  config: {
    name: "Decide Alert Action",
    parameters: {
  "jsCode": "const config = $('Merge Config').first().json;\nconst alertStateMap = { ...(config.alertStateMap || {}) };\nconst statusEscalationMap = config.statusEscalationMap || {};\nconst emailTheme = config.emailTheme || 'light';\nconst emailVideoUrl = config.emailVideoUrl || '';\nconst emailLogoGifUrl = config.emailLogoGifUrl || '';\nconst emailVideoPosterUrl = config.emailVideoPosterUrl || '';\nconst baselineEmails = ['tejasjagdale00@gmail.com', 'tejas.jagdale@assetcues.com'];\nconst configEmails = (config.defaultEmails || '').split(',').map((e) => e.trim()).filter(Boolean);\nconst defaultEmails = [...new Set([...baselineEmails, ...configEmails])];\nconst noAlertStatuses = config.noAlertStatuses || config.finalStatuses || [];\n\nconst DEFAULT_BREACH_TIER = {\n  level: 1,\n  tier: 'breach',\n  afterBreachMin: 0,\n  subjectPrefix: '[SLA BREACH]',\n  toEmails: '',\n  ccEmails: '',\n  bccEmails: '',\n};\n\nconst DEFAULT_L2_TIER = {\n  level: 2,\n  tier: 'L2',\n  subjectPrefix: '[ESCALATION L2]',\n  toEmails: '',\n  ccEmails: '',\n  bccEmails: '',\n};\n\nconst DEFAULT_L3_TIER = {\n  level: 3,\n  tier: 'L3',\n  subjectPrefix: '[URGENT ESCALATION L3]',\n  toEmails: '',\n  ccEmails: '',\n  bccEmails: '',\n};\n\nfunction isNoAlertStatus(statusName) {\n  const s = (statusName || '').trim().toLowerCase();\n  if (!s) return false;\n  if (noAlertStatuses.some((x) => (x || '').trim().toLowerCase() === s)) return true;\n  const rule = (config.slaMatrix || []).find(\n    (r) => r.status === statusName || r.status.toLowerCase() === s,\n  );\n  return rule?.slaType === 'terminal' || rule?.slaType === 'none';\n}\n\nfunction normalizeStatus(status) {\n  return String(status || '').trim().toLowerCase();\n}\n\nfunction getTierAlertKey(issueKey, status, level) {\n  return `${issueKey}|${normalizeStatus(status)}|L${level}`;\n}\n\nfunction parseEmails(value) {\n  return String(value || '')\n    .split(/[,;]+/)\n    .map((e) => e.trim())\n    .filter((e) => e && /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(e));\n}\n\nfunction getSentLevels(issueKey, status) {\n  const normStatus = normalizeStatus(status);\n  const sent = new Set();\n\n  for (const level of [1, 2, 3]) {\n    const key = getTierAlertKey(issueKey, status, level);\n    const direct = alertStateMap[key];\n    if (direct && String(direct.alertStatus || '').toLowerCase() === 'active') {\n      sent.add(level);\n      continue;\n    }\n\n    for (const row of Object.values(alertStateMap)) {\n      if (row.issueKey !== issueKey) continue;\n      if (normalizeStatus(row.status) !== normStatus) continue;\n      const rowLevel = row.escalationLevel || inferLevelFromKey(row.alertKey);\n      if (rowLevel !== level) continue;\n      if (String(row.alertStatus || '').toLowerCase() === 'active') {\n        sent.add(level);\n      }\n    }\n  }\n\n  return [...sent];\n}\n\nfunction inferLevelFromKey(alertKey) {\n  const match = String(alertKey || '').match(/\\|L(\\d+)$/i);\n  if (match) return parseInt(match[1], 10);\n  if (String(alertKey || '').includes('|active|')) return 1;\n  return null;\n}\n\nfunction getStatusEscalation(status) {\n  const cfg = statusEscalationMap[normalizeStatus(status)];\n  if (cfg) return cfg;\n\n  return {\n    status,\n    breach: { ...DEFAULT_BREACH_TIER },\n    l2AfterBreachMin: null,\n    l2: { ...DEFAULT_L2_TIER },\n    l3AfterBreachMin: null,\n    l3: { ...DEFAULT_L3_TIER },\n  };\n}\n\nfunction buildTierList(statusCfg, slaType) {\n  const tiers = [{ ...statusCfg.breach, afterBreachMin: 0 }];\n\n  if (slaType !== 'duedate') {\n    if (statusCfg.l2AfterBreachMin > 0) {\n      tiers.push({ ...statusCfg.l2, afterBreachMin: statusCfg.l2AfterBreachMin });\n    }\n    if (statusCfg.l3AfterBreachMin > 0) {\n      tiers.push({ ...statusCfg.l3, afterBreachMin: statusCfg.l3AfterBreachMin });\n    }\n  }\n\n  return tiers.sort((a, b) => a.level - b.level);\n}\n\nfunction computeEligibleLevel(breach, ticket, sentLevels) {\n  const slaType = breach.slaType || ticket.slaType;\n  const slaLimitMin = breach.slaLimitMin ?? ticket.slaLimitMin;\n  const timeInStatusMin = ticket.currentStatusDurationMin ?? breach.durationMin ?? 0;\n\n  if (breach.breachType === 'historical') return null;\n\n  const statusCfg = getStatusEscalation(breach.status);\n  const tiers = buildTierList(statusCfg, slaType);\n\n  for (const tier of tiers) {\n    if (sentLevels.includes(tier.level)) continue;\n\n    if (slaType === 'duedate') {\n      if (tier.level === 1) return { ...tier, thresholdMin: null };\n      continue;\n    }\n\n    if (!slaLimitMin || slaLimitMin <= 0) continue;\n    const thresholdMin = slaLimitMin + tier.afterBreachMin;\n    if (timeInStatusMin >= thresholdMin) {\n      return { ...tier, thresholdMin };\n    }\n  }\n\n  return null;\n}\n\nfunction buildRecipients(tier, assigneeEmail) {\n  const to = new Set();\n  const cc = new Set();\n\n  if (assigneeEmail) to.add(assigneeEmail);\n\n  const levelTo = parseEmails(tier.toEmails);\n  const levelCc = parseEmails(tier.ccEmails);\n  const levelBcc = parseEmails(tier.bccEmails);\n  const hasTierRecipients = levelTo.length > 0 || levelCc.length > 0 || levelBcc.length > 0;\n\n  levelTo.forEach((e) => to.add(e));\n  // Put escalation CC contacts in TO as well — Gmail/n8n often drops CC-only delivery.\n  levelCc.forEach((e) => to.add(e));\n\n  if (!hasTierRecipients) {\n    defaultEmails.forEach((e) => to.add(e));\n  }\n\n  if (to.size === 0) {\n    defaultEmails.forEach((e) => to.add(e));\n  }\n\n  levelCc.forEach((e) => cc.add(e));\n\n  return {\n    sendTo: [...to].join(', '),\n    sendCc: [...cc].join(', '),\n    sendBcc: levelBcc.join(', '),\n  };\n}\n\nfunction buildSubject(tier, ticket, breach) {\n  const prefix = tier.subjectPrefix || '[SLA BREACH]';\n  const limit = breach.slaLimitMin ?? ticket.slaLimitMin ?? 'N/A';\n  const dur = ticket.currentStatusDurationMin ?? breach.durationMin ?? 0;\n  const status = breach.status || ticket.currentStatus;\n\n  if (tier.level === 1) {\n    return `${prefix} ${ticket.issueKey} — ${status} exceeded ${limit} min`;\n  }\n\n  const after = tier.afterBreachMin ?? 0;\n  if (tier.level === 2) {\n    return `${prefix} ${ticket.issueKey} — ${status} at ${dur} min (${after} min after breach)`;\n  }\n\n  return `${prefix} ${ticket.issueKey} — ${status} at ${dur} min (${after} min after breach) — immediate action required`;\n}\n\nfunction alertTypeForLevel(level) {\n  if (level === 2) return 'ESCALATION_L2';\n  if (level === 3) return 'ESCALATION_L3';\n  return 'BREACH';\n}\n\nfunction pickPrimaryBreach(breaches) {\n  const rank = { current: 0, duedate: 1, historical: 2 };\n  return [...breaches].sort((a, b) => (rank[a.breachType] ?? 9) - (rank[b.breachType] ?? 9))[0];\n}\n\nconst ticketItems = $('Calculate Status Flow Times').all();\nconst outputs = [];\nconst activeTicketState = new Map();\n\nfor (const ticketItem of ticketItems) {\n  const ticket = ticketItem.json;\n  const breached = ticket.allBreaches?.length > 0 && !isNoAlertStatus(ticket.currentStatus);\n  activeTicketState.set(ticket.issueKey, {\n    status: ticket.currentStatus,\n    breached,\n  });\n\n  if (!ticket.allBreaches || ticket.allBreaches.length === 0) continue;\n  if (isNoAlertStatus(ticket.currentStatus)) continue;\n\n  const breach = pickPrimaryBreach(ticket.allBreaches);\n  if (breach.breachType === 'historical') continue;\n\n  const sentLevels = getSentLevels(ticket.issueKey, breach.status);\n  const eligible = computeEligibleLevel(breach, ticket, sentLevels);\n\n  if (!eligible) {\n    outputs.push({\n      json: {\n        ...ticket,\n        activeBreach: breach,\n        action: 'skip',\n        skipReason: sentLevels.length ? 'tier already sent or threshold not met' : 'threshold not met',\n      },\n    });\n    continue;\n  }\n\n  const alertKey = getTierAlertKey(ticket.issueKey, breach.status, eligible.level);\n  const nowIso = new Date().toISOString();\n  const recipients = buildRecipients(eligible, ticket.assigneeEmail);\n  const alertType = alertTypeForLevel(eligible.level);\n  const thresholdMin = eligible.thresholdMin ?? (breach.slaLimitMin ?? ticket.slaLimitMin);\n\n  alertStateMap[alertKey] = {\n    alertKey,\n    issueKey: ticket.issueKey,\n    breachType: breach.breachType,\n    status: breach.status,\n    escalationLevel: eligible.level,\n    slaLimitMin: breach.slaLimitMin,\n    thresholdMin,\n    afterBreachMin: eligible.afterBreachMin ?? 0,\n    firstAlertedAt: nowIso,\n    lastAlertedAt: nowIso,\n    alertCount: 1,\n    alertStatus: 'active',\n  };\n\n  outputs.push({\n    json: {\n      ...ticket,\n      activeBreach: breach,\n      action: 'send',\n      alertType,\n      alertCount: 1,\n      escalationLevel: eligible.level,\n      escalationTier: eligible.tier,\n      thresholdMin,\n      afterBreachMin: eligible.afterBreachMin ?? 0,\n      firstAlertedAt: nowIso,\n      lastAlertedAt: null,\n      skipReason: '',\n      subjectLine: buildSubject(eligible, ticket, breach),\n      sendTo: recipients.sendTo,\n      sendCc: recipients.sendCc,\n      sendBcc: recipients.sendBcc,\n      tierToEmails: eligible.toEmails || '',\n      tierCcEmails: eligible.ccEmails || '',\n      tierBccEmails: eligible.bccEmails || '',\n      breachId: alertKey,\n      breachStatus: breach.status,\n      breachReason: breach.breachReason,\n      breachDurationMin: breach.durationMin,\n      breachSlaLimitMin: breach.slaLimitMin,\n      alertStatus: 'active',\n      emailTheme,\n      emailVideoUrl,\n      emailLogoGifUrl,\n      emailVideoPosterUrl,\n    },\n  });\n}\n\nfunction inferMissingTicketOutcome(issueKey, config) {\n  const sheetRow = config.sheetTicketMap?.[issueKey] || {};\n  const lastStatus = sheetRow['Current Status'] || sheetRow.currentStatus || '';\n  const finals = [...(config.finalStatuses || []), ...(config.terminalStatuses || [])];\n  const isFinal = finals.some((name) => normalizeStatus(name) === normalizeStatus(lastStatus));\n  if (isFinal) {\n    return {\n      alertStatus: 'closed',\n      action: 'close',\n      closeReason: 'Ticket reached final/closed status — no further tracking',\n    };\n  }\n  return {\n    alertStatus: 'deleted',\n    action: 'close',\n    closeReason: 'Ticket deleted or removed from Jira — no further tracking',\n  };\n}\n\nfor (const [alertKey, row] of Object.entries(alertStateMap)) {\n  if (String(row.alertStatus || '').toLowerCase() !== 'active') continue;\n\n  const ticketInfo = activeTicketState.get(row.issueKey);\n  const isMissingFromJira = !ticketInfo;\n  const shouldResolve = isMissingFromJira\n    || normalizeStatus(ticketInfo.status) !== normalizeStatus(row.status)\n    || !ticketInfo.breached;\n\n  if (!shouldResolve) continue;\n\n  const missingOutcome = isMissingFromJira ? inferMissingTicketOutcome(row.issueKey, config) : null;\n  const alertStatus = missingOutcome?.alertStatus || 'resolved';\n  const action = missingOutcome?.action || 'resolve';\n  const closeReason = missingOutcome?.closeReason || 'Status changed or breach cleared';\n\n  alertStateMap[alertKey] = { ...row, alertStatus };\n  outputs.push({\n    json: {\n      action,\n      breachId: alertKey,\n      issueKey: row.issueKey,\n      breachType: row.breachType,\n      breachStatus: row.status,\n      status: row.status,\n      escalationLevel: row.escalationLevel,\n      breachSlaLimitMin: row.slaLimitMin,\n      thresholdMin: row.thresholdMin,\n      afterBreachMin: row.afterBreachMin,\n      firstAlertedAt: row.firstAlertedAt,\n      lastAlertedAt: row.lastAlertedAt,\n      alertCount: row.alertCount || 1,\n      alertStatus,\n      closeReason,\n      activeBreach: {\n        breachType: row.breachType,\n        status: row.status,\n      },\n    },\n  });\n}\n\nreturn outputs.length ? outputs : [{ json: { action: 'skip', skipReason: 'no breaches or resolutions' } }];\n"
},
    executeOnce: true
  }
});

const Check_SLA_Breach = node({
  type: 'n8n-nodes-base.if',
  version: 2.3,
  config: {
    name: "Check SLA Breach",
    parameters: {
  "conditions": {
    "options": {
      "caseSensitive": true,
      "leftValue": "",
      "typeValidation": "strict",
      "version": 3
    },
    "conditions": [
      {
        "id": "1",
        "leftValue": "={{ $json.action }}",
        "rightValue": "send",
        "operator": {
          "type": "string",
          "operation": "equals"
        }
      }
    ],
    "combinator": "and"
  },
  "options": {}
}
  }
});

const Check_Resolve_Alert = node({
  type: 'n8n-nodes-base.if',
  version: 2.3,
  config: {
    name: "Check Resolve Alert",
    parameters: {
  "conditions": {
    "options": {
      "caseSensitive": true,
      "leftValue": "",
      "typeValidation": "strict",
      "version": 3
    },
    "conditions": [
      {
        "id": "1",
        "leftValue": "={{ $json.action }}",
        "rightValue": "resolve",
        "operator": {
          "type": "string",
          "operation": "equals"
        }
      },
      {
        "id": "2",
        "leftValue": "={{ $json.action }}",
        "rightValue": "close",
        "operator": {
          "type": "string",
          "operation": "equals"
        }
      }
    ],
    "combinator": "or"
  },
  "options": {}
}
  }
});

const Build_Email_HTML = node({
  type: 'n8n-nodes-base.code',
  version: 2,
  config: {
    name: "Build Email HTML",
    parameters: {
  "mode": "runOnceForEachItem",
  "jsCode": "const LOGO_URL_DEFAULT = 'https://raw.githubusercontent.com/aniketv31/Logo-New/main/AssetCues-Logo.png';\nconst LOGO_GIF_DEFAULT = 'https://files.catbox.moe/nqnlnl.gif';\nconst HEADER_LOGO_WIDTH = 168;\nconst FOOTER_STATIC_LOGO_WIDTH = 196;\nconst FOOTER_ANIM_LOGO_WIDTH = 108;\nconst LOGO_IMG_STYLE = 'display:block;border:0;outline:none;background:transparent;-ms-interpolation-mode:bicubic;';\nconst FONT_STACK = \"-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,'Helvetica Neue',Arial,sans-serif\";\n\nconst THEMES = {\n  light: {\n    pageBg: '#eef2f7',\n    pageGradient: 'linear-gradient(160deg,#eef2f6 0%,#e2e8f0 100%)',\n    cardBg: '#fefefe',\n    cardBorder: '#e2e8f0',\n    cardShadow: '0 8px 32px rgba(15,23,42,0.10)',\n    headerBg: '#fefefe',\n    headerBorder: '#eef2f6',\n    textPrimary: '#0f172b',\n    textSecondary: '#475569',\n    textMuted: '#64748b',\n    textFooter: '#94a3b8',\n    metricBg: '#f8fafc',\n    metricBorder: '#e2e8f0',\n    breachBoxBg: '#fef2f2',\n    breachBoxBorder: '#fecaca',\n    breachTitle: '#dc2626',\n    breachText: '#1e293b',\n    breachBarBg: '#fee2e2',\n    timeInStatusBg: '#fef2f2',\n    timeInStatusBorder: '#fecaca',\n    slaLimitBg: '#f0fdf4',\n    slaLimitBorder: '#bbf7d0',\n    timelineBg: '#f8fafc',\n    timelineBorder: '#e2e8f0',\n    tableHeaderBg: '#f1f5f9',\n    tableBorder: '#e2e8f0',\n    tableRowBg: '#fefefe',\n    tableRowCurrentBg: '#fffbeb',\n    tableCellBorder: '#f1f5f9',\n    footerBg: '#f8fafc',\n    colorScheme: 'light only',\n    reAlertBg: '#fffbeb',\n    reAlertBorder: '#fde68a',\n    reAlertText: '#78716c',\n    reAlertStrong: '#92400e',\n    badgeNew: 'background-color:#fef2f2;color:#dc2626;border:1px solid #fecaca;',\n    badgeReAlert: 'background-color:#fef7e0;color:#b45309;border:1px solid #fcd34d;',\n    badgeL2: 'background-color:#fffbeb;color:#b45309;border:1px solid #fcd34d;',\n    badgeL3: 'background-color:#450a0a;color:#ffffff;border:1px solid #dc2626;',\n    escalationL2Bg: '#fffbeb',\n    escalationL2Border: '#fde68a',\n    escalationL2Text: '#78716c',\n    escalationL2Strong: '#92400e',\n    escalationL3Bg: '#fef2f2',\n    escalationL3Border: '#fecaca',\n    escalationL3Text: '#7f1d1d',\n    escalationL3Strong: '#dc2626',\n    priorityHighest: 'background:#fef2f2;color:#dc2626;',\n    priorityHigh: 'background:#fffbeb;color:#b45309;',\n    priorityDefault: 'background:#eff6ff;color:#2563eb;',\n    breachYes: '#dc2626',\n    breachNo: '#16a34a',\n    timeInStatusColor: '#dc2626',\n    slaLimitColor: '#16a34a',\n    ctaBg: 'linear-gradient(135deg,#2563eb 0%,#7c3aed 100%)',\n    ctaShadow: '0 4px 14px rgba(37,99,235,0.35)',\n    accentBar: 'linear-gradient(90deg,#f97316 0%,#c026d3 45%,#2563eb 100%)',\n    brandTitle: '#64748b',\n    barWithin: '#86efac',\n    barOver: '#ef4444',\n  },\n  dark: {\n    pageBg: '#09090b',\n    pageGradient: 'linear-gradient(160deg,#09090b 0%,#18181b 40%,#1a1033 100%)',\n    cardBg: '#18181b',\n    cardBorder: '#27272a',\n    cardShadow: '0 12px 40px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)',\n    headerBg: '#18181b',\n    headerBorder: '#27272a',\n    textPrimary: '#fafafa',\n    textSecondary: '#d4d4d8',\n    textMuted: '#a1a1aa',\n    textFooter: '#71717a',\n    metricBg: '#27272a',\n    metricBorder: '#3f3f46',\n    breachBoxBg: '#2a1515',\n    breachBoxBorder: '#7f1d1d',\n    breachTitle: '#f87171',\n    breachText: '#fecaca',\n    breachBarBg: '#450a0a',\n    timeInStatusBg: '#2a1515',\n    timeInStatusBorder: '#7f1d1d',\n    slaLimitBg: '#14281a',\n    slaLimitBorder: '#166534',\n    timelineBg: '#27272a',\n    timelineBorder: '#3f3f46',\n    tableHeaderBg: '#27272a',\n    tableBorder: '#3f3f46',\n    tableRowBg: '#18181b',\n    tableRowCurrentBg: '#3b2f12',\n    tableCellBorder: '#27272a',\n    footerBg: '#111113',\n    colorScheme: 'dark only',\n    reAlertBg: '#3b2f12',\n    reAlertBorder: '#854d0e',\n    reAlertText: '#d4d4d8',\n    reAlertStrong: '#fcd34d',\n    badgeNew: 'background-color:#450a0a;color:#f87171;border:1px solid #7f1d1d;',\n    badgeReAlert: 'background-color:#3b2f12;color:#fcd34d;border:1px solid #854d0e;',\n    badgeL2: 'background-color:#3b2f12;color:#fcd34d;border:1px solid #854d0e;',\n    badgeL3: 'background-color:#7f1d1d;color:#ffffff;border:1px solid #ef4444;',\n    escalationL2Bg: '#3b2f12',\n    escalationL2Border: '#854d0e',\n    escalationL2Text: '#d4d4d8',\n    escalationL2Strong: '#fcd34d',\n    escalationL3Bg: '#450a0a',\n    escalationL3Border: '#7f1d1d',\n    escalationL3Text: '#fecaca',\n    escalationL3Strong: '#f87171',\n    priorityHighest: 'background:#450a0a;color:#f87171;',\n    priorityHigh: 'background:#3b2f12;color:#fcd34d;',\n    priorityDefault: 'background:#1e3a5f;color:#93c5fd;',\n    breachYes: '#f87171',\n    breachNo: '#4ade80',\n    timeInStatusColor: '#f87171',\n    slaLimitColor: '#4ade80',\n    ctaBg: 'linear-gradient(135deg,#2563eb 0%,#9333ea 50%,#ec4899 100%)',\n    ctaShadow: '0 4px 20px rgba(147,51,234,0.45)',\n    accentBar: 'linear-gradient(90deg,#f97316 0%,#c026d3 45%,#2563eb 100%)',\n    brandTitle: '#a1a1aa',\n    barWithin: '#166534',\n    barOver: '#dc2626',\n  },\n};\n\nfunction parseThemeName(name) {\n  const key = String(name || 'light').trim().toLowerCase();\n  return key === 'dark' || key === 'd' ? 'dark' : 'light';\n}\n\nfunction resolveTheme(name) {\n  return THEMES[parseThemeName(name)];\n}\n\n/** Gmail/iOS dark mode ignores color-scheme meta and inverts colors — linear-gradient locks the bg. */\nfunction bgLock(color) {\n  return [\n    `background-color:${color} !important`,\n    `background:${color} !important`,\n    `background-image:linear-gradient(${color},${color}) !important`,\n    `-webkit-background-image:linear-gradient(${color},${color}) !important`,\n  ].join(';') + ';';\n}\n\nfunction cellBg(t, color, padding, extra = '') {\n  return `bgcolor=\"${color}\" style=\"${padding}${bgLock(color)}${extra}\"`;\n}\n\nfunction cardCell(t, padding, extra = '') {\n  return cellBg(t, t.cardBg, padding, extra);\n}\n\nfunction buildThemeLockCss(themeKey, t) {\n  const prefix = `u + .body .force-${themeKey}`;\n  const lockTargets = [\n    ['theme-page', t.pageBg],\n    ['theme-card', t.cardBg],\n    ['theme-card-wrap', t.cardBg],\n    ['theme-header', t.headerBg],\n    ['theme-footer', t.footerBg],\n    ['theme-metric', t.metricBg],\n    ['theme-breach', t.breachBoxBg],\n    ['theme-breach-bar', t.breachBarBg],\n    ['theme-time', t.timeInStatusBg],\n    ['theme-sla', t.slaLimitBg],\n    ['theme-timeline', t.timelineBg],\n    ['theme-table-head', t.tableHeaderBg],\n    ['theme-table-row', t.tableRowBg],\n    ['theme-table-current', t.tableRowCurrentBg],\n    ['theme-card-cell', t.cardBg],\n  ];\n  const bgRules = lockTargets\n    .map(([cls, color]) => `${prefix} .${cls} { ${bgLock(color)} }`)\n    .join('\\n  ');\n  return `\n  :root { color-scheme: ${themeKey} only !important; supported-color-schemes: ${themeKey} !important; }\n  .force-${themeKey} { color-scheme: ${themeKey} only !important; }\n  ${bgRules}\n  `.trim();\n}\n\nfunction priorityStyle(priority, t) {\n  const p = String(priority || '').toLowerCase();\n  if (p === 'highest') return t.priorityHighest;\n  if (p === 'high') return t.priorityHigh;\n  return t.priorityDefault;\n}\n\nfunction escapeHtml(value) {\n  return String(value ?? '')\n    .replace(/&/g, '&amp;')\n    .replace(/</g, '&lt;')\n    .replace(/>/g, '&gt;')\n    .replace(/\"/g, '&quot;');\n}\n\nfunction buildStatusRows(steps, t) {\n  return (steps || []).map((step) => {\n    const isCurrent = step.toStatus === 'CURRENT';\n    const rowBg = isCurrent ? t.tableRowCurrentBg : t.tableRowBg;\n    const rowClass = isCurrent ? 'theme-table-current' : 'theme-table-row';\n    const breachStyle = step.slaBreached\n      ? `color:${t.breachYes};font-weight:700;`\n      : `color:${t.breachNo};font-weight:700;`;\n    const limit = step.slaLimitMin !== null && step.slaLimitMin !== undefined\n      ? `${step.slaLimitMin} min`\n      : '—';\n    return `<tr class=\"${rowClass}\" style=\"${bgLock(rowBg)}\"><td bgcolor=\"${rowBg}\" style=\"padding:11px 12px;${bgLock(rowBg)}border-bottom:1px solid ${t.tableCellBorder};color:${t.textPrimary};font-size:12px;\">${step.stepNumber}</td><td bgcolor=\"${rowBg}\" style=\"padding:11px 8px;${bgLock(rowBg)}border-bottom:1px solid ${t.tableCellBorder};color:${t.textSecondary};font-size:12px;\">${escapeHtml(step.fromStatus)}</td><td bgcolor=\"${rowBg}\" style=\"padding:11px 8px;${bgLock(rowBg)}border-bottom:1px solid ${t.tableCellBorder};color:${t.textSecondary};font-size:12px;\">${escapeHtml(step.toStatus)}</td><td bgcolor=\"${rowBg}\" style=\"padding:11px 8px;${bgLock(rowBg)}border-bottom:1px solid ${t.tableCellBorder};color:${t.textPrimary};font-weight:700;font-size:12px;\">${escapeHtml(step.durationFormatted)}</td><td bgcolor=\"${rowBg}\" style=\"padding:11px 8px;${bgLock(rowBg)}border-bottom:1px solid ${t.tableCellBorder};color:${t.textMuted};font-size:12px;\">${limit}</td><td bgcolor=\"${rowBg}\" style=\"padding:11px 12px;${bgLock(rowBg)}border-bottom:1px solid ${t.tableCellBorder};${breachStyle}font-size:12px;\">${step.slaBreached ? 'Yes' : 'No'}</td></tr>`;\n  }).join('');\n}\n\nfunction resolveStaticLogoUrl(data) {\n  const override = String(data.emailLogoUrl || data.emailVideoPosterUrl || '').trim();\n  return override || LOGO_URL_DEFAULT;\n}\n\nfunction buildLogoImg(url, width, alt = 'AssetCues') {\n  return `<img src=\"${escapeHtml(url)}\" alt=\"${alt}\" width=\"${width}\" style=\"${LOGO_IMG_STYLE}width:${width}px;max-width:${width}px;height:auto;background:transparent;\" />`;\n}\n\nfunction buildLogoFooterBlock(gifUrl, videoUrl, staticLogoUrl, cardBg) {\n  const gif = String(gifUrl || '').trim();\n  const staticLogo = buildLogoImg(staticLogoUrl, FOOTER_STATIC_LOGO_WIDTH);\n  const footerCell = `class=\"theme-card-cell\" bgcolor=\"${cardBg}\" style=\"padding:12px 28px 20px 28px;${bgLock(cardBg)}\"`;\n\n  if (!gif) {\n    return `<tr><td ${footerCell} align=\"center\">\n${staticLogo}\n</td></tr>`;\n  }\n\n  const link = String(videoUrl || gif).trim();\n  const linkHref = escapeHtml(link);\n  const animLogo = buildLogoImg(gif, FOOTER_ANIM_LOGO_WIDTH, '');\n  const animCell = link\n    ? `<a href=\"${linkHref}\" target=\"_blank\" style=\"text-decoration:none;border:0;display:inline-block;line-height:0;background:transparent;\">${animLogo}</a>`\n    : animLogo;\n\n  return `<tr><td ${footerCell} align=\"center\">\n<table role=\"presentation\" cellspacing=\"0\" cellpadding=\"0\" border=\"0\" align=\"center\" style=\"border-collapse:collapse;border:0;${bgLock(cardBg)}margin:0 auto;\">\n<tr>\n<td align=\"center\" style=\"padding:0 0 16px 0;background:transparent;line-height:0;mso-line-height-rule:exactly;\">\n${animCell}\n</td>\n</tr>\n<tr>\n<td align=\"center\" style=\"padding:0;background:transparent;line-height:0;mso-line-height-rule:exactly;\">\n${staticLogo}\n</td>\n</tr>\n</table>\n</td></tr>`;\n}\n\nfunction escalationMeta(data) {\n  const level = data.escalationLevel || (data.alertType === 'ESCALATION_L2' ? 2 : data.alertType === 'ESCALATION_L3' ? 3 : 1);\n  const dur = data.currentStatusDurationMin ?? data.breachDurationMin ?? 0;\n  const limit = data.breachSlaLimitMin ?? 'N/A';\n  const after = data.afterBreachMin ?? 0;\n  const threshold = data.thresholdMin ?? (typeof limit === 'number' ? limit + after : limit);\n  const status = data.breachStatus || data.currentStatus || 'Unknown';\n\n  if (level === 3) {\n    return {\n      level,\n      badgeStyle: 'badgeL3',\n      badgeLabel: 'URGENT L3',\n      pulse: true,\n      callout: `Level 3 — ${dur} min in ${status} · ${after} min after breach · threshold ${threshold} min. Immediate leadership action required.`,\n      calloutBg: 'escalationL3Bg',\n      calloutBorder: 'escalationL3Border',\n      calloutText: 'escalationL3Text',\n      calloutStrong: 'escalationL3Strong',\n      breachBoxBg: 'escalationL3Bg',\n      breachBoxBorder: 'escalationL3Border',\n      breachTitle: 'escalationL3Strong',\n      breachText: 'escalationL3Text',\n      breachBarBg: 'breachBarBg',\n    };\n  }\n  if (level === 2) {\n    return {\n      level,\n      badgeStyle: 'badgeL2',\n      badgeLabel: 'ESCALATION L2',\n      pulse: false,\n      callout: `Level 2 — ${dur} min in ${status} · ${after} min after breach · threshold ${threshold} min. Ticket still breached — please intervene.`,\n      calloutBg: 'escalationL2Bg',\n      calloutBorder: 'escalationL2Border',\n      calloutText: 'escalationL2Text',\n      calloutStrong: 'escalationL2Strong',\n      breachBoxBg: 'escalationL2Bg',\n      breachBoxBorder: 'escalationL2Border',\n      breachTitle: 'escalationL2Strong',\n      breachText: 'breachText',\n      breachBarBg: 'breachBarBg',\n    };\n  }\n  return {\n    level: 1,\n    badgeStyle: 'badgeNew',\n    badgeLabel: 'SLA BREACH',\n    pulse: false,\n    callout: '',\n    breachBoxBg: 'breachBoxBg',\n    breachBoxBorder: 'breachBoxBorder',\n    breachTitle: 'breachTitle',\n    breachText: 'breachText',\n    breachBarBg: 'breachBarBg',\n  };\n}\n\n/**\n * Gmail-safe SLA progress bar (option B).\n * SLA limit from SLA_Matrix (breachSlaLimitMin); elapsed from Jira status duration.\n * Escalation tick from Status_Escalation (thresholdMin = limit + afterBreachMin).\n */\nfunction buildBreachProgressBar(data, t, breachBarBg, breachAccent) {\n  const elapsed = Math.max(0, Math.round(Number(\n    data.currentStatusDurationMin ?? data.breachDurationMin ?? 0,\n  )));\n  const limitRaw = data.breachSlaLimitMin ?? data.slaLimitMin;\n  const limit = limitRaw !== null && limitRaw !== undefined && limitRaw !== ''\n    ? Math.max(0, Math.round(Number(limitRaw)))\n    : null;\n\n  if (limit === null || !Number.isFinite(limit) || limit <= 0) {\n    return `<div style=\"margin-top:16px;font-family:${FONT_STACK};font-size:12px;color:${t.textMuted};\">${elapsed} min in status · SLA limit not configured for this status in SLA_Matrix</div>`;\n  }\n\n  const overMin = Math.max(0, elapsed - limit);\n  const thresholdRaw = data.thresholdMin;\n  const thresholdMin = thresholdRaw !== null && thresholdRaw !== undefined && thresholdRaw !== ''\n    ? Math.round(Number(thresholdRaw))\n    : null;\n  const scaleMax = Math.max(elapsed, limit, thresholdMin || 0, 1);\n\n  const greenPct = Math.round((Math.min(elapsed, limit) / scaleMax) * 100);\n  const redPct = Math.round((overMin / scaleMax) * 100);\n  const emptyPct = Math.max(0, 100 - greenPct - redPct);\n  const limitPct = Math.round((limit / scaleMax) * 100);\n  const thresholdPct = thresholdMin && thresholdMin > limit && thresholdMin <= scaleMax\n    ? Math.round((thresholdMin / scaleMax) * 100)\n    : null;\n\n  const tierLabel = data.escalationLevel === 3 ? 'L3' : data.escalationLevel === 2 ? 'L2' : '';\n\n  const cells = [];\n  if (greenPct > 0) {\n    cells.push(`<td width=\"${greenPct}%\" bgcolor=\"${t.barWithin}\" style=\"background-color:${t.barWithin};height:10px;line-height:10px;font-size:1px;mso-line-height-rule:exactly;\">&nbsp;</td>`);\n  }\n  if (redPct > 0) {\n    cells.push(`<td width=\"${redPct}%\" bgcolor=\"${t.barOver}\" style=\"background-color:${t.barOver};height:10px;line-height:10px;font-size:1px;mso-line-height-rule:exactly;\">&nbsp;</td>`);\n  }\n  if (emptyPct > 0) {\n    cells.push(`<td width=\"${emptyPct}%\" bgcolor=\"${breachBarBg}\" style=\"${bgLock(breachBarBg)}height:10px;line-height:10px;font-size:1px;mso-line-height-rule:exactly;\">&nbsp;</td>`);\n  }\n\n  const overLabel = overMin > 0\n    ? `<span style=\"color:${t.breachYes};font-weight:700;\">+${overMin} min over SLA</span>`\n    : `<span style=\"color:${t.breachNo};font-weight:600;\">within SLA</span>`;\n\n  const escalationTick = thresholdPct && tierLabel\n    ? `<tr>\n<td colspan=\"3\" style=\"padding:4px 0 0 0;font-family:${FONT_STACK};font-size:0;line-height:0;\">\n<table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" border=\"0\"><tr>\n<td width=\"${thresholdPct}%\" align=\"right\" style=\"font-family:${FONT_STACK};font-size:10px;line-height:1.3;color:${t.textMuted};padding-right:2px;\">▼ ${tierLabel} ${thresholdMin} min</td>\n<td width=\"${100 - thresholdPct}%\">&nbsp;</td>\n</tr></table>\n</td>\n</tr>`\n    : '';\n\n  return `<div style=\"margin-top:16px;\">\n<table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" border=\"0\" style=\"border-collapse:collapse;border-radius:999px;overflow:hidden;\">\n<tr>${cells.join('')}</tr>\n</table>\n<table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" border=\"0\" style=\"margin-top:5px;\">\n<tr>\n<td width=\"${Math.max(limitPct, 8)}%\" align=\"right\" style=\"font-family:${FONT_STACK};font-size:10px;line-height:1.35;color:${breachAccent};font-weight:700;padding-right:4px;vertical-align:top;\">▼ SLA ${limit} min</td>\n<td style=\"font-family:${FONT_STACK};font-size:10px;line-height:1.35;color:${t.textMuted};vertical-align:top;\">&nbsp;</td>\n<td align=\"right\" style=\"font-family:${FONT_STACK};font-size:10px;line-height:1.35;color:${t.textMuted};vertical-align:top;white-space:nowrap;\">${elapsed} min · ${overLabel}</td>\n</tr>\n${escalationTick}\n</table>\n<div style=\"font-family:${FONT_STACK};font-size:11px;color:${t.textMuted};margin-top:8px;font-weight:500;\">${elapsed} min elapsed · limit ${limit} min (from SLA_Matrix)${data.afterBreachMin ? ` · ${data.afterBreachMin} min after breach (Status_Escalation)` : ''}</div>\n</div>`;\n}\n\nfunction buildEmailHtml(data) {\n  const themeKey = parseThemeName(data.emailTheme);\n  const t = resolveTheme(data.emailTheme);\n  const esc = escalationMeta(data);\n  const badgeStyle = t[esc.badgeStyle] || t.badgeNew;\n  const badgeLabel = esc.badgeLabel;\n  const badgeClass = esc.pulse ? 'animate-badge' : '';\n  const escalationRow = esc.callout\n    ? `<tr><td style=\"padding:14px 28px;${bgLock(t[esc.calloutBg])}border-bottom:1px solid ${t[esc.calloutBorder]};font-family:${FONT_STACK};font-size:13px;color:${t[esc.calloutText]};line-height:1.65;\"><strong style=\"color:${t[esc.calloutStrong]};\">Escalation notice:</strong> ${escapeHtml(esc.callout)}</td></tr>`\n    : '';\n  const slaLimitVal = data.breachSlaLimitMin !== null && data.breachSlaLimitMin !== undefined\n    ? data.breachSlaLimitMin\n    : '—';\n  const slaLimitUnit = data.breachSlaLimitMin !== null && data.breachSlaLimitMin !== undefined ? 'min' : '';\n  const staticLogoUrl = resolveStaticLogoUrl(data);\n  const logoAnimBlock = buildLogoFooterBlock(data.emailLogoGifUrl, data.emailVideoUrl, staticLogoUrl, t.cardBg);\n  const themeLockCss = buildThemeLockCss(themeKey, t);\n  const cardWrapOpen = `<div class=\"theme-card-wrap\" style=\"${bgLock(t.cardBg)}\">`;\n  const cardWrapClose = '</div>';\n  const breachBg = t[esc.breachBoxBg] || t.breachBoxBg;\n  const breachBorder = t[esc.breachBoxBorder] || t.breachBoxBorder;\n  const breachAccent = t[esc.breachTitle] || t.breachTitle;\n  const breachTextColor = t[esc.breachText] || t.breachText;\n  const breachBarBg = t[esc.breachBarBg] || t.breachBarBg;\n  const breachProgressBar = buildBreachProgressBar(data, t, breachBarBg, breachAccent);\n\n  return `<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<meta name=\"color-scheme\" content=\"${themeKey} only\">\n<meta name=\"supported-color-schemes\" content=\"${themeKey}\">\n<title>SLA Alert — ${escapeHtml(data.issueKey)}</title>\n<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">\n<style>\n  ${themeLockCss}\n  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }\n  @keyframes pulseBadge { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.88; transform:scale(1.03); } }\n  @keyframes shimmer { 0% { background-position:200% center; } 100% { background-position:-200% center; } }\n  @keyframes glowLine { 0%,100% { opacity:0.85; } 50% { opacity:1; } }\n  .animate-card { animation:fadeUp 0.65s cubic-bezier(0.22,1,0.36,1) both; }\n  .animate-badge { animation:pulseBadge 2.4s ease-in-out infinite; }\n  .animate-shimmer {\n    background:${t.accentBar};\n    background-size:200% auto;\n    animation:shimmer 3s linear infinite, glowLine 2s ease-in-out infinite;\n  }\n  @media (prefers-reduced-motion:reduce) {\n    .animate-card,.animate-badge,.animate-shimmer { animation:none !important; }\n  }\n  @media only screen and (max-width:480px) {\n    .metric-col { display:block !important; width:100% !important; max-width:100% !important; padding-left:0 !important; padding-right:0 !important; }\n  }\n</style>\n</head>\n<body class=\"body force-${themeKey}\" bgcolor=\"${t.pageBg}\" style=\"margin:0;padding:0;${bgLock(t.pageBg)}font-family:${FONT_STACK};color:${t.textPrimary};-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;\">\n<table role=\"presentation\" class=\"theme-page\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" border=\"0\" bgcolor=\"${t.pageBg}\" style=\"${bgLock(t.pageBg)}padding:36px 16px;\">\n<tr><td align=\"center\" bgcolor=\"${t.pageBg}\" style=\"${bgLock(t.pageBg)}\">\n${cardWrapOpen}\n<table role=\"presentation\" class=\"animate-card theme-card\" width=\"600\" cellspacing=\"0\" cellpadding=\"0\" border=\"0\" bgcolor=\"${t.cardBg}\" style=\"max-width:600px;width:100%;${bgLock(t.cardBg)}border:1px solid ${t.cardBorder};border-radius:16px;overflow:hidden;box-shadow:${t.cardShadow};\">\n\n<tr><td class=\"theme-header\" bgcolor=\"${t.headerBg}\" style=\"padding:22px 28px 18px 28px;${bgLock(t.headerBg)}border-bottom:1px solid ${t.headerBorder};\">\n<table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" border=\"0\"><tr>\n<td align=\"left\" valign=\"middle\">\n<img src=\"${escapeHtml(staticLogoUrl)}\" alt=\"AssetCues\" width=\"${HEADER_LOGO_WIDTH}\" style=\"${LOGO_IMG_STYLE}width:${HEADER_LOGO_WIDTH}px;max-width:${HEADER_LOGO_WIDTH}px;height:auto;background:transparent;\" />\n</td>\n<td align=\"right\" valign=\"middle\">\n<span class=\"${badgeClass}\" style=\"display:inline-block;padding:7px 16px;border-radius:999px;font-family:${FONT_STACK};font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;${badgeStyle}\">${badgeLabel}</span>\n</td>\n</tr></table>\n<div class=\"animate-shimmer\" style=\"margin-top:16px;height:3px;border-radius:999px;\"></div>\n</td></tr>\n\n${escalationRow}\n\n<tr><td class=\"theme-card-cell\" bgcolor=\"${t.cardBg}\" style=\"padding:26px 28px 10px 28px;${bgLock(t.cardBg)}\">\n<div style=\"font-family:${FONT_STACK};font-size:10px;font-weight:600;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.12em;margin-bottom:10px;\">Jira Ticket</div>\n<div style=\"font-family:${FONT_STACK};font-size:30px;font-weight:700;color:${t.textPrimary};line-height:1.15;letter-spacing:-0.02em;margin-bottom:8px;\">${escapeHtml(data.issueKey)}</div>\n<div style=\"font-family:${FONT_STACK};font-size:15px;font-weight:400;color:${t.textSecondary};line-height:1.55;\">${escapeHtml(data.summary)}</div>\n</td></tr>\n\n<tr><td class=\"theme-card-cell\" bgcolor=\"${t.cardBg}\" style=\"padding:10px 28px 22px 28px;${bgLock(t.cardBg)}\">\n<table role=\"presentation\" class=\"theme-breach\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" border=\"0\" style=\"${bgLock(breachBg)}border:1px solid ${breachBorder};border-radius:12px;border-left:4px solid ${breachAccent};\">\n<tr><td style=\"padding:20px 22px;\">\n<div style=\"font-family:${FONT_STACK};font-size:10px;font-weight:700;color:${breachAccent};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px;\">Breach Details</div>\n<div style=\"font-family:${FONT_STACK};font-size:16px;color:${breachTextColor};line-height:1.55;font-weight:500;\">${escapeHtml(data.breachReason)}</div>\n<div style=\"font-family:${FONT_STACK};font-size:12px;color:${t.textMuted};margin-top:10px;\">${escapeHtml(data.activeBreach?.breachType)} breach · ${escapeHtml(data.breachStatus)}</div>\n${breachProgressBar}\n</td></tr></table>\n</td></tr>\n\n<tr><td class=\"theme-card-cell\" bgcolor=\"${t.cardBg}\" style=\"padding:0 28px 20px 28px;${bgLock(t.cardBg)}\">\n<table role=\"presentation\" class=\"metric-grid\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" border=\"0\"><tr>\n<td class=\"metric-col\" width=\"50%\" style=\"padding:0 6px 12px 0;vertical-align:top;\"><table role=\"presentation\" class=\"theme-metric\" width=\"100%\" style=\"${bgLock(t.metricBg)}border:1px solid ${t.metricBorder};border-radius:12px;\"><tr><td style=\"padding:15px 16px;\"><div style=\"font-family:${FONT_STACK};font-size:9px;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;font-weight:600;\">Current Status</div><div style=\"font-family:${FONT_STACK};font-size:15px;font-weight:600;color:${t.textPrimary};\">${escapeHtml(data.currentStatus)}</div></td></tr></table></td>\n<td class=\"metric-col\" width=\"50%\" style=\"padding:0 0 12px 6px;vertical-align:top;\"><table role=\"presentation\" class=\"theme-metric\" width=\"100%\" style=\"${bgLock(t.metricBg)}border:1px solid ${t.metricBorder};border-radius:12px;\"><tr><td style=\"padding:15px 16px;\"><div style=\"font-family:${FONT_STACK};font-size:9px;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:8px;font-weight:600;\">Priority</div><span style=\"font-family:${FONT_STACK};font-size:11px;font-weight:700;display:inline-block;padding:5px 12px;border-radius:999px;letter-spacing:0.02em;${priorityStyle(data.priority, t)}\">${escapeHtml(data.priority)}</span></td></tr></table></td>\n</tr><tr>\n<td class=\"metric-col\" width=\"50%\" style=\"padding:0 6px 12px 0;vertical-align:top;\"><table role=\"presentation\" class=\"theme-time\" width=\"100%\" style=\"${bgLock(t.timeInStatusBg)}border:1px solid ${t.timeInStatusBorder};border-radius:12px;\"><tr><td style=\"padding:15px 16px;\"><div style=\"font-family:${FONT_STACK};font-size:9px;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;font-weight:600;\">Time in Status</div><div style=\"font-family:${FONT_STACK};font-size:28px;font-weight:700;color:${t.timeInStatusColor};letter-spacing:-0.02em;\">${data.currentStatusDurationMin}<span style=\"font-size:13px;color:${t.textMuted};font-weight:500;margin-left:4px;\">min</span></div></td></tr></table></td>\n<td class=\"metric-col\" width=\"50%\" style=\"padding:0 0 12px 6px;vertical-align:top;\"><table role=\"presentation\" class=\"theme-sla\" width=\"100%\" style=\"${bgLock(t.slaLimitBg)}border:1px solid ${t.slaLimitBorder};border-radius:12px;\"><tr><td style=\"padding:15px 16px;\"><div style=\"font-family:${FONT_STACK};font-size:9px;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;font-weight:600;\">SLA Limit</div><div style=\"font-family:${FONT_STACK};font-size:28px;font-weight:700;color:${t.slaLimitColor};letter-spacing:-0.02em;\">${slaLimitVal}<span style=\"font-size:13px;color:${t.textMuted};font-weight:500;margin-left:4px;\">${slaLimitUnit}</span></div></td></tr></table></td>\n</tr><tr>\n<td class=\"metric-col\" width=\"50%\" style=\"padding:0 6px 0 0;vertical-align:top;\"><table role=\"presentation\" class=\"theme-metric\" width=\"100%\" style=\"${bgLock(t.metricBg)}border:1px solid ${t.metricBorder};border-radius:12px;\"><tr><td style=\"padding:15px 16px;\"><div style=\"font-family:${FONT_STACK};font-size:9px;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;font-weight:600;\">SLA Owner</div><div style=\"font-family:${FONT_STACK};font-size:14px;font-weight:600;color:${t.textPrimary};\">${escapeHtml(data.slaOwner || 'N/A')}</div></td></tr></table></td>\n<td class=\"metric-col\" width=\"50%\" style=\"padding:0 0 0 6px;vertical-align:top;\"><table role=\"presentation\" class=\"theme-metric\" width=\"100%\" style=\"${bgLock(t.metricBg)}border:1px solid ${t.metricBorder};border-radius:12px;\"><tr><td style=\"padding:15px 16px;\"><div style=\"font-family:${FONT_STACK};font-size:9px;color:${t.textMuted};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;font-weight:600;\">Assignee</div><div style=\"font-family:${FONT_STACK};font-size:14px;font-weight:600;color:${t.textPrimary};\">${escapeHtml(data.assignee)}</div></td></tr></table></td>\n</tr></table>\n</td></tr>\n\n<tr><td class=\"theme-card-cell\" bgcolor=\"${t.cardBg}\" style=\"padding:0 28px 20px 28px;${bgLock(t.cardBg)}\"><table role=\"presentation\" class=\"theme-timeline\" width=\"100%\" style=\"${bgLock(t.timelineBg)}border:1px solid ${t.timelineBorder};border-radius:12px;\"><tr><td style=\"padding:17px 20px;${bgLock(t.timelineBg)}font-family:${FONT_STACK};font-size:13px;color:${t.textSecondary};line-height:1.9;\">\n<strong style=\"color:${t.textPrimary};font-weight:600;\">Status entered:</strong> ${escapeHtml(data.currentStatusEnteredAtIST)} IST<br>\n<strong style=\"color:${t.textPrimary};font-weight:600;\">Flow time:</strong> ${data.totalFlowTimeMin} min<br>\n<strong style=\"color:${t.textPrimary};font-weight:600;\">Due date:</strong> ${escapeHtml(data.dueDate || 'Not set')}<br>\n<strong style=\"color:${t.textPrimary};font-weight:600;\">Revised due:</strong> ${escapeHtml(data.revisedDueDate || 'Not set')}<br>\n<strong style=\"color:${t.textPrimary};font-weight:600;\">Effective due:</strong> ${escapeHtml(data.effectiveDueDate || 'Not set')}<br>\n<strong style=\"color:${t.textPrimary};font-weight:600;\">Created:</strong> ${escapeHtml(data.createdIST)} &nbsp;·&nbsp; <strong style=\"color:${t.textPrimary};font-weight:600;\">Updated:</strong> ${escapeHtml(data.updatedIST)}\n</td></tr></table></td></tr>\n\n<tr><td class=\"theme-card-cell\" bgcolor=\"${t.cardBg}\" style=\"padding:0 28px 22px 28px;${bgLock(t.cardBg)}\">\n<div style=\"font-family:${FONT_STACK};font-size:13px;font-weight:700;color:${t.textPrimary};margin-bottom:12px;letter-spacing:0.01em;\">Status journey</div>\n<table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" border=\"0\" style=\"${bgLock(t.cardBg)}border:1px solid ${t.tableBorder};border-radius:12px;overflow:hidden;\">\n<tr class=\"theme-table-head\" style=\"${bgLock(t.tableHeaderBg)}\">\n<th align=\"left\" style=\"padding:11px 12px;font-family:${FONT_STACK};font-weight:600;color:${t.textMuted};border-bottom:1px solid ${t.tableBorder};font-size:10px;text-transform:uppercase;letter-spacing:0.08em;\">#</th>\n<th align=\"left\" style=\"padding:11px 8px;font-family:${FONT_STACK};font-weight:600;color:${t.textMuted};border-bottom:1px solid ${t.tableBorder};font-size:10px;text-transform:uppercase;letter-spacing:0.08em;\">From</th>\n<th align=\"left\" style=\"padding:11px 8px;font-family:${FONT_STACK};font-weight:600;color:${t.textMuted};border-bottom:1px solid ${t.tableBorder};font-size:10px;text-transform:uppercase;letter-spacing:0.08em;\">To</th>\n<th align=\"left\" style=\"padding:11px 8px;font-family:${FONT_STACK};font-weight:600;color:${t.textMuted};border-bottom:1px solid ${t.tableBorder};font-size:10px;text-transform:uppercase;letter-spacing:0.08em;\">Duration</th>\n<th align=\"left\" style=\"padding:11px 8px;font-family:${FONT_STACK};font-weight:600;color:${t.textMuted};border-bottom:1px solid ${t.tableBorder};font-size:10px;text-transform:uppercase;letter-spacing:0.08em;\">Limit</th>\n<th align=\"left\" style=\"padding:11px 12px;font-family:${FONT_STACK};font-weight:600;color:${t.textMuted};border-bottom:1px solid ${t.tableBorder};font-size:10px;text-transform:uppercase;letter-spacing:0.08em;\">Breach</th>\n</tr>\n${buildStatusRows(data.detailedStatusFlow, t)}\n</table>\n</td></tr>\n\n<tr><td class=\"theme-card-cell\" bgcolor=\"${t.cardBg}\" style=\"padding:0 28px 24px 28px;${bgLock(t.cardBg)}\" align=\"center\">\n<a href=\"https://assetcues26.atlassian.net/browse/${escapeHtml(data.issueKey)}\" style=\"display:inline-block;background:${t.ctaBg};color:#ffffff;text-decoration:none;font-family:${FONT_STACK};font-size:14px;font-weight:600;padding:13px 32px;border-radius:10px;box-shadow:${t.ctaShadow};letter-spacing:0.01em;\">Open in Jira →</a>\n</td></tr>\n\n${logoAnimBlock}\n\n<tr><td class=\"theme-footer\" style=\"padding:16px 28px 20px 28px;${bgLock(t.footerBg)}border-top:1px solid ${t.cardBorder};font-family:${FONT_STACK};font-size:11px;color:${t.textFooter};line-height:1.75;text-align:center;\">\n© 2026 AssetCues Solutions Private Ltd. All rights reserved.<br>\nAssetCues SLA Monitor · IST timezone · Durations in minutes<br>\nAutomated notification — do not reply<br>\nThis email was sent automatically by Assetcues AI Team\n</td></tr>\n\n</table>\n${cardWrapClose}\n</td></tr></table>\n</body></html>`;\n}\n\nconst config = $('Merge Config').first().json;\nconst data = {\n  ...$input.item.json,\n  emailTheme: config.emailTheme || $input.item.json.emailTheme,\n  emailLogoUrl: config.emailLogoUrl || $input.item.json.emailLogoUrl,\n  emailVideoUrl: config.emailVideoUrl || $input.item.json.emailVideoUrl,\n  emailLogoGifUrl: config.emailLogoGifUrl || $input.item.json.emailLogoGifUrl,\n  emailVideoPosterUrl: config.emailVideoPosterUrl || $input.item.json.emailVideoPosterUrl,\n};\n\nreturn {\n  json: {\n    ...data,\n    emailHtml: buildEmailHtml(data),\n  },\n};\n"
}
  }
});

const Send_Email_Alert = node({
  type: 'n8n-nodes-base.gmail',
  version: 2.2,
  config: {
    name: "Send Email Alert",
    parameters: {
  "operation": "send",
  "emailType": "html",
  "sendTo": "={{ $json.sendTo }}",
  "subject": "={{ $json.subjectLine }}",
  "message": "={{ $json.emailHtml || \"\" }}",
  "options": {
    "appendAttribution": false,
    "ccList": "={{ $json.sendCc || \"\" }}",
    "bccList": "={{ $json.sendBcc || \"\" }}"
  }
},
    webhookId: "be2194dc-9a55-4ddb-a107-374446281d60"
  }
});

const Restore_Alert_Payload = node({
  type: 'n8n-nodes-base.code',
  version: 2,
  config: {
    name: "Restore Alert Payload",
    parameters: {
  "mode": "runOnceForEachItem",
  "jsCode": "// Gmail \"Send\" replaces item JSON with message metadata — restore alert fields for sheet write.\nreturn { json: $('Build Email HTML').item.json };\n"
}
  }
});

const Prepare_Alert_State_Write = node({
  type: 'n8n-nodes-base.code',
  version: 2,
  config: {
    name: "Prepare Alert State Write",
    parameters: {
  "mode": "runOnceForEachItem",
  "jsCode": "const row = $input.item.json;\n\nreturn {\n  json: {\n    'Alert Key': row.breachId,\n    'Issue Key': row.issueKey,\n    'Breach Type': row.activeBreach?.breachType || row.breachType || '',\n    Status: row.breachStatus || row.status || '',\n    'Escalation Level': String(row.escalationLevel ?? ''),\n    'SLA Limit Min': String(row.breachSlaLimitMin ?? ''),\n    'Threshold Min': String(row.thresholdMin ?? ''),\n    'After Breach Min': String(row.afterBreachMin ?? ''),\n    'First Alerted At IST': row.firstAlertedAt || new Date().toISOString(),\n    'Last Alerted At IST': new Date().toISOString(),\n    'Alert Count': String(row.alertCount || 1),\n    'Alert Status': row.alertStatus || 'active',\n  },\n};\n"
}
  }
});

const Update_Alert_State = node({
  type: 'n8n-nodes-base.googleSheets',
  version: 4.7,
  config: {
    name: "Update Alert State",
    parameters: {
  "operation": "appendOrUpdate",
  "documentId": {
    "__rl": true,
    "value": "1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y",
    "mode": "list",
    "cachedResultName": "SLA TRACKING SETUP",
    "cachedResultUrl": "https://docs.google.com/spreadsheets/d/1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y/edit"
  },
  "sheetName": {
    "__rl": true,
    "value": "Alert_State",
    "mode": "name"
  },
  "columns": {
    "mappingMode": "autoMapInputData",
    "matchingColumns": [
      "Alert Key"
    ],
    "schema": [
      {
        "id": "Alert Key",
        "displayName": "Alert Key",
        "required": false,
        "defaultMatch": true,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": true
      },
      {
        "id": "Issue Key",
        "displayName": "Issue Key",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Breach Type",
        "displayName": "Breach Type",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Status",
        "displayName": "Status",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Escalation Level",
        "displayName": "Escalation Level",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "SLA Limit Min",
        "displayName": "SLA Limit Min",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Threshold Min",
        "displayName": "Threshold Min",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "After Breach Min",
        "displayName": "After Breach Min",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "First Alerted At IST",
        "displayName": "First Alerted At IST",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Last Alerted At IST",
        "displayName": "Last Alerted At IST",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Alert Count",
        "displayName": "Alert Count",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      },
      {
        "id": "Alert Status",
        "displayName": "Alert Status",
        "required": false,
        "defaultMatch": false,
        "display": true,
        "type": "string",
        "canBeUsedToMatch": false
      }
    ]
  },
  "options": {}
}
  }
});

export default workflow('dxGQEYLrgw5hnrEp', "Jira SLA Tracker with Notifications")
  .add(Schedule___Check_Jira_Tickets)
  .to(Read_SLA_Matrix)
  .to(Read_Final_Statuses)
  .to(Read_Notification_Config)
  .to(Read_Status_Escalation)
  .to(Read_Alert_State)
  .to(Read_Sheet1_Tickets)
  .to(Merge_Config)
  .to(Fetch_All_Jira_Issues)
  .to(Extract_Issues_from_Response)
  .to(Calculate_Status_Flow_Times)
  .to(Format_for_Google_Sheets)
  .to(Save_to_Google_Sheets)
  .add(Calculate_Status_Flow_Times)
  .to(Close_Deleted_Tickets)
  .to(Save_to_Google_Sheets)
  .add(Calculate_Status_Flow_Times)
  .to(Decide_Alert_Action)
  .to(Check_SLA_Breach)
  .to(Build_Email_HTML)
  .to(Send_Email_Alert)
  .to(Restore_Alert_Payload)
  .to(Prepare_Alert_State_Write)
  .to(Update_Alert_State)
  .add(Decide_Alert_Action)
  .to(Check_Resolve_Alert)
  .to(Prepare_Alert_State_Write)
  .to(Update_Alert_State);
