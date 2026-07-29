import {
  Controller,
  Post,
  Param,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Throttle } from '@nestjs/throttler';
import { diskStorage } from 'multer';
import { randomUUID } from 'crypto';
import { extname } from 'path';
import { UploadService, UploadEntity } from '../../modules/upload/upload.service';
import { AdminAuthGuard, AdminRolesGuard } from '../guards';
import { AdminAuditInterceptor } from '../interceptors';

/**
 * Admin Upload Controller
 *
 * Handles file uploads for admin entities (formations, categories, galerie).
 * Route: POST /api/admin/upload/:entity
 *
 * Security:
 * - Requires ADMIN or SUPER_ADMIN role
 * - Validates file type (jpg, jpeg, png, webp only)
 * - Limits file size to 2MB
 * - Rejects empty uploads
 * - Rate limited: 30 req/min/IP
 */
@Controller('admin/upload')
@UseGuards(AdminAuthGuard, AdminRolesGuard)
@UseInterceptors(AdminAuditInterceptor)
@Throttle({ default: { limit: 30, ttl: 60000 } })
export class AdminUploadController {
  constructor(private readonly uploadService: UploadService) {}

  /**
   * POST /api/admin/upload/:entity
   *
   * Upload an image file for the given entity type.
   * @param entity - 'formations' | 'categories' | 'galerie'
   * @param file - The uploaded file (multipart/form-data, field name: "file")
   * @returns { path: string } - The relative path to the uploaded file
   */
  @Post(':entity')
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (req, _file, cb) => {
          // We'll validate and set destination dynamically
          const entity = req.params.entity as string;
          const validEntities = ['formations', 'categories', 'galerie'];
          if (!validEntities.includes(entity)) {
            return cb(new Error(`Invalid entity: ${entity}`), '');
          }
          const { join } = require('path');
          cb(null, join(process.cwd(), 'uploads', entity));
        },
        filename: (_req, file, cb) => {
          const ext = extname(file.originalname).toLowerCase() || '.jpg';
          const entity = (_req.params.entity as string) || 'file';
          // Singularize: formations -> formation, categories -> categorie, galerie -> galerie
          const prefix = entity.endsWith('s')
            ? entity.slice(0, -1)
            : entity;
          const filename = `${prefix}-${randomUUID()}${ext}`;
          cb(null, filename);
        },
      }),
      limits: {
        fileSize: 2 * 1024 * 1024, // 2MB
      },
      fileFilter: (_req, file, cb) => {
        const allowedMimes = [
          'image/jpeg',
          'image/jpg',
          'image/png',
          'image/webp',
        ];
        if (!allowedMimes.includes(file.mimetype)) {
          return cb(
            new Error(
              `Type de fichier invalide "${file.mimetype}". Types autorisés : JPG, JPEG, PNG, WEBP`,
            ),
            false,
          );
        }
        cb(null, true);
      },
    }),
  )
  async uploadFile(
    @Param('entity') entity: string,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<{ path: string }> {
    // Validate entity
    const validEntity: UploadEntity = this.uploadService.validateEntity(entity);

    // Validate file was received
    this.uploadService.validateFile(file);

    // File already saved by multer diskStorage
    // Return the relative path
    const relativePath = `/uploads/${validEntity}/${file.filename}`;

    return { path: relativePath };
  }
}
