import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const cats = await prisma.category.findMany({
    select: { id: true, name: true, slug: true, createdAt: true },
    orderBy: { createdAt: 'asc' },
  });

  console.log('\n=== ALL CATEGORIES ===');
  cats.forEach((c) => {
    const isJunk = /\d{10,}/.test(c.name) || /\d{10,}/.test(c.slug);
    console.log(`${isJunk ? '🗑  JUNK' : '✅ REAL'} | id: ${c.id} | name: "${c.name}" | slug: "${c.slug}" | created: ${c.createdAt.toISOString()}`);
  });

  const junk = cats.filter((c) => /\d{10,}/.test(c.name) || /\d{10,}/.test(c.slug));
  console.log(`\nFound ${junk.length} junk category/ies to delete.`);

  if (junk.length > 0) {
    console.log('\n=== DELETING JUNK CATEGORIES ===');
    for (const c of junk) {
      await prisma.category.delete({ where: { id: c.id } });
      console.log(`Deleted: "${c.name}" (${c.id})`);
    }

    const remaining = await prisma.category.findMany({
      select: { name: true, slug: true },
      orderBy: { createdAt: 'asc' },
    });
    console.log('\n=== REMAINING CATEGORIES (after cleanup) ===');
    remaining.forEach((c) => console.log(`  - "${c.name}" (${c.slug})`));
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
