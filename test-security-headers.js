/**
 * Security Headers Test Script
 *
 * Verifies that the server returns the expected security headers.
 * This ensures the securityHeaders middleware is working correctly.
 */

// Load .env file only in local development
if (process.env.NODE_ENV !== 'production') {
  await import('dotenv/config').catch(() => {
    // dotenv not available, using system environment variables
  });
}

const API_URL = `http://localhost:${process.env.PORT || 3000}`;

function log(message, data = '') {
  console.log(`${message}${data ? '\n' + JSON.stringify(data, null, 2) : ''}`);
}

function logError(message) {
  console.error(`❌ ${message}`);
}

function logSuccess(message) {
  console.log(`✅ ${message}`);
}

async function testSecurityHeaders() {
  console.log('🛡️  Testing Security Headers...\n');
  console.log('='.repeat(50));

  try {
    // Check if server is running
    try {
      const healthCheck = await fetch(`${API_URL}/health`);
      if (!healthCheck.ok) {
        throw new Error(`Server returned ${healthCheck.status}`);
      }
    } catch (error) {
      console.error('❌ Cannot connect to server');
      console.log('\nPlease start the server first: npm start');
      process.exit(1);
    }

    const response = await fetch(`${API_URL}/health`);
    const headers = response.headers;

    let allPassed = true;

    // Define expected headers and their (partial) values
    const expectedHeaders = [
      { name: 'strict-transport-security', value: 'max-age=31536000; includeSubDomains; preload' },
      { name: 'x-content-type-options', value: 'nosniff' },
      { name: 'x-frame-options', value: 'DENY' },
      { name: 'x-xss-protection', value: '1; mode=block' },
      { name: 'referrer-policy', value: 'strict-origin-when-cross-origin' },
      { name: 'content-security-policy', value: "default-src 'self'" }, // Checking start of value
      { name: 'permissions-policy', value: 'geolocation=()' } // Checking start of value
    ];

    // Check each expected header
    for (const expected of expectedHeaders) {
      const actualValue = headers.get(expected.name);

      if (!actualValue) {
        logError(`Missing header: ${expected.name}`);
        allPassed = false;
      } else if (!actualValue.includes(expected.value)) {
        logError(`Incorrect value for ${expected.name}`);
        console.log(`   Expected to include: ${expected.value}`);
        console.log(`   Actual: ${actualValue}`);
        allPassed = false;
      } else {
        logSuccess(`Header present: ${expected.name}`);
      }
    }

    // Check for banned headers
    const bannedHeaders = [
      'x-powered-by'
    ];

    for (const banned of bannedHeaders) {
      if (headers.has(banned)) {
        logError(`Banned header present: ${banned}`);
        console.log(`   Value: ${headers.get(banned)}`);
        allPassed = false;
      } else {
        logSuccess(`Banned header absent: ${banned}`);
      }
    }

    console.log('\n' + '='.repeat(50));
    if (allPassed) {
      console.log('\n✅ All security header tests passed!\n');
    } else {
      console.log('\n❌ Some security header tests failed.\n');
      process.exit(1);
    }

  } catch (error) {
    logError(`Test error: ${error.message}`);
    process.exit(1);
  }
}

testSecurityHeaders();
