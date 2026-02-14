/**
 * Security Headers Verification Script
 *
 * Verifies that the server is returning the expected security headers.
 * Requires the server to be running on http://localhost:3000
 */

async function runTests() {
  const API_URL = 'http://localhost:3000';

  console.log('🛡️  Testing Security Headers...\n');

  try {
    // Check if server is reachable
    try {
      await fetch(`${API_URL}/health`);
    } catch (e) {
      console.error('❌ Server is not running at http://localhost:3000');
      console.log('   Please run `npm start` or `node server.js` in a separate terminal.');
      process.exit(1);
    }

    const response = await fetch(`${API_URL}/health`);
    const headers = response.headers;

    let allPassed = true;

    // Helper to check header
    const checkHeader = (name, expectedValue, exact = true) => {
      const value = headers.get(name);
      if (!value) {
        console.error(`❌ Missing header: ${name}`);
        allPassed = false;
        return;
      }

      if (exact) {
        if (value === expectedValue) {
          console.log(`✅ ${name}: ${value}`);
        } else {
          console.error(`❌ Invalid ${name}: expected "${expectedValue}", got "${value}"`);
          allPassed = false;
        }
      } else {
        if (value.includes(expectedValue)) {
          console.log(`✅ ${name} (contains): ${expectedValue}`);
        } else {
          console.error(`❌ Invalid ${name}: expected to include "${expectedValue}", got "${value}"`);
          allPassed = false;
        }
      }
    };

    // Helper to ensure header is absent
    const checkAbsent = (name) => {
      if (headers.has(name)) {
        console.error(`❌ Header should be absent: ${name}`);
        allPassed = false;
      } else {
        console.log(`✅ ${name} is absent`);
      }
    };

    // Assertions
    checkHeader('X-Frame-Options', 'DENY');
    checkHeader('X-Content-Type-Options', 'nosniff');
    checkHeader('X-XSS-Protection', '1; mode=block');
    checkHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
    checkHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    checkHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');

    // CSP check
    const expectedCSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://*.vercel.app;";
    checkHeader('Content-Security-Policy', expectedCSP);

    checkAbsent('X-Powered-By');

    if (allPassed) {
      console.log('\n✅ All security headers verified successfully!');
      process.exit(0);
    } else {
      console.error('\n❌ Security verification failed.');
      process.exit(1);
    }

  } catch (error) {
    console.error('Test execution error:', error);
    process.exit(1);
  }
}

runTests();
