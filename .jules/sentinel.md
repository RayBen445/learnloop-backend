# SENTINEL'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2025-02-14 - Timing Attack in Authentication
**Vulnerability:** User enumeration via timing attack in login endpoint. The application returned early when a user was not found, creating a significant timing difference compared to when a user was found (due to `bcrypt.compare`).
**Learning:** Even with generic error messages ("Invalid email or password"), timing side-channels can reveal sensitive information (valid email addresses).
**Prevention:** Always perform a constant-time comparison (e.g., against a dummy hash) regardless of whether the user exists or not.
