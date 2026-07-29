/**
 * Admin API - Central Exports
 */

// Config & utilities
export { ApiError, getAuthToken, setAuthToken, removeAuthToken, adminUploadFile, resolveImageUrl } from './config';
export type { UploadEntity, UploadResponse } from './config';

// Auth
export * from './auth';

// Formations
export * from './formations';

// Categories
export * from './categories';

// Gallery Images
export * from './gallery-images';

// Contacts
export * from './contacts';

// Center Info
export * from './center-info';

// Social Links
export * from './social-links';

// Admin Users
export * from './admin-users';
