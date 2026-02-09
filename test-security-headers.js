/**
 * Verification Script for Security Headers
 *
 * Spawns the server and checks if security headers are present.
 */

import { spawn } from 'child_process';
import { setTimeout } from 'timers/promises';

const PORT = 3001;
const HEALTH_URL = `http://localhost:${PORT}/health`;

async function verifyHeaders() {
  console.log('🚀 Starting server for verification...');

  // Spawn the server process
  const server = spawn('node', ['server.js'], {
    env: { ...process.env, PORT: PORT.toString(), NODE_ENV: 'production' },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  let serverStarted = false;

  // Monitor server output
  server.stdout.on('data', (data) => {
    const output = data.toString();
    // console.log(`[Server]: ${output.trim()}`);
    if (output.includes(`running on port ${PORT}`)) {
      serverStarted = true;
    }
  });

  server.stderr.on('data', (data) => {
    console.error(`[Server Error]: ${data.toString().trim()}`);
  });

  try {
    // Wait for server to start
    console.log('⏳ Waiting for server to start...');
    for (let i = 0; i < 20; i++) {
      if (serverStarted) break;
      await setTimeout(500);
    }

    if (!serverStarted) {
      throw new Error('Server failed to start within 10 seconds');
    }

    console.log('✅ Server started. Checking headers...');

    // Make request
    const response = await fetch(HEALTH_URL);

    if (!response.ok) {
      throw new Error(`Health check failed with status: ${response.status}`);
    }

    const headers = response.headers;

    // Expected headers
    const expectedHeaders = {
      'strict-transport-security': 'max-age=31536000; includeSubDomains; preload',
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'DENY',
      'x-xss-protection': '1; mode=block',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'content-security-policy': "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https:;"
    };

    let allPassed = true;

    // Check presence and value of security headers
    for (const [header, expectedValue] of Object.entries(expectedHeaders)) {
      const actualValue = headers.get(header);
      if (actualValue === expectedValue) {
        console.log(`✅ ${header}: Present and correct`);
      } else {
        console.error(`❌ ${header}: Expected "${expectedValue}", got "${actualValue}"`);
        allPassed = false;
      }
    }

    // Check X-Powered-By (should be missing)
    if (headers.has('x-powered-by')) {
      console.error(`❌ x-powered-by: Should NOT be present, but found "${headers.get('x-powered-by')}"`);
      allPassed = false;
    } else {
      console.log(`✅ x-powered-by: Not present (Correct)`);
    }

    if (allPassed) {
      console.log('\n✨ All security checks passed!');
      process.exitCode = 0;
    } else {
      console.error('\n💥 Some security checks failed.');
      process.exitCode = 1;
    }

  } catch (error) {
    console.error('Test failed:', error.message);
    process.exitCode = 1;
  } finally {
    console.log('🛑 Stopping server...');
    server.kill();
  }
}

verifyHeaders();
