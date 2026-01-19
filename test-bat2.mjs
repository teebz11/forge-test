#!/usr/bin/env node

import { spawn } from 'child_process';

console.log('🔍 Testing with escaped path:\n');

const enforcer = spawn('C:\\Users\\Tibz\\Documents\\forge-mcp-servers\\enforcer-mcp\\inspector.bat', [], {
  stdio: ['pipe', 'pipe', 'pipe']
});

let response = '';
let hasOutput = false;

enforcer.stdout.on('data', (data) => {
  response += data.toString();
  if (!hasOutput) {
    console.log('✅ STDOUT (first 200 chars):', data.toString().substring(0, 200));
    hasOutput = true;
  }
});

setTimeout(() => {
  const request = JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'tools/list',
    params: {}
  });
  enforcer.stdin.write(request + '\n');

  setTimeout(() => {
    enforcer.kill();
    console.log('Response length:', response.length);
    if (response.includes('"name":"enforcer_start"')) {
      console.log('✅ BATCH FILE WORKS!');
    } else if (response.length > 0) {
      console.log('Got output (unexpected):', response.substring(0, 200));
    } else {
      console.log('❌ NO RESPONSE FROM SERVER');
    }
  }, 3000);
}, 500);

enforcer.on('error', (err) => {
  console.error('❌ Spawn error:', err);
});
