import { PrismaClient, CategoryStatus } from '@prisma/client';

const prisma = new PrismaClient();

export interface CategorySeedData {
  id: string;
  name: string;
  slug: string;
  description: string;
  status: CategoryStatus;
  order: number;
}

export const categoriesData: CategorySeedData[] = [
  {
    id: '10000000-0000-0000-0000-000000000001',
    name: 'Informatique & Développement',
    slug: 'informatique-developpement',
    description: `Formation professionnelle en informatique et développement logiciel.

تكوين مهني في مجال الإعلامية وتطوير البرمجيات.

Nos programmes couvrent les technologies modernes du web, du mobile et des systèmes d'information. Que vous soyez débutant ou professionnel souhaitant approfondir vos compétences, nos formateurs expérimentés vous accompagnent vers la maîtrise des outils et langages les plus demandés sur le marché tunisien et international.`,
    status: CategoryStatus.ACTIVE,
    order: 1,
  },
  {
    id: '10000000-0000-0000-0000-000000000002',
    name: 'Langues & Communication',
    slug: 'langues-communication',
    description: `Perfectionnez vos compétences linguistiques pour réussir dans le monde professionnel.

تعلم اللغات الأجنبية للنجاح في عالم الأعمال.

Français, anglais, allemand : nos formations en langues sont conçues pour répondre aux exigences du marché du travail. Programmes adaptés à tous les niveaux, du débutant au confirmé, avec une approche orientée vers la pratique professionnelle.`,
    status: CategoryStatus.ACTIVE,
    order: 2,
  },
  {
    id: '10000000-0000-0000-0000-000000000003',
    name: 'Bureautique & Productivité',
    slug: 'bureautique-productivite',
    description: `Maîtrisez les outils bureautiques essentiels pour optimiser votre productivité.

إتقان أدوات المكتبيات الأساسية لتحسين إنتاجيتك.

Microsoft Office, Google Workspace, gestion documentaire : acquérez les compétences indispensables pour exceller dans votre environnement de travail. Formations pratiques avec certification à la clé.`,
    status: CategoryStatus.ACTIVE,
    order: 3,
  },
  {
    id: '10000000-0000-0000-0000-000000000004',
    name: 'Gestion & Management',
    slug: 'gestion-management',
    description: `Développez vos compétences en gestion d'entreprise et management d'équipe.

تطوير مهاراتك في إدارة الأعمال وقيادة الفرق.

Comptabilité, ressources humaines, gestion de projet : nos formations vous préparent aux fonctions clés de l'entreprise. Programmes conçus par des professionnels avec des études de cas réels adaptés au contexte tunisien.`,
    status: CategoryStatus.ACTIVE,
    order: 4,
  },
  {
    id: '10000000-0000-0000-0000-000000000005',
    name: 'Design & Multimédia',
    slug: 'design-multimedia',
    description: `Libérez votre créativité avec nos formations en design graphique et multimédia.

أطلق إبداعك مع تكويناتنا في التصميم الجرافيكي والوسائط المتعددة.

Photoshop, Illustrator, montage vidéo, motion design : apprenez à créer des visuels professionnels et à maîtriser les outils de la création numérique. Formations dispensées par des designers expérimentés.`,
    status: CategoryStatus.ACTIVE,
    order: 5,
  },
  {
    id: '10000000-0000-0000-0000-000000000006',
    name: 'Marketing Digital',
    slug: 'marketing-digital',
    description: `Maîtrisez les stratégies du marketing numérique pour développer votre activité.

تعلم استراتيجيات التسويق الرقمي لتطوير نشاطك التجاري.

Réseaux sociaux, SEO, publicité en ligne, e-commerce : découvrez les techniques modernes pour promouvoir votre entreprise sur internet. Formations pratiques avec des projets concrets et un accompagnement personnalisé.`,
    status: CategoryStatus.ACTIVE,
    order: 6,
  },
];

export async function seedCategories(): Promise<void> {
  console.log('🏷️  Seeding categories...');

  for (const category of categoriesData) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        status: category.status,
        order: category.order,
      },
      create: {
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description,
        status: category.status,
        order: category.order,
      },
    });
  }

  console.log(`✅ ${categoriesData.length} categories seeded`);
}

export async function cleanCategories(): Promise<void> {
  await prisma.category.deleteMany({
    where: {
      id: { in: categoriesData.map((c) => c.id) },
    },
  });
  console.log('🧹 Categories cleaned');
}
