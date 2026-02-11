/**
 * Security Headers Middleware
 *
 * Sets various HTTP headers to enhance security.
 * Replaces the need for the 'helmet' package to keep dependencies low.
 */

export const securityHeaders = (req, res, next) => {
  // Prevent browsers from performing DNS prefetching
  res.setHeader('X-DNS-Prefetch-Control', 'off');

  // Prevent clickjacking
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');

  // Strict-Transport-Security (HSTS)
  // 1 year (31536000 seconds), include subdomains, preload
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');

  // Prevent MIME type sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // Referrer Policy
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Content Security Policy (CSP)
  // Allow 'unsafe-inline' for styles as it's common, but restrict scripts
  res.setHeader('Content-Security-Policy', "default-src 'self'; base-uri 'self'; font-src 'self' https: data:; form-action 'self'; frame-ancestors 'none'; img-src 'self' data:; object-src 'none'; script-src 'self'; script-src-attr 'none'; style-src 'self' https: 'unsafe-inline'; upgrade-insecure-requests");

  // X-XSS-Protection (legacy but still useful for some browsers)
  res.setHeader('X-XSS-Protection', '1; mode=block');

  // Remove X-Powered-By header (though we also disable it in app settings)
  res.removeHeader('X-Powered-By');

  next();
};
