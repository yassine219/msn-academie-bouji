import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: 'postgresql://postgres:friki-2005@localhost:5432/msn_db'
    }
  }
});

async function findDevOps() {
  const formation = await prisma.formation.findFirst({
    where: {
      OR: [
        { title: { contains: 'DevOps', mode: 'insensitive' } },
        { slug: { contains: 'devops', mode: 'insensitive' } }
      ]
    }
  });

  if (formation) {
    console.log(JSON.stringify(formation, null, 2));
  } else {
    console.log('DevOps formation not found in local database.');
  }
}

findDevOps()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
