import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super({
      log: process.env.NODE_ENV === 'development' 
        ? ['query', 'info', 'warn', 'error']
        : ['error'],
    });
  }

  async onModuleInit() {
    await this.$connect();
    console.log('✅ Database connected successfully');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    console.log('🔌 Database disconnected');
  }

  /**
   * Clean database for testing purposes only
   * WARNING: This will delete all data
   */
  async cleanDatabase() {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Cannot clean database in production');
    }

    // Delete in order respecting foreign key constraints
    await this.contact.deleteMany();
    await this.galleryImage.deleteMany();
    await this.socialLink.deleteMany();
    await this.centerInfo.deleteMany();
    await this.formationCategory.deleteMany();
    await this.formation.deleteMany();
    await this.category.deleteMany();
    await this.adminUser.deleteMany();
    await this.role.deleteMany();
  }
}
