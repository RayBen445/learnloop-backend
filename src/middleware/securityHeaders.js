/**
 * Security Headers Middleware
 *
 * Applies standard security headers to all responses.
 * Replaces helmet for this project to avoid extra dependencies.
 */

const securityHeaders = (req, res, next) => {
  // Strict Transport Security (HSTS)
  // 1 year (31536000), include subdomains, preload
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');

  // X-Content-Type-Options
  // Prevents MIME-sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // X-Frame-Options
  // Prevents clickjacking
  res.setHeader('X-Frame-Options', 'DENY');

  // X-XSS-Protection
  // Enables XSS filtering in browsers that support it
  res.setHeader('X-XSS-Protection', '1; mode=block');

  // Referrer-Policy
  // Controls how much referrer information is sent
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  // Content-Security-Policy (CSP)
  // Restricts sources of content
  // - default-src 'self': Only allow content from same origin
  // - style-src: Allow inline styles (needed for many UI frameworks)
  // - script-src: Allow self. No unsafe-inline or unsafe-eval unless strictly necessary.
  // - img-src: Allow self, data URIs, and HTTPS images
  // - connect-src: Allow self and Vercel deployments
  // - frame-ancestors: Prevent clickjacking (same as X-Frame-Options: DENY)
  // - object-src: Prevent object, embed, applet tags (Flash etc.)
  // - base-uri: Restricts URLs in base tag
  // - form-action: Restricts where forms can submit
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; " +
    "style-src 'self' 'unsafe-inline'; " +
    "script-src 'self'; " +
    "img-src 'self' data: https:; " +
    "connect-src 'self' https://*.vercel.app; " +
    "frame-ancestors 'none'; " +
    "object-src 'none'; " +
    "base-uri 'self'; " +
    "form-action 'self';"
  );

  // Permissions-Policy (Feature-Policy)
  // Disables sensitive features
  res.setHeader(
    'Permissions-Policy',
    'geolocation=(), microphone=(), camera=(), payment=(), usb=()'
  );

  next();
};

export default securityHeaders;
