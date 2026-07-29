/**
 * Standard API response messages
 */
export const MESSAGES = {
  // Success messages
  SUCCESS: {
    CREATED: 'Resource created successfully',
    UPDATED: 'Resource updated successfully',
    DELETED: 'Resource deleted successfully',
    FETCHED: 'Resource fetched successfully',
  },

  // Auth messages
  AUTH: {
    LOGIN_SUCCESS: 'Login successful',
    LOGOUT_SUCCESS: 'Logout successful',
    INVALID_CREDENTIALS: 'Invalid email or password',
    UNAUTHORIZED: 'Unauthorized access',
    FORBIDDEN: 'Access forbidden',
    TOKEN_EXPIRED: 'Token has expired',
    TOKEN_INVALID: 'Invalid token',
    ACCOUNT_DEACTIVATED: 'Account is deactivated. Contact administrator.',
  },

  // Validation messages
  VALIDATION: {
    FAILED: 'Validation failed',
    INVALID_UUID: 'Invalid UUID format',
    REQUIRED_FIELD: 'This field is required',
    INVALID_EMAIL: 'Invalid email format',
    PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
  },

  // Resource messages
  RESOURCE: {
    NOT_FOUND: 'Resource not found',
    ALREADY_EXISTS: 'Resource already exists',
    CANNOT_DELETE: 'Cannot delete this resource',
  },

  // Business rule messages
  BUSINESS: {
    CANNOT_DELETE_LAST_SUPER_ADMIN: 'Cannot delete the last super admin',
    CANNOT_DELETE_SELF: 'Cannot delete your own account',
    CANNOT_MODIFY_OWN_ROLE: 'Cannot modify your own role',
    CATEGORY_HAS_FORMATIONS: 'Cannot delete category with assigned formations',
  },
} as const;
