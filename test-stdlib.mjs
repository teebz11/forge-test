#!/usr/bin/env node

import { spawn } from 'child_process';

// Test exact command from mcp.json
console.log('🔍 Testing: EXACT command from mcp.json\n');

const enforcer = spawn('cmd', [
  '/c',
  'cd /d C:\\Users\\Tibz\\Documents\\forge-mcp-servers\\enforcer-mcp && node dist\\index.js'
], {
  stdio: ['pipe', 'pipe', 'pipe']
});

let response = '';
let error = '';
let hasOutput = false;

enforcer.stdout.on('data', (data) => {
  response += data.toString();
  if (!hasOutput) {
    console.log('✅ STDOUT (first 200 chars):', data.toString().substring(0, 200));
    hasOutput = true;
  }
});

enforcer.stderr.on('data', (data) => {
  error += data.toString();
  console.log('❌ STDERR:', data.toString().substring(0, 200));
});

enforcer.on('error', (err) => {
  console.error('❌ SPAWN ERROR:', err);
});

setTimeout(() => {
  console.log('\n📤 Sending MCP tools/list request...');
  const request = JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'tools/list',
    params: {}
  });
  enforcer.stdin.write(request + '\n');

  setTimeout(() => {
    enforcer.kill();

    console.log('\n📊 Results:');
    console.log('Response length:', response.length);
    console.log('Error length:', error.length);

    if (response.includes('"name":')) {
      console.log('✅ GOT VALID MCP RESPONSE!');
      const match = response.match(/"name":\s*"([^"]+)"/);
      if (match) {
        console.log('   First tool found:', match[1]);
      }
    } else if (error.includes('▒') && error.includes('ENFORCER')) {
      console.log('✅ SERVER STARTED (stderr output seen)');
    } else {
      console.log('❌ NO VALID MCP RESPONSE');
    }
  }, 3000);
}, 1000);
