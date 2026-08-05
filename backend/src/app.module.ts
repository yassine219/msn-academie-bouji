import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD, APP_FILTER } from '@nestjs/core';
import { ThrottlerModule } from '@nestjs/throttler';
import { ScheduleModule } from '@nestjs/schedule';
import { LoggerModule } from 'nestjs-pino';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { RolesModule } from './modules/roles/roles.module';
import { AdminUsersModule } from './modules/admin-users/admin-users.module';
import { CenterInfoModule } from './modules/center-info/center-info.module';
import { SocialLinkModule } from './modules/social-link/social-link.module';
import { CategoryModule } from './modules/category/category.module';
import { FormationModule } from './modules/formation/formation.module';
import { FormationCategoryModule } from './modules/formation-category/formation-category.module';
import { GalleryImageModule } from './modules/gallery-image/gallery-image.module';
import { ContactModule } from './modules/contact/contact.module';
import { AdminModule } from './admin/admin.module';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';
import { ThrottlerGuard } from '@nestjs/throttler';
import { PrismaExceptionFilter } from './common/filters/prisma-exception.filter';
import { appConfig, databaseConfig, jwtConfig, bcryptConfig, throttlerConfig } from './config';
import { envValidationSchema } from './config/env.validation';

@Module({
  imports: [
    // Configuration module - loaded first with validation
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig, jwtConfig, bcryptConfig, throttlerConfig],
      envFilePath: '.env',
      validationSchema: envValidationSchema,
      validationOptions: {
        abortEarly: true, // Fail fast on first error
        allowUnknown: true, // Allow unknown env vars
      },
    }),
    // Rate limiting - global throttler
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ([
        {
          ttl: configService.get<number>('throttler.defaultTtl', 60000),
          limit: configService.get<number>('throttler.defaultLimit', 60),
        },
      ]),
    }),
    // Structured Logging
    LoggerModule.forRoot({
      pinoHttp: {
        transport: process.env.NODE_ENV !== 'production'
          ? { target: 'pino-pretty' }
          : undefined,
        autoLogging: false,
      },
    }),
    // Scheduling for cron jobs
    ScheduleModule.forRoot(),
    // Prisma database module
    PrismaModule,
    // Feature modules
    AuthModule,
    RolesModule,
    AdminUsersModule,
    CenterInfoModule,
    SocialLinkModule,
    CategoryModule,
    FormationModule,
    FormationCategoryModule,
    GalleryImageModule,
    ContactModule,
    // Admin module - isolated admin API boundary
    AdminModule,
  ],
  controllers: [],
  providers: [
    // Global rate limiting guard
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    // Global JWT authentication guard
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    // Global roles authorization guard
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    // Global Prisma exception filter
    {
      provide: APP_FILTER,
      useClass: PrismaExceptionFilter,
    },
  ],
})
export class AppModule {}
