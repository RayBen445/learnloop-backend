/**
 * Security Headers Middleware
 *
 * Applies HTTP security headers to all responses.
 * Implements HSTS, CSP, X-Frame-Options, X-Content-Type-Options, etc.
 *
 * Note: Content Security Policy (CSP) is configured to allow:
 * - Styles: 'unsafe-inline' (required for some UI libraries)
 * - Images: https: and data: (standard for user content)
 * - Connect: Vercel domains (for API calls)
 */

const securityHeaders = (req, res, next) => {
  // Prevent clickjacking
  res.setHeader('X-Frame-Options', 'DENY');

  // Prevent MIME type sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // Enable XSS filtering in browsers
  res.setHeader('X-XSS-Protection', '1; mode=block');

  // HTTP Strict Transport Security (HSTS) - 1 year, include subdomains, preload
  res.setHeader(
    'Strict-Transport-Security',
    'max-age=31536000; includeSubDomains; preload'
  );

  // Control referrer information
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Disable sensitive features
  res.setHeader(
    'Permissions-Policy',
    'geolocation=(), microphone=(), camera=()'
  );

  // Content Security Policy
  // Allows 'unsafe-inline' for styles as often needed by frontend frameworks
  // Connect-src includes Vercel domains to match CORS configuration
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://*.vercel.app;"
  );

  // Remove X-Powered-By header (though also disabled in app settings)
  res.removeHeader('X-Powered-By');

  next();
};

export default securityHeaders;
