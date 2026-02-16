## 2026-02-16 - Missing Security Headers
**Vulnerability:** The application was serving responses without any security headers (CSP, HSTS, X-Frame-Options, etc.), exposing it to clickjacking, MIME sniffing, and MITM downgrade attacks.
**Learning:** Security headers were overlooked in earlier phases, likely due to a focus on feature development (Phase 9 completed) without a dedicated security hardening phase or automated security checks.
**Prevention:** Implement a standard `securityHeaders` middleware early in the project lifecycle or use libraries like `helmet` by default. Add automated tests (like `test-security-headers.js`) to verify their presence.
