## 2024-05-23 - Missing Security Headers
**Vulnerability:** The application was missing standard security headers (HSTS, CSP, etc.) and exposed `X-Powered-By`.
**Learning:** Security middleware was assumed to be present based on outdated documentation/memory but was physically missing.
**Prevention:** Always verify the existence of security controls in the codebase rather than relying on documentation. Use automated tests (`test-security-headers.js`) to enforce presence.
