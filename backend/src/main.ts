import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { join } from 'path';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { bufferLogs: true });
  app.useLogger(app.get(Logger));
  const configService = app.get(ConfigService);

  const isProduction = configService.get<string>('NODE_ENV') === 'production';

  // Fail-fast safety check for Cloudinary credentials in production
  if (isProduction) {
    const requiredEnvVars = [
      'CLOUDINARY_CLOUD_NAME',
      'CLOUDINARY_API_KEY',
      'CLOUDINARY_API_SECRET',
    ];
    for (const envVar of requiredEnvVars) {
      if (!configService.get<string>(envVar)) {
        throw new Error(
          `CRITICAL: ${envVar} is missing. Cloudinary configuration requires this in production.`,
        );
      }
    }
  }

  // HTTP Security Headers (helmet)
  app.use(
    helmet({
      // Disable x-powered-by header
      hidePoweredBy: true,
      // Allow cross-origin resource loading (frontend at :3000 loads images from :3001)
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      // Content Security Policy
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", 'data:', 'https:'],
          connectSrc: ["'self'"],
          fontSrc: ["'self'"],
          objectSrc: ["'none'"],
          frameSrc: ["'none'"],
        },
      },
      // Prevent clickjacking
      frameguard: { action: 'deny' },
      // HSTS - only in production
      hsts: isProduction
        ? {
            maxAge: 31536000, // 1 year
            includeSubDomains: true,
            preload: true,
          }
        : false,
      // Prevent MIME type sniffing
      noSniff: true,
      // XSS filter
      xssFilter: true,
    }),
  );

  // Global prefix
  const apiPrefix = configService.get<string>('API_PREFIX', 'api');
  app.setGlobalPrefix(apiPrefix);

  // Serve uploaded files statically at /uploads/**
  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads',
  });

  // CORS configuration - strict policy
  // Supports comma-separated origins from ENV: CORS_ORIGINS=http://localhost:3000,https://example.com
  const corsOriginsEnv = configService.get<string>('CORS_ORIGINS', 'http://localhost:3000');
  const allowedOrigins = corsOriginsEnv.split(',').map((origin) => origin.trim()).filter(Boolean);

  app.enableCors({
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
      // Allow requests with no origin (server-to-server, Postman, etc.) in dev only
      if (!origin) {
        if (!isProduction) {
          return callback(null, true);
        }
        return callback(new Error('CORS: No origin header provided'), false);
      }

      // Check if origin is in allowed list
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      // Reject unknown origins
      return callback(new Error(`CORS: Origin ${origin} not allowed`), false);
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Cookie'],
    exposedHeaders: ['Set-Cookie'],
    credentials: true, // Required for session cookies
    maxAge: 86400, // 24 hours preflight cache
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global exception filter
  app.useGlobalFilters(new HttpExceptionFilter());

  // Start server
  const port = configService.get<number>('PORT', 3001);
  await app.listen(port);

  const logger = app.get(Logger);
  logger.log(`🚀 MSN Académie Bouji Backend running on: http://localhost:${port}/${apiPrefix}`);
  logger.log(`📊 Environment: ${configService.get<string>('NODE_ENV', 'development')}`);
  logger.log(`🔒 Security headers: helmet enabled (HSTS: ${isProduction ? 'ON' : 'OFF - dev mode'})`);
  logger.log(`🌐 CORS: Allowed origins: ${allowedOrigins.join(', ')}`);
}

bootstrap();
