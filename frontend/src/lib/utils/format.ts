/**
 * Format price for display
 * @param price - The price as a number
 * @param currency - The currency code (e.g., "TND")
 * @returns Formatted price string
 */
export function formatPrice(price: number, currency: string): string {
  return `${price.toLocaleString('fr-TN')} ${currency}`;
}

/**
 * Check if a URL is a valid image URL
 * @param url - The URL to validate
 * @returns true if the URL appears to be a valid image URL
 */
export function isValidImageUrl(url: string | null | undefined): boolean {
  if (!url) return false;

  // Local upload paths are always valid
  if (url.startsWith('/uploads/')) return true;
  
  try {
    const parsed = new URL(url);
    
    // Must be http or https
    if (!['http:', 'https:'].includes(parsed.protocol)) return false;
    
    // Reject Google search URLs and other non-image URLs
    if (parsed.hostname.includes('google.com') && parsed.pathname.includes('/search')) return false;
    
    // Check for common image extensions or known image services
    const imageExtensions = /\.(jpg|jpeg|png|gif|webp|svg|ico|bmp|avif)(\?.*)?$/i;
    const isImagePath = imageExtensions.test(parsed.pathname);
    
    // Known image CDNs/services that don't always have extensions
    const imageServices = [
      'images.unsplash.com',
      'cdn.pixabay.com',
      'i.imgur.com',
      'cloudinary.com',
      'imagekit.io',
      'res.cloudinary.com',
      'localhost',
    ];
    const isImageService = imageServices.some(service => parsed.hostname.includes(service));
    
    return isImagePath || isImageService;
  } catch {
    return false;
  }
}

/**
 * Resolve an image path to a full displayable URL.
 * - External URLs (http/https) are returned as-is
 * - Local upload paths (/uploads/...) are prefixed with the backend origin
 * - Empty/null values return empty string
 */
export function resolveImageUrl(path: string | null | undefined): string {
  if (!path) return '';
  // External URL — return as-is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  // Local upload path — served via Next.js rewrite proxy, keep as relative
  if (path.startsWith('/uploads/')) {
    return path;
  }
  return path;
}
