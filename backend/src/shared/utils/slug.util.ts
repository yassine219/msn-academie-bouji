/**
 * Generate URL-friendly slug from a string
 * Handles French characters and special cases
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    // Replace French accented characters
    .replace(/[àâäáã]/g, 'a')
    .replace(/[éèêë]/g, 'e')
    .replace(/[îïí]/g, 'i')
    .replace(/[ôöó]/g, 'o')
    .replace(/[ùûüú]/g, 'u')
    .replace(/[ç]/g, 'c')
    .replace(/[ñ]/g, 'n')
    .replace(/[œ]/g, 'oe')
    .replace(/[æ]/g, 'ae')
    // Replace spaces and special characters with hyphens
    .replace(/[\s_]+/g, '-')
    // Remove non-alphanumeric characters (except hyphens)
    .replace(/[^a-z0-9-]/g, '')
    // Remove multiple consecutive hyphens
    .replace(/-+/g, '-')
    // Remove leading/trailing hyphens
    .replace(/^-|-$/g, '');
}

/**
 * Generate unique slug by appending a number if needed
 */
export async function generateUniqueSlug(
  baseText: string,
  checkExists: (slug: string) => Promise<boolean>,
): Promise<string> {
  let slug = generateSlug(baseText);
  let counter = 1;

  while (await checkExists(slug)) {
    slug = `${generateSlug(baseText)}-${counter}`;
    counter++;
  }

  return slug;
}
