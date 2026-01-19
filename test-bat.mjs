#!/usr/bin/env node

import { spawn } from 'child_process';

console.log('🔍 Testing NEW approach: Batch file wrapper\n');

const enforcer = spawn('C:\\Users\\Tibz\\Documents\\forge-mcp-servers\\enforcer-mcp\\inspector.bat', [], {
  stdio: ['pipe', 'pipe', 'pipe']
});

let response = '';

enforcer.stdout.on('data', (data) => {
  response += data.toString();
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
      console.log('✅ BATCH FILE APPROACH WORKS!');
    } else {
      console.log('❌ BATCH FILE APPROACH FAILS');
    }
  }, 2000);
}, 500);

enforcer.on('error', (err) => {
  console.error('❌ Error:', err);
});
