## 2025-02-17 - Missing Custom Security Headers Middleware
**Vulnerability:** The application was missing standard HTTP security headers (HSTS, X-Content-Type-Options, etc.) because the custom middleware `src/middleware/securityHeaders.js` referenced in memory/documentation was physically missing from the codebase.
**Learning:** Reliance on custom middleware without automated checks or dependency management (like `helmet`) can lead to silent security failures if files are deleted or not committed. The project avoids `helmet` to maintain control, but this fragility is a risk.
**Prevention:** Added the missing middleware and a verification script `test-security-headers.js` to the repository. Future deployments should run this verification script as part of the pipeline.
