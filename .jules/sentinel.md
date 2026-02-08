## 2026-02-08 - Missing Security Headers
**Vulnerability:** The application was missing critical security headers (HSTS, CSP, X-Frame-Options, X-Content-Type-Options) and exposed the server technology via `X-Powered-By`.
**Learning:** Middleware order in Express is critical. Security headers must be applied *before* any route definitions (including `/health`) to ensure they are present on all responses. Simply adding middleware at the end or after some routes leaves those routes unprotected.
**Prevention:** Use a dedicated security middleware applied immediately after `app.set('trust proxy')` and before any routes or static file serving.
