/**
 * Security Headers Test Script
 *
 * Verifies that the application returns the expected security headers.
 * Assumes the server is running on http://localhost:3000.
 */

const API_URL = process.env.API_URL || 'http://localhost:3000';

async function testSecurityHeaders() {
  console.log('🛡️  Testing Security Headers...\n');

  try {
    // Make a request to the health endpoint
    const response = await fetch(`${API_URL}/health`);

    if (!response.ok) {
      console.error(`❌ Server returned ${response.status} ${response.statusText}`);
      process.exit(1);
    }

    const headers = response.headers;
    let allPassed = true;

    // Define expected headers and their (partial) values
    const expectedHeaders = {
      'content-security-policy': "default-src 'self'",
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'DENY',
      'x-xss-protection': '1; mode=block',
      'strict-transport-security': 'max-age=31536000',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'permissions-policy': 'geolocation=()'
    };

    // Check presence and value of expected headers
    for (const [header, expectedValue] of Object.entries(expectedHeaders)) {
      const value = headers.get(header);
      if (!value) {
        console.error(`❌ Missing header: ${header}`);
        allPassed = false;
      } else if (!value.includes(expectedValue)) {
        console.error(`❌ Invalid header value for ${header}`);
        console.error(`   Expected to include: ${expectedValue}`);
        console.error(`   Actual: ${value}`);
        allPassed = false;
      } else {
        console.log(`✅ ${header} is present and valid`);
      }
    }

    // Check for absence of X-Powered-By
    if (headers.has('x-powered-by')) {
      console.error('❌ X-Powered-By header is present (should be removed)');
      allPassed = false;
    } else {
      console.log('✅ X-Powered-By header is removed');
    }

    if (allPassed) {
      console.log('\n✨ All security headers verified successfully!');
    } else {
      console.error('\n❌ Security headers verification failed.');
      process.exit(1);
    }

  } catch (error) {
    console.error('❌ Error connecting to server:', error.message);
    console.log('Please ensure the server is running on port 3000.');
    process.exit(1);
  }
}

testSecurityHeaders();
