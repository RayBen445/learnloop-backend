/**
 * Security Headers Middleware
 *
 * Sets HTTP headers to secure the application.
 * Replaces helmet dependency to avoid extra overhead and maintain explicit control.
 */

export default function securityHeaders(req, res, next) {
  // HSTS - 1 year (31536000 seconds)
  // Ensures browsers always use HTTPS for future requests
  // preload: Allows domain to be included in browser HSTS preload list
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');

  // Prevent MIME sniffing
  // Forces browsers to trust the Content-Type header
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // Prevent clickjacking
  // Denies rendering in a <frame>, <iframe>, <embed> or <object>
  res.setHeader('X-Frame-Options', 'DENY');

  // XSS Protection
  // Enables XSS filtering in browsers that support it (legacy mainly)
  res.setHeader('X-XSS-Protection', '1; mode=block');

  // Referrer Policy
  // Controls how much referrer information is sent with requests
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Content Security Policy
  // Restricts sources for content (scripts, styles, images, etc.)
  // Permissive configuration to support Vercel frontend integration (unsafe-inline, unsafe-eval)
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https:;"
  );

  // Remove X-Powered-By header to hide server technology
  res.removeHeader('X-Powered-By');

  next();
}
