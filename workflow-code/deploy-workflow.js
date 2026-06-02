const fs = require('fs');
const path = require('path');
const https = require('https');

const TOKEN = process.env.N8N_MCP_TOKEN;
if (!TOKEN) {
  console.error('Missing N8N_MCP_TOKEN. Copy .env.example to .env and set your n8n MCP token.');
  process.exit(1);
}
const WORKFLOW_ID = 'dxGQEYLrgw5hnrEp';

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

function escapeForTemplate(str) {
  return str.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
}

function nodeToSdk(n) {
  const params = JSON.stringify(n.parameters, null, 2);
  const execOnce = n.executeOnce ? ',\n    executeOnce: true' : '';
  return `const ${toVar(n.name)} = node({
  type: '${n.type}',
  version: ${n.typeVersion},
  config: {
    name: ${JSON.stringify(n.name)},
    parameters: ${params}${n.webhookId ? `,\n    webhookId: ${JSON.stringify(n.webhookId)}` : ''}${execOnce}
  }
});`;
}

function toVar(name) {
  return name.replace(/[^a-zA-Z0-9]/g, '_').replace(/^(\d)/, 'n$1');
}

async function main() {
  require('./build-workflow.js');
  const wf = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'jira-sla-tracker-with-notifications.json'), 'utf8'));

  const nodeVars = {};
  wf.nodes.forEach((n) => { nodeVars[n.name] = toVar(n.name); });

  const nodeDefs = wf.nodes.map(nodeToSdk).join('\n\n');

  const chain = [];
  const conns = wf.connections;
  function follow(from) {
    const next = conns[from]?.main?.[0]?.[0]?.node;
    if (next && !chain.includes(next)) {
      chain.push(next);
      follow(next);
    }
  }
  chain.push(wf.nodes.find(n => n.type.includes('scheduleTrigger')).name);
  follow(chain[0]);

  // Build .to() chain for main path + branches manually
  let workflowChain = `export default workflow('${WORKFLOW_ID}', ${JSON.stringify(wf.name)})\n  .add(${nodeVars['Schedule - Check Jira Tickets']})`;

  const appendTo = (from, to) => {
    workflowChain += `\n  .add(${nodeVars[from]})\n  .to(${nodeVars[to]})`;
  };

  workflowChain += `\n  .to(${nodeVars['Read SLA Matrix']})`;
  workflowChain += `\n  .to(${nodeVars['Read Final Statuses']})`;
  workflowChain += `\n  .to(${nodeVars['Read Notification Config']})`;
  workflowChain += `\n  .to(${nodeVars['Read Status Escalation']})`;
  workflowChain += `\n  .to(${nodeVars['Read Alert State']})`;
  workflowChain += `\n  .to(${nodeVars['Read Sheet1 Tickets']})`;
  workflowChain += `\n  .to(${nodeVars['Merge Config']})`;
  workflowChain += `\n  .to(${nodeVars['Fetch All Jira Issues']})`;
  workflowChain += `\n  .to(${nodeVars['Extract Issues from Response']})`;
  workflowChain += `\n  .to(${nodeVars['Calculate Status Flow Times']})`;
  workflowChain += `\n  .to(${nodeVars['Format for Google Sheets']})`;
  workflowChain += `\n  .to(${nodeVars['Save to Google Sheets']})`;
  workflowChain += `\n  .add(${nodeVars['Calculate Status Flow Times']})`;
  workflowChain += `\n  .to(${nodeVars['Close Deleted Tickets']})`;
  workflowChain += `\n  .to(${nodeVars['Save to Google Sheets']})`;

  // Alert branch from Calculate
  workflowChain += `\n  .add(${nodeVars['Calculate Status Flow Times']})`;
  workflowChain += `\n  .to(${nodeVars['Decide Alert Action']})`;
  workflowChain += `\n  .to(${nodeVars['Check SLA Breach']})`;
  workflowChain += `\n  .to(${nodeVars['Build Email HTML']})`;
  workflowChain += `\n  .to(${nodeVars['Send Email Alert']})`;
  workflowChain += `\n  .to(${nodeVars['Restore Alert Payload']})`;
  workflowChain += `\n  .to(${nodeVars['Prepare Alert State Write']})`;
  workflowChain += `\n  .to(${nodeVars['Update Alert State']})`;
  workflowChain += `\n  .add(${nodeVars['Decide Alert Action']})`;
  workflowChain += `\n  .to(${nodeVars['Check Resolve Alert']})`;
  workflowChain += `\n  .to(${nodeVars['Prepare Alert State Write']})`;
  workflowChain += `\n  .to(${nodeVars['Update Alert State']});`;

  const sdkCode = `import { workflow, node, trigger, ifElse, expr } from '@n8n/workflow-sdk';

${nodeDefs}

${workflowChain}
`;

  fs.writeFileSync(path.join(__dirname, 'workflow-sdk.js'), sdkCode);
  console.log('SDK code written, validating...');

  const validation = await mcpCall('validate_workflow', { code: sdkCode });
  const valText = validation.result?.content?.[0]?.text || JSON.stringify(validation);
  console.log('Validation:', valText.slice(0, 2000));

  if (valText.includes('"valid":false') || valText.includes('error')) {
    if (!valText.includes('"valid":true')) {
      console.error('Validation failed');
      process.exit(1);
    }
  }

  const maxAttempts = 12;
  let updateText = '';
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const update = await mcpCall('update_workflow', {
      workflowId: WORKFLOW_ID,
      code: sdkCode,
      description: 'Jira DEMO SLA tracker with deduplicated email alerts, historical breach detection, and Google Sheets config.',
    });
    updateText = update.result?.content?.[0]?.text || JSON.stringify(update);
    if (!updateText.includes('"error"') && !updateText.toLowerCase().includes('cannot modify')) {
      console.log('Update result:', updateText.slice(0, 500));
      break;
    }
    if (attempt === maxAttempts) {
      console.log('Update result:', updateText.slice(0, 3000));
      console.error('\nDeploy failed. Close the workflow in the n8n editor, then run deploy again.');
      process.exit(1);
    }
    console.log(`Workflow locked in n8n editor (attempt ${attempt}/${maxAttempts}). Retrying in 10s...`);
    await new Promise((r) => setTimeout(r, 10000));
  }

  const verify = await mcpCall('get_workflow_details', { workflowId: WORKFLOW_ID });
  const verifyText = verify.result?.content?.[0]?.text || '';
  if (!verifyText.includes('Build Email HTML') || !verifyText.includes('emailHtml')) {
    console.error('\nDeploy ran but Build Email HTML node was not found on n8n. Close the editor tab and redeploy.');
    process.exit(1);
  }
  console.log('\nDeploy OK — sheet-driven email themes confirmed on n8n.');
}

main().catch((e) => { console.error(e); process.exit(1); });
