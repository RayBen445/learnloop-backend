import { spawn } from 'child_process';
import http from 'http';

// Config
const PORT = 3001; // Use a different port for testing

// Start the server
const serverProcess = spawn('node', ['server.js'], {
  env: { ...process.env, PORT, NODE_ENV: 'test' },
  stdio: 'pipe'
});

let output = '';
serverProcess.stdout.on('data', (data) => {
  output += data.toString();
  // console.log(data.toString()); // debug
  if (data.toString().includes(`Backend running on port ${PORT}`)) {
    checkHeaders();
  }
});

serverProcess.stderr.on('data', (data) => {
  // Ignore deprecation warnings etc unless they are errors
  const str = data.toString();
  if (str.toLowerCase().includes('error') && !str.includes('DeprecationWarning')) {
    console.error(str);
  }
});

function checkHeaders() {
  const req = http.get(`http://localhost:${PORT}/health`, (res) => {
    console.log('Status Code:', res.statusCode);
    console.log('Headers:', JSON.stringify(res.headers, null, 2));

    const headers = res.headers;
    let errors = [];

    if (headers['x-powered-by']) errors.push('X-Powered-By should be removed');
    if (headers['x-frame-options'] !== 'SAMEORIGIN') errors.push('X-Frame-Options missing or incorrect');
    if (headers['x-content-type-options'] !== 'nosniff') errors.push('X-Content-Type-Options missing or incorrect');
    if (!headers['strict-transport-security']) errors.push('HSTS missing');
    if (!headers['content-security-policy']) errors.push('CSP missing');

    if (errors.length > 0) {
      console.error('❌ Security Headers Test FAILED');
      errors.forEach(e => console.error(`- ${e}`));
      process.exit(1);
    } else {
      console.log('✅ Security Headers Test PASSED');
      process.exit(0);
    }
  });

  req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
    process.exit(1);
  });
}

// Timeout
setTimeout(() => {
  console.error('Timeout waiting for server to start');
  serverProcess.kill();
  process.exit(1);
}, 10000);

// Cleanup on exit
process.on('exit', () => {
  serverProcess.kill();
});
