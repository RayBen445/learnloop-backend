import http from 'http';

const requiredHeaders = {
  'content-security-policy': "default-src 'none'; frame-ancestors 'none'",
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'referrer-policy': 'strict-origin-when-cross-origin'
};

function checkHeaders() {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/health',
    method: 'GET',
  };

  const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    console.log(`HEADERS: ${JSON.stringify(res.headers, null, 2)}`);

    let failed = false;

    // Check for missing or incorrect headers
    for (const [header, expectedValue] of Object.entries(requiredHeaders)) {
      const actualValue = res.headers[header];
      if (!actualValue) {
        console.error(`❌ FAIL: Missing header: ${header}`);
        failed = true;
      } else if (actualValue !== expectedValue) {
        // Allow for minor spacing differences if needed, but exact match is safer
        console.error(`❌ FAIL: Header mismatch for ${header}. Expected "${expectedValue}", got "${actualValue}"`);
        failed = true;
      }
    }

    // Check for unwanted header
    if (res.headers['x-powered-by']) {
      console.error('❌ FAIL: X-Powered-By header is present (should be removed)');
      failed = true;
    }

    if (failed) {
      console.error('❌ FAIL: Security check failed');
      process.exit(1);
    } else {
      console.log('✅ PASS: All security headers verified');
      process.exit(0);
    }
  });

  req.on('error', (e) => {
    console.error(`❌ FAIL: Request error: ${e.message}`);
    process.exit(1);
  });

  req.end();
}

// Poll for server availability
async function waitForServer() {
  console.log('Waiting for server...');
  for (let i = 0; i < 30; i++) {
    try {
      await new Promise((resolve, reject) => {
        const req = http.get('http://localhost:3000/health', (res) => {
          if (res.statusCode === 200) resolve();
          else reject(new Error(`Status ${res.statusCode}`));
        });
        req.on('error', reject);
      });
      console.log('Server is up!');
      checkHeaders();
      return;
    } catch (e) {
      // console.log('Retrying...');
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  console.error('❌ FAIL: Server did not start in time');
  process.exit(1);
}

waitForServer();
