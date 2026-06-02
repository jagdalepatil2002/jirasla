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

function parseToolResult(res) {
  const text = res.result?.content?.[0]?.text;
  if (!text) throw new Error('No tool text: ' + JSON.stringify(res).slice(0, 500));
  return JSON.parse(text);
}

(async () => {
  const search = parseToolResult(await mcpCall('search_executions', {
    workflowId: WORKFLOW_ID,
    status: ['success'],
    limit: 5,
  }));
  console.log('Recent executions:', search.data?.map((e) => `${e.id} @ ${e.startedAt}`));

  const execId = search.data?.[0]?.id;
  if (!execId) {
    console.log('No executions found');
    return;
  }

  const ex = parseToolResult(await mcpCall('get_execution', {
    workflowId: WORKFLOW_ID,
    executionId: execId,
    includeData: true,
    nodeNames: ['Decide Alert Action', 'Merge Config', 'Read Status Escalation'],
  }));

  const run = ex.data?.resultData?.runData || {};
  const decideItems = run['Decide Alert Action']?.[0]?.data?.main?.[0] || [];
  const sends = decideItems.filter((i) => i.json?.action === 'send');
  console.log('\nSend actions:');
  for (const s of sends) {
    console.log(JSON.stringify({
      subject: s.json.subjectLine,
      sendTo: s.json.sendTo,
      sendCc: s.json.sendCc,
      sendBcc: s.json.sendBcc,
      level: s.json.escalationLevel,
      status: s.json.breachStatus,
    }, null, 2));
  }

  const map = run['Merge Config']?.[0]?.data?.main?.[0]?.[0]?.json?.statusEscalationMap;
  console.log('\nstatusEscalationMap[rca discovery]:', JSON.stringify(map?.['rca discovery'], null, 2));

  const escItems = run['Read Status Escalation']?.[0]?.data?.main?.[0] || [];
  const rca = escItems.find((i) => String(i.json.Status || i.json.status || '').toLowerCase() === 'rca discovery');
  console.log('\nRaw RCA Discovery row from sheet:');
  console.log(rca?.json || 'NOT FOUND');
})().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
