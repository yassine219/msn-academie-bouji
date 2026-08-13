import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function queryLiveData() {
  console.log('\n=== CATEGORIES (live) ===');
  const categories = await prisma.category.findMany({
    orderBy: { order: 'asc' },
    select: { id: true, name: true, slug: true, status: true },
  });
  categories.forEach((c) =>
    console.log(`  [${c.status}] ${c.name}\n         slug: ${c.slug}\n         id:   ${c.id}`)
  );

  console.log('\n=== FORMATIONS (live) ===');
  const formations = await prisma.formation.findMany({
    orderBy: { order: 'asc' },
    select: { id: true, title: true, slug: true, status: true },
  });
  formations.forEach((f) =>
    console.log(`  [${f.status}] ${f.title}\n         slug: ${f.slug}\n         id:   ${f.id}`)
  );

  console.log('\n=== EXISTING FORMATION-CATEGORY LINKS ===');
  const links = await prisma.formationCategory.findMany({
    include: { formation: { select: { title: true } }, category: { select: { name: true } } },
  });
  if (links.length === 0) {
    console.log('  (none — junction table is empty as expected)');
  } else {
    links.forEach((l) => console.log(`  ${l.formation.title}  →  ${l.category.name}`));
  }

  console.log(`\nTotal: ${formations.length} formations, ${categories.length} categories, ${links.length} existing links`);
}

queryLiveData()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
