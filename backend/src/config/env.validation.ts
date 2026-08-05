import * as Joi from 'joi';

/**
 * Environment Validation Schema
 *
 * Validates all required and optional environment variables at startup.
 * Application will fail fast if required variables are missing or invalid.
 */
export const envValidationSchema = Joi.object({
  // ============================================
  // REQUIRED VARIABLES (fail fast if missing)
  // ============================================

  // Database connection string
  DATABASE_URL: Joi.string()
    .uri({ scheme: ['postgresql', 'postgres'] })
    .required()
    .messages({
      'string.empty': 'DATABASE_URL is required',
      'string.uri': 'DATABASE_URL must be a valid PostgreSQL connection string',
      'any.required': 'DATABASE_URL is required',
    }),

  // JWT secret for authentication tokens
  JWT_SECRET: Joi.string()
    .min(32)
    .required()
    .messages({
      'string.empty': 'JWT_SECRET is required',
      'string.min': 'JWT_SECRET must be at least 32 characters for security',
      'any.required': 'JWT_SECRET is required',
    }),

  // Admin session secret (legacy, kept for backward compatibility)
  ADMIN_SESSION_SECRET: Joi.string().min(32).optional(),

  // Node environment
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .required()
    .messages({
      'string.empty': 'NODE_ENV is required',
      'any.only': 'NODE_ENV must be one of: development, production, test',
      'any.required': 'NODE_ENV is required',
    }),

  // ============================================
  // OPTIONAL VARIABLES (with defaults)
  // ============================================

  // Server port
  PORT: Joi.number().port().default(3001),

  // API prefix
  API_PREFIX: Joi.string().default('api'),

  // CORS origins (comma-separated)
  CORS_ORIGINS: Joi.string().allow('').default('http://localhost:3000'),

  // JWT expiration
  JWT_EXPIRATION: Joi.string().default('8h'),

  // Bcrypt salt rounds
  BCRYPT_SALT_ROUNDS: Joi.number().min(10).max(14).default(12),



  // Throttle configuration
  THROTTLE_CONTACT_LIMIT: Joi.number().min(1).default(5),
  THROTTLE_CONTACT_TTL: Joi.number().min(1000).default(60000),
  THROTTLE_PUBLIC_LIMIT: Joi.number().min(1).default(30),
  THROTTLE_PUBLIC_TTL: Joi.number().min(1000).default(60000),
  THROTTLE_ADMIN_LIMIT: Joi.number().min(1).default(100),
  THROTTLE_ADMIN_TTL: Joi.number().min(1000).default(60000),
  THROTTLE_DEFAULT_LIMIT: Joi.number().min(1).default(60),
  THROTTLE_DEFAULT_TTL: Joi.number().min(1000).default(60000),
});
