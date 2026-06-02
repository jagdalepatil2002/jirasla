const fs = require('fs');
const path = require('path');

const DOC_ID = '1tXomW_QVpHczhFtGO0NDuBk5gcoCOtASVrBnw-38-0Y';
const readCode = (name) => fs.readFileSync(path.join(__dirname, name), 'utf8');

const sheetDoc = {
  __rl: true,
  value: DOC_ID,
  mode: 'list',
  cachedResultName: 'SLA TRACKING SETUP',
  cachedResultUrl: `https://docs.google.com/spreadsheets/d/${DOC_ID}/edit`,
};

function sheetColumnSchema(columns, matchColumn) {
  return columns.map((col) => ({
    id: col,
    displayName: col,
    required: false,
    defaultMatch: col === matchColumn,
    display: true,
    type: 'string',
    canBeUsedToMatch: col === matchColumn,
  }));
}

function gsReadSheet1(id, name, position, executeOnce = false) {
  return {
    parameters: {
      operation: 'read',
      documentId: sheetDoc,
      sheetName: {
        __rl: true,
        value: 'gid=0',
        mode: 'list',
        cachedResultName: 'Sheet1',
      },
      options: {},
    },
    id,
    name,
    type: 'n8n-nodes-base.googleSheets',
    typeVersion: 4.7,
    position,
    ...(executeOnce ? { executeOnce: true } : {}),
  };
}

function gsReadNode(id, name, sheetName, position, executeOnce = false) {
  return {
    parameters: {
      operation: 'read',
      documentId: sheetDoc,
      sheetName: {
        __rl: true,
        value: sheetName,
        mode: 'name',
      },
      options: {},
    },
    id,
    name,
    type: 'n8n-nodes-base.googleSheets',
    typeVersion: 4.7,
    position,
    ...(executeOnce ? { executeOnce: true } : {}),
  };
}

