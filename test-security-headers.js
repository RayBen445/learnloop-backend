import { spawn } from 'child_process';
import http from 'http';

const PORT = 3001;
const TIMEOUT = 10000;

console.log(`Starting server on port ${PORT}...`);

const server = spawn('node', ['server.js'], {
  env: {
    ...process.env,
    PORT: PORT.toString(),
    DATABASE_URL: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/learnloop'
  },
  stdio: ['ignore', 'pipe', 'pipe']
});

let serverReady = false;

server.stdout.on('data', (data) => {
  const output = data.toString();
  // console.log(`[Server]: ${output}`);
  if (output.includes(`LearnLoop Backend running on port ${PORT}`)) {
    serverReady = true;
    console.log('Server is ready. Checking headers...');
    checkHeaders();
  }
});

server.stderr.on('data', (data) => {
  console.error(`[Server Error]: ${data}`);
});

function checkHeaders() {
  const req = http.get(`http://localhost:${PORT}/health`, (res) => {
    const headers = res.headers;
    console.log('Received Headers:', headers);

    const requiredHeaders = [
      'strict-transport-security',
      'x-content-type-options',
      'x-frame-options',
      'x-xss-protection',
      'referrer-policy',
      'content-security-policy'
    ];

    const missingHeaders = requiredHeaders.filter(h => !headers[h]);

    if (headers['x-powered-by']) {
        console.error('FAIL: X-Powered-By header is present (should be disabled)');
    } else {
        console.log('PASS: X-Powered-By header is absent');
    }

    if (missingHeaders.length > 0) {
      console.error('FAIL: Missing security headers:', missingHeaders.join(', '));
      shutdown(1);
    } else {
      console.log('PASS: All required security headers present');
      shutdown(0);
    }
  });

  req.on('error', (e) => {
    console.error(`Request error: ${e.message}`);
    shutdown(1);
  });
}

function shutdown(code) {
  server.kill();
  process.exit(code);
}

// Timeout
setTimeout(() => {
  if (!serverReady) {
    console.error('Timeout waiting for server to start');
    shutdown(1);
  }
}, TIMEOUT);
