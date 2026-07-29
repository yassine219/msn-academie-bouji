import { Module } from '@nestjs/common';
import { GalleryImageController } from './gallery-image.controller';
import { GalleryImageService } from './gallery-image.service';

@Module({
  controllers: [GalleryImageController],
  providers: [GalleryImageService],
  exports: [GalleryImageService],
})
export class GalleryImageModule {}
