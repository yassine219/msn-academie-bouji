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
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import { v2 as cloudinary } from 'cloudinary';
import { UploadService, UploadEntity } from '../../modules/upload/upload.service';
import { AdminAuthGuard, AdminRolesGuard } from '../guards';
import { AdminAuditInterceptor } from '../interceptors';

/**
 * Admin Upload Controller
 *
 * Handles file uploads for admin entities (formations, categories, galerie).
 * Route: POST /api/admin/upload/:entity
 *
 * Storage: Cloudinary (cloud storage — persistent across deploys)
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
   * @returns { path: string } - The full Cloudinary URL of the uploaded image
   */
  @Post(':entity')
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: new CloudinaryStorage({
        cloudinary,
        params: (req) => {
          const entity = req.params.entity as string;
          const validEntities = ['formations', 'categories', 'galerie'];
          if (!validEntities.includes(entity)) {
            throw new Error(`Invalid entity: ${entity}`);
          }
          if (!process.env.CLOUDINARY_API_KEY) {
            throw new Error(`CRITICAL: CLOUDINARY_API_KEY is completely missing in process.env at upload time! Check Render dashboard for typos in the variable name (e.g. trailing spaces).`);
          }

          return {
            folder: `msn/${entity}`,
            // Pass credentials directly to guarantee they are used
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET,
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            transformation: [{ quality: 'auto' }],
          };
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
    // Validate entity type
    this.uploadService.validateEntity(entity as UploadEntity);

    // Validate file was received
    this.uploadService.validateFile(file);

    // multer-storage-cloudinary sets file.path to the secure Cloudinary URL
    return { path: file.path };
  }
}

