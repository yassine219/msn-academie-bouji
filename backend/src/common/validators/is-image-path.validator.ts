import {
  registerDecorator,
  ValidationOptions,
} from 'class-validator';

/**
 * Custom validator that accepts:
 * - Standard HTTP/HTTPS URLs (e.g., https://example.com/image.png)
 * - Local upload paths (e.g., /uploads/formations/formation-uuid.png)
 *
 * This allows backward compatibility with existing URL-based image references
 * while also supporting the new file upload system.
 */
export function IsImagePath(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isImagePath',
      target: object.constructor,
      propertyName: propertyName,
      options: {
        message: `${propertyName} must be a valid URL (http/https) or a local upload path (/uploads/...)`,
        ...validationOptions,
      },
      validator: {
        validate(value: unknown) {
          if (typeof value !== 'string') return false;
          // Accept standard URLs
          if (/^https?:\/\/.+/i.test(value)) return true;
          // Accept local upload paths
          if (/^\/uploads\/[a-z]+\/[a-z0-9_-]+\.[a-z]{3,4}$/i.test(value)) return true;
          return false;
        },
      },
    });
  };
}
