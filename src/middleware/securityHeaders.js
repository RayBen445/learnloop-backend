/**
 * Security Headers Middleware
 *
 * Sets standard security headers to protect the application from common vulnerabilities.
 * Enforces HSTS, CSP, X-Frame-Options, X-Content-Type-Options, etc.
 */

const securityHeaders = (req, res, next) => {
  // Strict Transport Security (HSTS)
  // Enforce HTTPS for 1 year, include subdomains, and allow preload
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');

  // Content Security Policy (CSP)
  // Restrict sources for scripts, styles, images, etc.
  // Note: 'unsafe-inline' for styles is currently allowed for frontend integration compatibility
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://*.vercel.app;");

  // X-Content-Type-Options
  // Prevent MIME type sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // X-Frame-Options
  // Prevent clickjacking by denying framing
  res.setHeader('X-Frame-Options', 'DENY');

  // X-XSS-Protection
  // Enable browser XSS filtering
  res.setHeader('X-XSS-Protection', '1; mode=block');

  // Referrer Policy
  // Control information sent in Referer header
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Permissions Policy (formerly Feature Policy)
  // Disable sensitive features that aren't used
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');

  next();
};

export default securityHeaders;
