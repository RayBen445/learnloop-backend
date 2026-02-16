/**
 * Security Headers Middleware
 *
 * Adds essential security headers to all responses to protect against common vulnerabilities.
 *
 * Headers added:
 * - Content-Security-Policy: Restricts sources for content (scripts, styles, etc.)
 * - X-Content-Type-Options: Prevents MIME-sniffing
 * - X-Frame-Options: Prevents clickjacking
 * - Strict-Transport-Security: Enforces HTTPS
 * - Referrer-Policy: Controls referrer information
 */

export const securityHeaders = (req, res, next) => {
  // Content Security Policy
  // Restrict all content sources to 'none' by default for API.
  // This is a strict policy suitable for a pure API backend.
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'none'; frame-ancestors 'none'"
  );

  // Prevent MIME-sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // Prevent clickjacking
  res.setHeader('X-Frame-Options', 'DENY');

  // Enforce HTTPS (HSTS)
  // max-age=31536000 (1 year), includeSubDomains
  res.setHeader(
    'Strict-Transport-Security',
    'max-age=31536000; includeSubDomains'
  );

  // Control Referrer Information
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  next();
};
