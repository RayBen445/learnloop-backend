/**
 * Security Headers Middleware
 *
 * Sets various HTTP headers to enhance security.
 * Replaces helmet for a lighter dependency footprint.
 */

export function securityHeaders(req, res, next) {
  // Prevent browsers from sniffing the MIME type
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // Prevent clickjacking
  res.setHeader('X-Frame-Options', 'DENY');

  // Enable XSS filtering in browsers
  res.setHeader('X-XSS-Protection', '1; mode=block');

  // Strict Transport Security (HSTS)
  // 1 year (31536000 seconds), include subdomains, preload
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');

  // Referrer Policy
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Content Security Policy (CSP)
  // Allow scripts from self only, allow styles from self and inline (for now)
  // This might need adjustment based on frontend requirements
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests;");

  // Remove X-Powered-By header (redundant if app.disable('x-powered-by') is used, but safe to keep)
  res.removeHeader('X-Powered-By');

  next();
}
