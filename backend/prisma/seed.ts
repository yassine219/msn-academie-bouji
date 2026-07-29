import { PrismaClient, RoleName } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import {
  seedCategories,
  seedFormations,
  seedFormationCategories,
} from './seeds';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // ============================================
  // SEED ROLES
  // ============================================
  const roles = [
    {
      name: RoleName.SUPER_ADMIN,
      description: 'Full system access, user management',
    },
    {
      name: RoleName.ADMIN,
      description: 'Content management, publish/unpublish, delete',
    },
    {
      name: RoleName.EDITOR,
      description: 'Create and edit content, no publish/delete',
    },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: {},
      create: role,
    });
  }
  console.log('✅ Roles seeded');

  // ============================================
  // SEED ADMIN USER
  // ============================================
  const superAdminRole = await prisma.role.findUnique({
    where: { name: RoleName.SUPER_ADMIN },
  });

  if (!superAdminRole) {
    throw new Error('SUPER_ADMIN role not found');
  }

  const adminEmail = 'admin@msn-academie.tn';
  const adminPassword = 'Admin@123456'; // Change in production!
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const existingAdmin = await prisma.adminUser.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    await prisma.adminUser.create({
      data: {
        email: adminEmail,
        passwordHash,
        firstName: 'Super',
        lastName: 'Admin',
        roleId: superAdminRole.id,
        isActive: true,
      },
    });
    console.log('✅ Initial SUPER_ADMIN user created');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${adminPassword}`);
    console.log('   ⚠️  Please change this password immediately!');
  } else {
    console.log('ℹ️  SUPER_ADMIN user already exists');
  }

  // ============================================
  // SEED DEMO CONTENT
  // ============================================
  console.log('\n📦 Seeding demo content...\n');

  // Seed categories first (formations depend on them)
  await seedCategories();

  // Seed formations
  await seedFormations();

  // Seed formation-category relationships
  await seedFormationCategories();

  console.log('\n🌱 Database seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
