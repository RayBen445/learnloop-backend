/**
 * Security Headers Middleware
 *
 * Sets various HTTP headers to improve security.
 * Replaces the need for 'helmet' dependency.
 */

export default function securityHeaders(req, res, next) {
  // Prevent the browser from sniffing the content type
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // Prevent the page from being displayed in a frame (clickjacking protection)
  res.setHeader('X-Frame-Options', 'DENY');

  // Enable XSS protection in older browsers
  res.setHeader('X-XSS-Protection', '1; mode=block');

  // Enforce HTTPS (HSTS)
  // Max-age is set to 5 minutes (300 seconds) for initial rollout to allow rollback if needed
  // In production, this should be increased to 1 year (31536000)
  res.setHeader('Strict-Transport-Security', 'max-age=300; includeSubDomains');

  // Control referrer information
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Content Security Policy - Basic protection
  // Permissive policy for initial rollout to avoid breaking frontend assets
  res.setHeader('Content-Security-Policy', "default-src 'self' https: data: 'unsafe-inline' 'unsafe-eval'");

  // Remove X-Powered-By header (though app.disable('x-powered-by') is preferred)
  res.removeHeader('X-Powered-By');

  next();
}
