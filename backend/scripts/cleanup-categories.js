const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const cats = await prisma.category.findMany({ orderBy: { createdAt: 'asc' } });

  console.log('=== BEFORE CLEANUP ===');
  cats.forEach(c => {
    const isJunk = /\d{10,}/.test(c.name) || /\d{10,}/.test(c.slug);
    console.log((isJunk ? '🗑  JUNK' : '✅ REAL') + ' | ' + c.name + ' | slug: ' + c.slug + ' | created: ' + c.createdAt.toISOString());
  });

  const junk = cats.filter(c => /\d{10,}/.test(c.name) || /\d{10,}/.test(c.slug));
  console.log('\nJunk found: ' + junk.length);

  for (const c of junk) {
    await prisma.category.delete({ where: { id: c.id } });
    console.log('DELETED: "' + c.name + '" (id: ' + c.id + ')');
  }

  const remaining = await prisma.category.findMany({ orderBy: { createdAt: 'asc' } });
  console.log('\n=== AFTER CLEANUP ===');
  remaining.forEach(c => console.log('  - "' + c.name + '" | slug: ' + c.slug));
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
