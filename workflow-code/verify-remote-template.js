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
        resolve(JSON.parse(match[1]));
      });
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function main() {
  const search = await mcpCall('search_workflows', { query: 'Jira SLA', limit: 5 });
  console.log('Search:', search.result?.content?.[0]?.text?.slice(0, 500));

  const details = await mcpCall('get_workflow_details', { workflowId: WORKFLOW_ID });
  const text = details.result?.content?.[0]?.text || JSON.stringify(details);
  console.log('Has eef2f6 (light):', text.includes('eef2f6'));
  console.log('Has 09090b (dark):', text.includes('09090b'));
  console.log('Has All times in IST:', text.includes('All times in IST'));
  console.log('Has IST timezone (old):', text.includes('IST timezone'));
  console.log('Details snippet:', text.slice(0, 400));
}

main().catch((e) => { console.error(e); process.exit(1); });