const workflow = {
  id: 'dxGQEYLrgw5hnrEp',
  name: 'Jira SLA Tracker with Notifications',
  active: false,
  settings: {
    executionOrder: 'v1',
    binaryMode: 'separate',
    timeSavedMode: 'fixed',
    callerPolicy: 'workflowsFromSameOwner',
    availableInMCP: true,
  },
  meta: { templateCredsSetupCompleted: true },
  connections: {
    'Schedule - Check Jira Tickets': { main: [[{ node: 'Read SLA Matrix', type: 'main', index: 0 }]] },
    'Read SLA Matrix': { main: [[{ node: 'Read Final Statuses', type: 'main', index: 0 }]] },
    'Read Final Statuses': { main: [[{ node: 'Read Notification Config', type: 'main', index: 0 }]] },
    'Read Notification Config': { main: [[{ node: 'Read Status Escalation', type: 'main', index: 0 }]] },
    'Read Status Escalation': { main: [[{ node: 'Read Alert State', type: 'main', index: 0 }]] },
    'Read Alert State': { main: [[{ node: 'Read Sheet1 Tickets', type: 'main', index: 0 }]] },
    'Read Sheet1 Tickets': { main: [[{ node: 'Merge Config', type: 'main', index: 0 }]] },
    'Merge Config': { main: [[{ node: 'Fetch All Jira Issues', type: 'main', index: 0 }]] },
    'Fetch All Jira Issues': { main: [[{ node: 'Extract Issues from Response', type: 'main', index: 0 }]] },
    'Extract Issues from Response': { main: [[{ node: 'Calculate Status Flow Times', type: 'main', index: 0 }]] },
    'Calculate Status Flow Times': {
      main: [[
        { node: 'Format for Google Sheets', type: 'main', index: 0 },
        { node: 'Close Deleted Tickets', type: 'main', index: 0 },
        { node: 'Decide Alert Action', type: 'main', index: 0 },
      ]],
    },
    'Format for Google Sheets': { main: [[{ node: 'Save to Google Sheets', type: 'main', index: 0 }]] },
    'Close Deleted Tickets': { main: [[{ node: 'Save to Google Sheets', type: 'main', index: 0 }]] },
    'Decide Alert Action': {
      main: [[
        { node: 'Check SLA Breach', type: 'main', index: 0 },
        { node: 'Check Resolve Alert', type: 'main', index: 0 },
      ]],
    },
    'Check SLA Breach': { main: [[{ node: 'Build Email HTML', type: 'main', index: 0 }]] },
    'Build Email HTML': { main: [[{ node: 'Send Email Alert', type: 'main', index: 0 }]] },
    'Send Email Alert': { main: [[{ node: 'Restore Alert Payload', type: 'main', index: 0 }]] },
    'Restore Alert Payload': { main: [[{ node: 'Prepare Alert State Write', type: 'main', index: 0 }]] },
    'Prepare Alert State Write': { main: [[{ node: 'Update Alert State', type: 'main', index: 0 }]] },
    'Check Resolve Alert': { main: [[{ node: 'Prepare Alert State Write', type: 'main', index: 0 }], []] },
  },
  nodes: [
    {
      parameters: { rule: { interval: [{ field: 'minutes', minutesInterval: 2 }] } },
      id: '9f0a6745-e80e-42f5-a263-5bab08165331',
      name: 'Schedule - Check Jira Tickets',
      type: 'n8n-nodes-base.scheduleTrigger',
      typeVersion: 1.3,
      position: [-400, 496],
    },
    gsReadNode('b1a10001-0001-4000-8000-000000000001', 'Read SLA Matrix', 'SLA_Matrix', [-160, 496]),
    gsReadNode('b1a10001-0002-4000-8000-000000000002', 'Read Final Statuses', 'Final_Statuses', [80, 496], true),
    gsReadNode('b1a10001-0003-4000-8000-000000000003', 'Read Notification Config', 'Notification_Config', [320, 496], true),
    gsReadNode('b1a10001-0009-4000-8000-000000000009', 'Read Status Escalation', 'Status_Escalation', [440, 496], true),
    gsReadNode('b1a10001-0004-4000-8000-000000000004', 'Read Alert State', 'Alert_State', [560, 496], true),
    gsReadSheet1('b1a10001-0012-4000-8000-000000000012', 'Read Sheet1 Tickets', [680, 496], true),
    {
      parameters: { jsCode: readCode('merge-config.js') },
      id: 'b1a10001-0005-4000-8000-000000000005',
      name: 'Merge Config',
      type: 'n8n-nodes-base.code',
      typeVersion: 2,
      position: [800, 496],
      executeOnce: true,
    },
    {
      parameters: {
        url: 'https://assetcues26.atlassian.net/rest/api/3/search/jql',
        authentication: 'predefinedCredentialType',
        nodeCredentialType: 'jiraSoftwareCloudApi',
        sendQuery: true,
        queryParameters: {
          parameters: [
            { name: 'jql', value: '={{ $(\'Merge Config\').first().json.jql }}' },
            { name: 'fields', value: '*navigable' },
            { name: 'expand', value: 'changelog' },
            { name: 'maxResults', value: '100' },
          ],
        },
        options: {
          batching: { batch: { batchSize: 1, batchInterval: 1000 } },
          pagination: {},
        },
      },
      id: '4071dc72-54f7-466c-93cf-d84d63da15ff',
      name: 'Fetch All Jira Issues',
      type: 'n8n-nodes-base.httpRequest',
      typeVersion: 4.4,
      position: [1040, 496],
      executeOnce: true,
    },
    {
      parameters: {
        jsCode: `const items = $input.all();\nconst allIssues = [];\nfor (const item of items) {\n  const response = item.json;\n  if (response.issues && Array.isArray(response.issues)) allIssues.push(...response.issues);\n}\nreturn allIssues.map(issue => ({ json: issue }));`,
      },
      id: '11c6a4ce-bb11-40fb-b921-66ad85c4773a',
      name: 'Extract Issues from Response',
      type: 'n8n-nodes-base.code',
      typeVersion: 2,
      position: [1280, 496],
    },
    {
      parameters: { mode: 'runOnceForEachItem', jsCode: readCode('calculate-sla.js') },
      id: 'a33a30ce-1136-414c-98e6-5a055f7378ee',
      name: 'Calculate Status Flow Times',
      type: 'n8n-nodes-base.code',
      typeVersion: 2,
      position: [1520, 496],
    },
    {
      parameters: { jsCode: readCode('close-deleted-tickets.js') },
      id: 'b1a10001-0013-4000-8000-000000000013',
      name: 'Close Deleted Tickets',
      type: 'n8n-nodes-base.code',
      typeVersion: 2,
      position: [1760, 480],
      executeOnce: true,
    },
    {
      parameters: { mode: 'runOnceForEachItem', jsCode: readCode('format-for-sheets.js') },
      id: '27c51440-8958-4e06-bdc2-8dd5ab800af4',
      name: 'Format for Google Sheets',
      type: 'n8n-nodes-base.code',
      typeVersion: 2,
      position: [1760, 360],
    },
    {
      parameters: {
        operation: 'appendOrUpdate',
        documentId: sheetDoc,
        sheetName: { __rl: true, value: 'gid=0', mode: 'list', cachedResultName: 'Sheet1' },
        columns: {
          mappingMode: 'autoMapInputData',
          matchingColumns: ['Issue Key'],
          schema: sheetColumnSchema([
            'Issue Key', 'Summary', 'Priority', 'Assignee', 'Assignee Email',
            'Current Status', 'Tracking Status', 'Time in Status (Min)', 'SLA Limit (Min)', 'SLA Owner',
            'SLA Breached', 'Active Breach Summary', 'Status Flow', 'Time per Status (Min)',
            'Due Date', 'Revised Due Date', 'Effective Due Date', 'Total Flow (Min)',
            'Status Entered At', 'Created', 'Last Updated', 'Last Checked', 'Timezone',
          ], 'Issue Key'),
        },
        options: {},
      },
      id: '27a3df14-772e-45d9-8374-b931dfbb7170',
      name: 'Save to Google Sheets',
      type: 'n8n-nodes-base.googleSheets',
      typeVersion: 4.7,
      position: [2000, 360],
    },
    {
      parameters: { jsCode: readCode('decide-alert.js') },
      id: 'b1a10001-0006-4000-8000-000000000006',
      name: 'Decide Alert Action',
      type: 'n8n-nodes-base.code',
      typeVersion: 2,
      position: [1760, 640],
      executeOnce: true,
    },
    {
      parameters: {
        conditions: {
          options: { caseSensitive: true, leftValue: '', typeValidation: 'strict', version: 3 },
          conditions: [{
            id: '1',
            leftValue: '={{ $json.action }}',
            rightValue: 'send',
            operator: { type: 'string', operation: 'equals' },
          }],
          combinator: 'and',
        },
        options: {},
      },
      id: '8d099220-e983-4109-becc-4d0a35b3cd4c',
      name: 'Check SLA Breach',
      type: 'n8n-nodes-base.if',
      typeVersion: 2.3,
      position: [2000, 640],
    },
    {
      parameters: {
        conditions: {
          options: { caseSensitive: true, leftValue: '', typeValidation: 'strict', version: 3 },
          conditions: [
            {
              id: '1',
              leftValue: '={{ $json.action }}',
              rightValue: 'resolve',
              operator: { type: 'string', operation: 'equals' },
            },
            {
              id: '2',
              leftValue: '={{ $json.action }}',
              rightValue: 'close',
              operator: { type: 'string', operation: 'equals' },
            },
          ],
          combinator: 'or',
        },
        options: {},
      },
      id: 'b1a10001-0010-4000-8000-000000000010',
      name: 'Check Resolve Alert',
      type: 'n8n-nodes-base.if',
      typeVersion: 2.3,
      position: [2000, 780],
    },
    {
      parameters: { mode: 'runOnceForEachItem', jsCode: readCode('build-email-html.js') },
      id: 'b1a10001-0008-4000-8000-000000000008',
      name: 'Build Email HTML',
      type: 'n8n-nodes-base.code',
      typeVersion: 2,
      position: [2120, 640],
    },
    {
      parameters: {
        operation: 'send',
        emailType: 'html',
        sendTo: '={{ $json.sendTo }}',
        subject: '={{ $json.subjectLine }}',
        message: '={{ $json.emailHtml || "" }}',
        options: {
          appendAttribution: false,
          ccList: '={{ $json.sendCc || "" }}',
          bccList: '={{ $json.sendBcc || "" }}',
        },
      },
      id: 'a7e804fc-537a-479f-81a3-061f2c9680d0',
      name: 'Send Email Alert',
      type: 'n8n-nodes-base.gmail',
      typeVersion: 2.2,
      position: [2240, 640],
      webhookId: 'be2194dc-9a55-4ddb-a107-374446281d60',
    },
    {
      parameters: { mode: 'runOnceForEachItem', jsCode: readCode('preserve-alert-payload.js') },
      id: 'b1a10001-0011-4000-8000-000000000011',
      name: 'Restore Alert Payload',
      type: 'n8n-nodes-base.code',
      typeVersion: 2,
      position: [2360, 640],
    },
    {
      parameters: { mode: 'runOnceForEachItem', jsCode: readCode('prepare-alert-state-write.js') },
      id: 'b1a10001-0014-4000-8000-000000000014',
      name: 'Prepare Alert State Write',
      type: 'n8n-nodes-base.code',
      typeVersion: 2,
      position: [2480, 640],
    },
    {
      parameters: {
        operation: 'appendOrUpdate',
        documentId: sheetDoc,
        sheetName: { __rl: true, value: 'Alert_State', mode: 'name' },
        columns: {
          mappingMode: 'autoMapInputData',
          matchingColumns: ['Alert Key'],
          schema: sheetColumnSchema([
            'Alert Key',
            'Issue Key',
            'Breach Type',
            'Status',
            'Escalation Level',
            'SLA Limit Min',
            'Threshold Min',
            'After Breach Min',
            'First Alerted At IST',
            'Last Alerted At IST',
            'Alert Count',
            'Alert Status',
          ], 'Alert Key'),
        },
        options: {},
      },
      id: 'b1a10001-0007-4000-8000-000000000007',
      name: 'Update Alert State',
      type: 'n8n-nodes-base.googleSheets',
      typeVersion: 4.7,
      position: [2600, 640],
    },
  ],
};

const outPath = path.join(__dirname, '..', 'jira-sla-tracker-with-notifications.json');
fs.writeFileSync(outPath, JSON.stringify(workflow, null, 2));
console.log('Workflow written to', outPath);
console.log('Nodes:', workflow.nodes.length);
