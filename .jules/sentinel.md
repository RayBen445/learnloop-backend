## 2024-05-22 - Custom Security Headers Middleware
**Vulnerability:** Missing HTTP security headers (HSTS, CSP, X-Frame-Options, etc.) left the application exposed to clickjacking, MIME sniffing, and XSS.
**Learning:** The project avoids `helmet` to minimize dependencies. A custom middleware `src/middleware/securityHeaders.js` provides a clean, dependency-free solution.
**Prevention:** Use the `securityHeaders` middleware on all Express apps in this monorepo.
