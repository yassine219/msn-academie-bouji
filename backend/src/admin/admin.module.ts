import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

// Admin Guards
import { AdminAuthGuard, AdminRolesGuard } from './guards';

// Admin Interceptors
import { AdminAuditInterceptor } from './interceptors';

// Admin Controllers
import {
  AdminFormationsController,
  AdminCategoriesController,
  AdminGalleryController,
  AdminContactsController,
  AdminUsersController,
  AdminUploadController,
} from './controllers';

// Import existing modules to access their exported services
import { FormationModule } from '../modules/formation/formation.module';
import { CategoryModule } from '../modules/category/category.module';
import { GalleryImageModule } from '../modules/gallery-image/gallery-image.module';
import { ContactModule } from '../modules/contact/contact.module';
import { AdminUsersModule } from '../modules/admin-users/admin-users.module';
import { UploadModule } from '../modules/upload/upload.module';

/**
 * Admin Module
 * 
 * This module provides a clean, isolated boundary for all admin-only operations.
 * All routes are under /api/admin/* and require ADMIN or SUPER_ADMIN role.
 * 
 * Security features (D5.1):
 * - Rate limiting: 30 req/min/IP for admin routes
 * - Audit logging: All admin actions logged with user, method, path, result
 * - Token protection: Expired, invalid, and malicious tokens rejected
 * - Role enforcement: Clear 401 (unauthorized) vs 403 (forbidden) separation
 * 
 * Architecture:
 * - Controllers: Orchestration layer for admin routes (no business logic)
 * - Guards: AdminAuthGuard (authentication + role check), AdminRolesGuard (fine-grained control)
 * - Interceptors: AdminAuditInterceptor (audit logging for all admin actions)
 * - Services: Reused from existing modules (single source of truth)
 * 
 * This module is designed to be cleanly removable in the future if needed.
 * 
 * @see /api/admin/formations - Formation management
 * @see /api/admin/categories - Category management
 * @see /api/admin/gallery - Gallery image management
 * @see /api/admin/contacts - Contact message management
 * @see /api/admin/users - Admin user management
 */
@Module({
  imports: [
    // JWT Module for AdminAuthGuard token verification
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('jwt.secret'),
        signOptions: {
          expiresIn: '8h' as const,
        },
      }),
      inject: [ConfigService],
    }),

    // Import existing modules to access their exported services
    FormationModule,
    CategoryModule,
    GalleryImageModule,
    ContactModule,
    AdminUsersModule,
    UploadModule,
  ],
  controllers: [
    AdminFormationsController,
    AdminCategoriesController,
    AdminGalleryController,
    AdminContactsController,
    AdminUsersController,
    AdminUploadController,
  ],
  providers: [
    // Admin-specific guards (not global - applied at controller level)
    AdminAuthGuard,
    AdminRolesGuard,
    // Admin audit logging interceptor (applies to all admin routes in this module)
    AdminAuditInterceptor,
  ],
  exports: [
    // Export guards for potential reuse in other modules
    AdminAuthGuard,
    AdminRolesGuard,
  ],
})
export class AdminModule {}
