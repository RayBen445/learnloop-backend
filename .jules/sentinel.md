## 2026-02-13 - Missing Security Headers
**Vulnerability:** Application was completely missing standard security headers (HSTS, CSP, X-Frame-Options, etc.) despite comprehensive documentation implying security maturity.
**Learning:** Documentation and "Security Summary" files can drift from reality or be misleading. The repository contained a `SECURITY_SUMMARY.md` that claimed "All security requirements met" but missed basic HTTP hardening.
**Prevention:** Implement automated tests (like `test-security-headers.js`) that run as part of the CI/CD pipeline to verify security controls are actually active in the running application, rather than relying on documentation.
