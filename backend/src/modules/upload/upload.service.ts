import {
  Injectable,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { existsSync, mkdirSync, unlinkSync } from 'fs';
import { join, extname } from 'path';

/**
 * Allowed entity types for upload
 */
export type UploadEntity = 'formations' | 'categories' | 'galerie';

/**
 * Allowed MIME types for image uploads
 */
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
];

/**
 * Max file size in bytes (2MB)
 */
const MAX_FILE_SIZE = 2 * 1024 * 1024;

/**
 * Valid entity folders
 */
const VALID_ENTITIES: UploadEntity[] = ['formations', 'categories', 'galerie'];

@Injectable()
export class UploadService {
  private readonly logger = new Logger('UploadService');
  private readonly uploadsRoot: string;

  constructor() {
    this.uploadsRoot = join(process.cwd(), 'uploads');
    this.ensureDirectories();
  }

  /**
   * Ensure all upload directories exist
   */
  private ensureDirectories(): void {
    for (const entity of VALID_ENTITIES) {
      const dir = join(this.uploadsRoot, entity);
      if (!existsSync(dir)) {
        mkdirSync(dir, { recursive: true });
        this.logger.log(`Created upload directory: ${dir}`);
      }
    }
  }

  /**
   * Validate the entity parameter
   */
  validateEntity(entity: string): UploadEntity {
    if (!VALID_ENTITIES.includes(entity as UploadEntity)) {
      throw new BadRequestException(
        `Invalid entity type "${entity}". Allowed: ${VALID_ENTITIES.join(', ')}`,
      );
    }
    return entity as UploadEntity;
  }

  /**
   * Validate the uploaded file
   */
  validateFile(file: Express.Multer.File | undefined): void {
    if (!file) {
      throw new BadRequestException('No file uploaded. Please select an image file.');
    }

    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      throw new BadRequestException(
        `Invalid file type "${file.mimetype}". Allowed types: JPG, JPEG, PNG, WEBP`,
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      throw new BadRequestException(
        `File too large (${(file.size / 1024 / 1024).toFixed(2)}MB). Maximum size: 2MB`,
      );
    }
  }

  /**
   * Save the uploaded file and return the relative path
   */
  saveFile(file: Express.Multer.File, entity: UploadEntity): string {
    const ext = extname(file.originalname).toLowerCase() || '.jpg';
    const filename = `${entity.slice(0, -1)}-${randomUUID()}${ext}`;
    const relativePath = `/uploads/${entity}/${filename}`;

    this.logger.log(`File saved: ${relativePath} (${(file.size / 1024).toFixed(1)}KB)`);

    return relativePath;
  }

  /**
   * Delete a previously uploaded file by its relative path
   * Used when replacing an image or deleting an entity
   */
  deleteFile(relativePath: string): void {
    if (!relativePath || !relativePath.startsWith('/uploads/')) {
      return;
    }

    try {
      const absolutePath = join(process.cwd(), relativePath);
      if (existsSync(absolutePath)) {
        unlinkSync(absolutePath);
        this.logger.log(`File deleted: ${relativePath}`);
      }
    } catch (error) {
      this.logger.warn(`Failed to delete file ${relativePath}: ${error}`);
    }
  }

  /**
   * Get the multer storage destination for an entity
   */
  getDestination(entity: UploadEntity): string {
    return join(this.uploadsRoot, entity);
  }
}
