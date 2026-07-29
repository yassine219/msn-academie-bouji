import { Module } from '@nestjs/common';
import { SocialLinkController } from './social-link.controller';
import { SocialLinkService } from './social-link.service';

@Module({
  controllers: [SocialLinkController],
  providers: [SocialLinkService],
  exports: [SocialLinkService],
})
export class SocialLinkModule {}
