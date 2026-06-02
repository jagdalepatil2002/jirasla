/**
 * One-time sync: push local sheets-setup/*.csv into the Google Sheet used by the SLA tracker.
 * Uses n8n (same Google Sheets OAuth as the main workflow).
 *
 * Usage: node workflow-code/sync-sheets-config.js
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const TOKEN = process.env.N8N_MCP_TOKEN;
if (!TOKEN) {
  console.error('Missing N8N_MCP_TOKEN. Copy .env.example to .env and set your n8n MCP token.');
  process.exit(1);
}
const DOC_ID = '1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y';
const SHEETS_DIR = path.join(__dirname, '..', 'sheets-setup');
const EXISTING_WORKFLOW_ID = process.env.SYNC_WORKFLOW_ID || 'QtsbSOmUkBJEhuS3';

function mcpCall(toolName, args) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({
      jsonrpc: '2.0',
      id: Date.now(),
      method: 'tools/call',
      params: { name: toolName, arguments: args },
    });
    const req = https.request({
      hostname: 'tejasjagdaleassetcues.app.n8n.cloud',
      path: '/mcp-server/http',
      method: 'POST',
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        Accept: 'application/json, text/event-stream',
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
      },
    }, (res) => {
      let data = '';
      res.on('data', (c) => { data += c; });
      res.on('end', () => {
        const match = data.match(/data: (\{.*\})/s);
        if (!match) return reject(new Error('No MCP data: ' + data.slice(0, 500)));
        try {
          resolve(JSON.parse(match[1]));
        } catch (e) {
          reject(e);
        }
      });
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length || row.length) {
    row.push(field);
    if (row.some((c) => c.length > 0)) rows.push(row);
  }
  return rows;
}

function csvFileToSheetRows(filename) {
  const text = fs.readFileSync(path.join(SHEETS_DIR, filename), 'utf8').replace(/^\uFEFF/, '');
  const rows = parseCsv(text);
  if (!rows.length) return [];
  const headers = rows[0];
  return rows.map((cells) => {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = cells[i] ?? ''; });
    return obj;
  });
}

function sheetDoc() {
  return {
    __rl: true,
    value: DOC_ID,
    mode: 'list',
    cachedResultName: 'SLA TRACKING SETUP',
    cachedResultUrl: `https://docs.google.com/spreadsheets/d/${DOC_ID}/edit`,
  };
}

function sheetName(name) {
  return { __rl: true, value: name, mode: 'name' };
}

function gsCreateTab(id, name, tab) {
  return {
    parameters: {
      resource: 'sheet',
      operation: 'create',
      documentId: sheetDoc(),
      title: tab,
    },
    id,
    name,
    type: 'n8n-nodes-base.googleSheets',
    typeVersion: 4.7,
    position: [0, 0],
    continueOnFail: true,
  };
}

function gsClear(id, name, tab, continueOnFail = false) {
  return {
    parameters: {
      resource: 'sheet',
      operation: 'clear',
      documentId: sheetDoc(),
      sheetName: sheetName(tab),
      clear: 'wholeSheet',
    },
    id,
    name,
    type: 'n8n-nodes-base.googleSheets',
    typeVersion: 4.7,
    position: [0, 0],
    ...(continueOnFail ? { continueOnFail: true } : {}),
  };
}

function gsAppend(id, name, tab) {
  return {
    parameters: {
      resource: 'sheet',
      operation: 'append',
      documentId: sheetDoc(),
      sheetName: sheetName(tab),
      columns: { mappingMode: 'autoMapInputData' },
      options: {},
    },
    id,
    name,
    type: 'n8n-nodes-base.googleSheets',
    typeVersion: 4.7,
    position: [0, 0],
  };
}

function gsUpdateSheet1Headers(id, name, headerColumns) {
  const value = {};
  headerColumns.forEach((col) => { value[col] = col; });
  return {
    parameters: {
      resource: 'sheet',
      operation: 'update',
      documentId: sheetDoc(),
      sheetName: { __rl: true, value: 'gid=0', mode: 'list', cachedResultName: 'Sheet1' },
      columns: {
        mappingMode: 'defineBelow',
        matchingColumns: ['Issue Key'],
        value,
      },
      options: { cellFormat: 'USER_ENTERED' },
    },
    id,
    name,
    type: 'n8n-nodes-base.googleSheets',
    typeVersion: 4.7,
    position: [0, 0],
    continueOnFail: true,
  };
}

function gsUpdateAlertStateHeaders(id, name, headerColumns) {
  const value = {};
  headerColumns.forEach((col) => { value[col] = col; });
  return {
    parameters: {
      resource: 'sheet',
      operation: 'update',
      documentId: sheetDoc(),
      sheetName: sheetName('Alert_State'),
      columns: {
        mappingMode: 'defineBelow',
        matchingColumns: ['Alert Key'],
        value,
      },
      options: { cellFormat: 'USER_ENTERED' },
    },
    id,
    name,
    type: 'n8n-nodes-base.googleSheets',
    typeVersion: 4.7,
    position: [0, 0],
    continueOnFail: true,
  };
}

function gsAppendAlertState(id, name) {
  return {
    parameters: {
      resource: 'sheet',
      operation: 'append',
      documentId: sheetDoc(),
      sheetName: sheetName('Alert_State'),
      columns: { mappingMode: 'autoMapInputData' },
      options: {},
    },
    id,
    name,
    type: 'n8n-nodes-base.googleSheets',
    typeVersion: 4.7,
    position: [0, 0],
    continueOnFail: true,
  };
}

function gsAppendSheet1(id, name) {
  return {
    parameters: {
      resource: 'sheet',
      operation: 'append',
      documentId: sheetDoc(),
      sheetName: { __rl: true, value: 'gid=0', mode: 'list', cachedResultName: 'Sheet1' },
      columns: { mappingMode: 'autoMapInputData' },
      options: {},
    },
    id,
    name,
    type: 'n8n-nodes-base.googleSheets',
    typeVersion: 4.7,
    position: [0, 0],
    continueOnFail: true,
  };
}

function gsReadSheet1(id, name) {
  return {
    parameters: {
      operation: 'read',
      documentId: sheetDoc(),
      sheetName: { __rl: true, value: 'gid=0', mode: 'list', cachedResultName: 'Sheet1' },
      options: {},
    },
    id,
    name,
    type: 'n8n-nodes-base.googleSheets',
    typeVersion: 4.7,
    position: [0, 0],
    executeOnce: true,
  };
}

function gsUpdateTrackingStatus(id, name) {
  return {
    parameters: {
      operation: 'appendOrUpdate',
      documentId: sheetDoc(),
      sheetName: { __rl: true, value: 'gid=0', mode: 'list', cachedResultName: 'Sheet1' },
      columns: {
        mappingMode: 'defineBelow',
        matchingColumns: ['Issue Key'],
        value: {
          'Issue Key': '={{ $json["Issue Key"] }}',
          'Tracking Status': '={{ $json["Tracking Status"] }}',
        },
      },
      options: {},
    },
    id,
    name,
    type: 'n8n-nodes-base.googleSheets',
    typeVersion: 4.7,
    position: [0, 0],
  };
}

function ifHasTrackingUpdates(id, name) {
  return {
    parameters: {
      conditions: {
        options: { caseSensitive: true, leftValue: '', typeValidation: 'strict', version: 3 },
        conditions: [{
          id: '1',
          leftValue: '={{ $json["Issue Key"] }}',
          rightValue: '__none__',
          operator: { type: 'string', operation: 'notEquals' },
        }],
        combinator: 'and',
      },
      options: {},
    },
    id,
    name,
    type: 'n8n-nodes-base.if',
    typeVersion: 2.3,
    position: [0, 0],
  };
}

function trackingUpdatesCodeNode(id, name) {
  const jsCode = fs.readFileSync(path.join(__dirname, 'migrate-tracking-rows.js'), 'utf8');
  return {
    parameters: { jsCode },
    id,
    name,
    type: 'n8n-nodes-base.code',
    typeVersion: 2,
    position: [0, 0],
    executeOnce: true,
  };
}

function codeNode(id, name, dataVar) {
  return {
    parameters: {
      jsCode: `const rows = ${dataVar};\nreturn rows.map(r => ({ json: r }));`,
    },
    id,
    name,
    type: 'n8n-nodes-base.code',
    typeVersion: 2,
    position: [0, 0],
  };
}

function buildWorkflowJson(datasets, opts = {}) {
  const { fixAlertState = false, fixAlertStateOnly = false } = opts;
  const trigger = {
    parameters: {},
    id: 'sync-trigger',
    name: 'Manual Trigger',
    type: 'n8n-nodes-base.manualTrigger',
    typeVersion: 1,
    position: [0, 0],
  };

  const nodes = [trigger];
  const connections = {};
  let prev = 'Manual Trigger';

  const steps = [
    { code: 'Load Config README', tab: 'Config_README', clear: 'Clear Config README', append: 'Append Config README', data: datasets.configReadme },
    { code: 'Load SLA Matrix', tab: 'SLA_Matrix', clear: 'Clear SLA Matrix', append: 'Append SLA Matrix', data: datasets.slaMatrix },
    { code: 'Load Final Statuses', tab: 'Final_Statuses', clear: 'Clear Final Statuses', append: 'Append Final Statuses', data: datasets.finalStatuses },
    { code: 'Load Notification Config', tab: 'Notification_Config', clear: 'Clear Notification Config', append: 'Append Notification Config', data: datasets.notificationConfig },
    { code: 'Load Status Escalation', tab: 'Status_Escalation', createFirst: true, create: 'Create Status Escalation Tab', clear: 'Clear Status Escalation', append: 'Append Status Escalation', data: datasets.statusEscalation },
    { type: 'sheet1', code: 'Load Sheet1 Headers', update: 'Update Sheet1 Headers', append: 'Append Sheet1 Guide', data: datasets.sheet1Headers, guide: datasets.sheet1Guide, headers: datasets.sheet1HeaderColumns },
    { type: 'alertHeader', fix: fixAlertState, code: 'Load Alert State Headers', clear: 'Clear Alert State', append: 'Append Alert State Headers', update: 'Update Alert State Headers', guide: 'Load Alert State Guide Rows', appendGuides: 'Append Alert State Guides', data: datasets.alertStateHeaderRow, guides: datasets.alertStateGuides, headers: datasets.alertStateHeaderColumns },
  ];

  const activeSteps = fixAlertStateOnly
    ? steps.filter((s) => s.type === 'alertHeader')
    : steps;

  activeSteps.forEach((step, idx) => {
    const codeName = step.code;

    if (step.type === 'sheet1') {
      nodes.push(codeNode(`sync-code-${idx}`, codeName, JSON.stringify(step.data)));
      nodes.push(gsUpdateSheet1Headers(`sync-update-${idx}`, step.update, step.headers));
      nodes.push(codeNode(`sync-code-guide-${idx}`, 'Load Sheet1 Guide Rows', JSON.stringify(step.guide)));
      nodes.push(gsAppendSheet1(`sync-append-guide-${idx}`, step.append));
      connections[prev] = { main: [[{ node: codeName, type: 'main', index: 0 }]] };
      connections[codeName] = { main: [[{ node: step.update, type: 'main', index: 0 }]] };
      connections[step.update] = { main: [[{ node: 'Load Sheet1 Guide Rows', type: 'main', index: 0 }]] };
      connections['Load Sheet1 Guide Rows'] = { main: [[{ node: step.append, type: 'main', index: 0 }]] };
      prev = step.append;
    } else if (step.type === 'alertHeader' && step.fix) {
      nodes.push(gsClear(`sync-clear-${idx}`, step.clear, 'Alert_State'));
      nodes.push(codeNode(`sync-code-${idx}`, step.code, JSON.stringify(step.data)));
      nodes.push(gsAppendAlertState(`sync-append-${idx}`, step.append));
      nodes.push(codeNode(`sync-code-guide-${idx}`, step.guide, JSON.stringify(step.guides)));
      nodes.push(gsAppendAlertState(`sync-append-guide-${idx}`, step.appendGuides));
      connections[prev] = { main: [[{ node: step.clear, type: 'main', index: 0 }]] };
      connections[step.clear] = { main: [[{ node: step.code, type: 'main', index: 0 }]] };
      connections[step.code] = { main: [[{ node: step.append, type: 'main', index: 0 }]] };
      connections[step.append] = { main: [[{ node: step.guide, type: 'main', index: 0 }]] };
      connections[step.guide] = { main: [[{ node: step.appendGuides, type: 'main', index: 0 }]] };
      prev = step.appendGuides;
    } else if (step.type === 'alertHeader') {
      nodes.push(codeNode(`sync-code-${idx}`, step.code, JSON.stringify(step.data)));
      nodes.push(gsUpdateAlertStateHeaders(`sync-update-${idx}`, step.update, step.headers));
      nodes.push(codeNode(`sync-code-guide-${idx}`, step.guide, JSON.stringify(step.guides)));
      nodes.push(gsAppendAlertState(`sync-append-guide-${idx}`, step.appendGuides));
      connections[prev] = { main: [[{ node: step.code, type: 'main', index: 0 }]] };
      connections[step.code] = { main: [[{ node: step.update, type: 'main', index: 0 }]] };
      connections[step.update] = { main: [[{ node: step.guide, type: 'main', index: 0 }]] };
      connections[step.guide] = { main: [[{ node: step.appendGuides, type: 'main', index: 0 }]] };
      prev = step.appendGuides;
    } else if (step.tab) {
      const clearName = step.clear;
      const appendName = step.append;

      if (step.createFirst && step.create) {
        nodes.push(gsCreateTab(`sync-create-${idx}`, step.create, step.tab));
      }
      nodes.push(gsClear(`sync-clear-${idx}`, clearName, step.tab, Boolean(step.createFirst)));
      nodes.push(codeNode(`sync-code-${idx}`, codeName, JSON.stringify(step.data)));
      nodes.push(gsAppend(`sync-append-${idx}`, appendName, step.tab));

      if (step.createFirst && step.create) {
        connections[prev] = { main: [[{ node: step.create, type: 'main', index: 0 }]] };
        connections[step.create] = { main: [[{ node: clearName, type: 'main', index: 0 }]] };
      } else {
        connections[prev] = { main: [[{ node: clearName, type: 'main', index: 0 }]] };
      }
      connections[clearName] = { main: [[{ node: codeName, type: 'main', index: 0 }]] };
      connections[codeName] = { main: [[{ node: appendName, type: 'main', index: 0 }]] };
      prev = appendName;
    }
  });

  if (!fixAlertStateOnly) {
    nodes.push(gsReadSheet1('sync-read-sheet1', 'Read Sheet1 For Tracking'));
    nodes.push(trackingUpdatesCodeNode('sync-tracking-code', 'Build Tracking Updates'));
    nodes.push(ifHasTrackingUpdates('sync-tracking-if', 'Filter Has Tracking Updates'));
    nodes.push(gsUpdateTrackingStatus('sync-tracking-update', 'Update Tracking Status'));

    connections[prev] = { main: [[{ node: 'Read Sheet1 For Tracking', type: 'main', index: 0 }]] };
    connections['Read Sheet1 For Tracking'] = { main: [[{ node: 'Build Tracking Updates', type: 'main', index: 0 }]] };
    connections['Build Tracking Updates'] = { main: [[{ node: 'Filter Has Tracking Updates', type: 'main', index: 0 }]] };
    connections['Filter Has Tracking Updates'] = { main: [[{ node: 'Update Tracking Status', type: 'main', index: 0 }], []] };
  }

  return { nodes, connections };
}

function nodeToSdk(n) {
  const extra = [];
  if (n.continueOnFail) extra.push('    onError: \'continueRegularOutput\'');
  return `const ${toVar(n.name)} = node({
  type: '${n.type}',
  version: ${n.typeVersion},
  config: {
    name: ${JSON.stringify(n.name)},
    parameters: ${JSON.stringify(n.parameters, null, 2)}${extra.length ? ',\n' + extra.join(',\n') : ''}
  }
});`;
}

function toVar(name) {
  return name.replace(/[^a-zA-Z0-9]/g, '_').replace(/^(\d)/, 'n$1');
}

function buildSdk(wf, workflowId, opts = {}) {
  const { fixAlertStateOnly = false, fixAlertState = false } = opts;
  const nodeVars = {};
  wf.nodes.forEach((n) => { nodeVars[n.name] = toVar(n.name); });
  const nodeDefs = wf.nodes.map(nodeToSdk).join('\n\n');

  const order = fixAlertStateOnly
    ? [
      'Manual Trigger',
      'Clear Alert State', 'Load Alert State Headers', 'Append Alert State Headers',
      'Load Alert State Guide Rows', 'Append Alert State Guides',
    ]
    : [
      'Manual Trigger',
      'Clear Config README', 'Load Config README', 'Append Config README',
      'Clear SLA Matrix', 'Load SLA Matrix', 'Append SLA Matrix',
      'Clear Final Statuses', 'Load Final Statuses', 'Append Final Statuses',
      'Clear Notification Config', 'Load Notification Config', 'Append Notification Config',
      'Create Status Escalation Tab', 'Clear Status Escalation', 'Load Status Escalation', 'Append Status Escalation',
      'Load Sheet1 Headers', 'Update Sheet1 Headers', 'Load Sheet1 Guide Rows', 'Append Sheet1 Guide',
      ...(fixAlertState
        ? ['Clear Alert State', 'Load Alert State Headers', 'Append Alert State Headers', 'Load Alert State Guide Rows', 'Append Alert State Guides']
        : ['Load Alert State Headers', 'Update Alert State Headers', 'Load Alert State Guide Rows', 'Append Alert State Guides']),
      'Read Sheet1 For Tracking', 'Build Tracking Updates', 'Filter Has Tracking Updates', 'Update Tracking Status',
    ];

  let chain = `export default workflow(${JSON.stringify(workflowId)}, 'SLA Config Sheet Sync (one-time)')\n  .add(${nodeVars['Manual Trigger']})`;
  for (let i = 1; i < order.length; i++) {
    chain += `\n  .to(${nodeVars[order[i]]})`;
  }
  chain += ';';

  return `import { workflow, node, trigger } from '@n8n/workflow-sdk';

${nodeDefs}

${chain}
`;
}

function parseMcpText(res) {
  return res.result?.content?.[0]?.text || JSON.stringify(res);
}

function parseMcpJson(res) {
  const text = parseMcpText(res);
  const match = text.match(/\{[\s\S]*\}/);
  return match ? JSON.parse(match[0]) : {};
}

async function waitForExecution(workflowId, executionId, maxMs = 180000) {
  const start = Date.now();
  while (Date.now() - start < maxMs) {
    await new Promise((r) => setTimeout(r, 3000));
    const res = await mcpCall('get_execution', {
      workflowId,
      executionId,
      includeData: false,
    });
    const parsed = parseMcpJson(res);
    const status = parsed.execution?.status;
    console.log('Execution status:', status || parseMcpText(res).slice(0, 200));
    if (status && !['running', 'new', 'waiting'].includes(status)) {
      return status;
    }
  }
  throw new Error('Timed out waiting for execution');
}

async function main() {
  const fixAlertState = process.argv.includes('--fix-alert-state');
  const fixAlertStateOnly = process.argv.includes('--fix-alert-state-only');
  const syncOpts = { fixAlertState: fixAlertState || fixAlertStateOnly, fixAlertStateOnly };
  const slaMatrix = csvFileToSheetRows('SLA_Matrix.csv');
  const finalStatuses = csvFileToSheetRows('Final_Statuses.csv');
  const notificationConfig = csvFileToSheetRows('Notification_Config.csv');
  const statusEscalation = csvFileToSheetRows('Status_Escalation.csv');
  const alertStateCsvText = fs.readFileSync(path.join(SHEETS_DIR, 'Alert_State.csv'), 'utf8').replace(/^\uFEFF/, '');
  const alertStateParsed = parseCsv(alertStateCsvText);
  const alertStateHeaderColumns = alertStateParsed[0] || [];
  const alertStateHeaderRow = [Object.fromEntries(alertStateHeaderColumns.map((h) => [h, h]))];
  const alertStateGuides = alertStateParsed.slice(1).map((cells) => {
    const obj = {};
    alertStateHeaderColumns.forEach((h, i) => { obj[h] = cells[i] ?? ''; });
    return obj;
  });
  const configReadme = csvFileToSheetRows('Config_README.csv');
  const sheet1Guide = csvFileToSheetRows('Sheet1_Guide.csv');
  const sheet1HeaderColumns = parseCsv(fs.readFileSync(path.join(SHEETS_DIR, 'Sheet1-headers.csv'), 'utf8').replace(/^\uFEFF/, ''))[0];
  const sheet1Headers = [Object.fromEntries(sheet1HeaderColumns.map((h) => [h, h]))];

  console.log(`Loaded rows (incl. guides): README=${configReadme.length}, SLA_Matrix=${slaMatrix.length}, Final_Statuses=${finalStatuses.length}, Notification_Config=${notificationConfig.length}, Status_Escalation=${statusEscalation.length}`);

  const wf = buildWorkflowJson({
    slaMatrix, finalStatuses, notificationConfig, statusEscalation, alertStateHeaderRow, alertStateGuides, alertStateHeaderColumns,
    configReadme, sheet1Headers, sheet1HeaderColumns, sheet1Guide,
  }, syncOpts);
  const sdkCode = buildSdk(wf, EXISTING_WORKFLOW_ID, syncOpts);

  const validation = await mcpCall('validate_workflow', { code: sdkCode });
  const valParsed = parseMcpJson(validation);
  console.log('Validation:', JSON.stringify(valParsed, null, 2));
  if (!valParsed.valid) {
    console.error('Workflow validation failed');
    process.exit(1);
  }

  const updated = await mcpCall('update_workflow', {
    workflowId: EXISTING_WORKFLOW_ID,
    code: sdkCode,
    description: 'Pushes local CSV config into the SLA tracker Google Sheet. Run once then archive.',
  });
  const updateParsed = parseMcpJson(updated);
  console.log('Updated workflow:', updateParsed.workflowId || EXISTING_WORKFLOW_ID);

  const workflowId = updateParsed.workflowId || EXISTING_WORKFLOW_ID;

  const exec = await mcpCall('execute_workflow', {
    workflowId,
    executionMode: 'manual',
  });
  const execParsed = parseMcpJson(exec);
  console.log('Execute:', execParsed);

  if (!execParsed.executionId) {
    console.error('Could not start execution');
    process.exit(1);
  }

  const finalStatus = await waitForExecution(workflowId, execParsed.executionId);
  const detail = await mcpCall('get_execution', {
    workflowId,
    executionId: execParsed.executionId,
    includeData: false,
  });
  const detailParsed = parseMcpJson(detail);
  const fullDetail = await mcpCall('get_execution', {
    workflowId,
    executionId: execParsed.executionId,
    includeData: true,
    truncateData: 1,
  });
  const fullParsed = parseMcpJson(fullDetail);
  const runData = fullParsed.data?.resultData?.runData || {};
  const lastNode = fullParsed.data?.resultData?.lastNodeExecuted;
  const requiredNodes = fixAlertStateOnly
    ? ['Clear Alert State', 'Append Alert State Headers', 'Append Alert State Guides']
    : ['Clear Notification Config', 'Append Notification Config'];
  const missing = requiredNodes.filter((n) => runData[n]?.[0]?.executionStatus !== 'success');
  console.log('Last node executed:', lastNode || '(unknown)');
  if (fixAlertStateOnly) {
    console.log('Alert_State fix:', missing.length ? 'FAILED ' + missing.join(', ') : 'OK');
  } else {
    console.log('Notification_Config sync:', missing.length ? 'FAILED ' + missing.join(', ') : 'OK');
  }

  if (finalStatus !== 'success') {
    const failDetail = await mcpCall('get_execution', {
      workflowId,
      executionId: execParsed.executionId,
      includeData: true,
      truncateData: 2,
    });
    console.error('Sync failed:', parseMcpText(failDetail).slice(0, 6000));
    process.exit(1);
  }

  if (missing.length) {
    console.error(fixAlertStateOnly
      ? 'Alert_State fix failed. Check Google Sheets credentials in n8n.'
      : 'Sync failed to update Notification_Config. Check Google Sheets credentials in n8n.');
    process.exit(1);
  }

  if (!fixAlertStateOnly) {
    const trackingBuilt = runData['Build Tracking Updates']?.[0]?.data?.main?.[0] || [];
    const activeCount = trackingBuilt.filter((i) => i.json?.['Issue Key'] && i.json['Issue Key'] !== '__none__').length;
    console.log('Tracking Status migration:', activeCount ? `Set Active on ${activeCount} ticket row(s)` : 'All ticket rows already had Tracking Status');
  }

  console.log('\nSuccess!', fixAlertStateOnly || fixAlertState
    ? 'Alert_State tab cleared and headers rebuilt (dedup history reset).'
    : 'Config tabs updated in Google Sheet.');
  if (!fixAlertStateOnly && !fixAlertState) {
    console.log('Note: Alert_State history was NOT cleared (preserves email dedup).');
  }
  console.log(`Spreadsheet: https://docs.google.com/spreadsheets/d/${DOC_ID}/edit`);
  console.log(`Sync workflow: https://tejasjagdaleassetcues.app.n8n.cloud/workflow/${workflowId}`);
}

main().catch((e) => { console.error(e); process.exit(1); });