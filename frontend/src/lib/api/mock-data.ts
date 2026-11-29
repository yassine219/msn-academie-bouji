/**
 * In-memory mock data and fallback handlers for AI Studio preview environment
 * when the standalone NestJS backend / database is not running locally.
 */

export interface MockCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  status: 'ACTIVE' | 'INACTIVE';
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface MockFormation {
  id: string;
  title: string;
  slug: string;
  shortDescription: string | null;
  description: string;
  imageUrl: string | null;
  duration: string | null;
  prerequisites: string | null;
  objectives: string | null;
  targetAudience: string | null;
  price: number;
  currency: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  publishedAt: string | null;
  order: number;
  createdAt: string;
  updatedAt: string;
  categoryIds: string[];
}

const nowIso = new Date().toISOString();

const categoriesStore: MockCategory[] = [
  {
    id: '10000000-0000-0000-0000-000000000001',
    name: 'Informatique & Développement',
    slug: 'informatique-developpement',
    description:
      "Formation professionnelle en informatique et développement logiciel.\n\nتكوين مهني في مجال الإعلامية وتطوير البرمجيات.\n\nNos programmes couvrent les technologies modernes du web, du mobile et des systèmes d'information.",
    imageUrl: '/images/placeholders/placeholder-tech.jpg',
    status: 'ACTIVE',
    order: 1,
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: '10000000-0000-0000-0000-000000000002',
    name: 'Langues & Communication',
    slug: 'langues-communication',
    description:
      "Perfectionnez vos compétences linguistiques pour réussir dans le monde professionnel.\n\nتعلم اللغات الأجنبية للنجاح في عالم الأعمال.",
    imageUrl: '/images/placeholders/placeholder-languages.jpg',
    status: 'ACTIVE',
    order: 2,
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: '10000000-0000-0000-0000-000000000003',
    name: 'Bureautique & Productivité',
    slug: 'bureautique-productivite',
    description:
      'Maîtrisez les outils bureautiques essentiels pour optimiser votre productivité.\n\nإتقان أدوات المكتبيات الأساسية لتحسين إنتاجيتك.',
    imageUrl: '/images/placeholders/placeholder-business.jpg',
    status: 'ACTIVE',
    order: 3,
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: '10000000-0000-0000-0000-000000000004',
    name: 'Gestion & Management',
    slug: 'gestion-management',
    description:
      "Développez vos compétences en gestion d'entreprise et management d'équipe.\n\nتطوير مهاراتك في إدارة الأعمال وقيادة الفرق.",
    imageUrl: '/images/placeholders/placeholder-business.jpg',
    status: 'ACTIVE',
    order: 4,
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: '10000000-0000-0000-0000-000000000005',
    name: 'Design & Multimédia',
    slug: 'design-multimedia',
    description:
      'Libérez votre créativité avec nos formations en design graphique et multimédia.\n\nأطلق إبداعك مع تكويناتنا في التصميم الجرافيكي والوسائط المتعددة.',
    imageUrl: '/images/placeholders/placeholder-creative.jpg',
    status: 'ACTIVE',
    order: 5,
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: '10000000-0000-0000-0000-000000000006',
    name: 'Marketing Digital',
    slug: 'marketing-digital',
    description:
      'Maîtrisez les stratégies du marketing numérique pour développer votre activité.\n\nتعلم استراتيجيات التسويق الرقمي لتطوير نشاطك التجاري.',
    imageUrl: '/images/placeholders/placeholder-creative.jpg',
    status: 'ACTIVE',
    order: 6,
    createdAt: nowIso,
    updatedAt: nowIso,
  },
];

const formationsStore: MockFormation[] = [
  {
    id: '20000000-0000-0000-0000-000000000001',
    title: 'Développement Web Full Stack',
    slug: 'developpement-web-full-stack',
    shortDescription: 'Maîtrisez le développement web moderne avec HTML, CSS, JavaScript, React et Node.js.',
    description:
      "Formation complète en développement web, de la conception à la mise en production.\n\nCe programme intensif vous permet d'acquérir toutes les compétences nécessaires pour devenir développeur web professionnel.",
    imageUrl: '/images/placeholders/placeholder-tech.jpg',
    duration: '4 mois (320 heures)',
    prerequisites: 'Connaissances de base en informatique\nMotivation et disponibilité pour les travaux pratiques',
    objectives: 'Concevoir et développer des sites web professionnels\nCréer des applications web interactives avec React\nDévelopper des API REST avec Node.js',
    targetAudience: 'Jeunes diplômés, professionnels IT, entrepreneurs',
    price: 2500,
    currency: 'TND',
    status: 'PUBLISHED',
    publishedAt: nowIso,
    order: 1,
    createdAt: nowIso,
    updatedAt: nowIso,
    categoryIds: ['10000000-0000-0000-0000-000000000001'],
  },
  {
    id: '20000000-0000-0000-0000-000000000002',
    title: "Développement d'Applications Mobiles",
    slug: 'developpement-applications-mobiles',
    shortDescription: 'Apprenez à créer des applications iOS et Android avec React Native.',
    description:
      'Devenez développeur mobile et créez des applications pour smartphones et tablettes avec React Native.',
    imageUrl: '/images/placeholders/placeholder-tech.jpg',
    duration: '3 mois (240 heures)',
    prerequisites: 'Bases en programmation JavaScript\nConnaissance des concepts web (HTML, CSS)',
    objectives: 'Développer des applications mobiles cross-platform\nMaîtriser React Native et son écosystème',
    targetAudience: 'Développeurs web, étudiants en informatique, entrepreneurs',
    price: 1800,
    currency: 'TND',
    status: 'PUBLISHED',
    publishedAt: nowIso,
    order: 2,
    createdAt: nowIso,
    updatedAt: nowIso,
    categoryIds: ['10000000-0000-0000-0000-000000000001'],
  },
  {
    id: '20000000-0000-0000-0000-000000000004',
    title: 'Français Professionnel',
    slug: 'francais-professionnel',
    shortDescription: 'Perfectionnez votre français pour exceller dans le monde du travail.',
    description:
      'Formation intensive en français professionnel adaptée aux exigences du marché tunisien.',
    imageUrl: '/images/placeholders/placeholder-languages.jpg',
    duration: '2 mois (80 heures)',
    prerequisites: 'Niveau intermédiaire en français (B1 minimum)',
    objectives: 'Conduire des réunions professionnelles en français\nRédiger des emails et rapports professionnels',
    targetAudience: 'Cadres, employés, étudiants préparant leur entrée sur le marché du travail',
    price: 650,
    currency: 'TND',
    status: 'PUBLISHED',
    publishedAt: nowIso,
    order: 3,
    createdAt: nowIso,
    updatedAt: nowIso,
    categoryIds: ['10000000-0000-0000-0000-000000000002'],
  },
  {
    id: '20000000-0000-0000-0000-000000000005',
    title: 'Anglais des Affaires',
    slug: 'anglais-des-affaires',
    shortDescription: "Développez vos compétences en anglais pour réussir à l'international.",
    description:
      'Formation complète en anglais des affaires pour les professionnels tunisiens.',
    imageUrl: '/images/placeholders/placeholder-languages.jpg',
    duration: '3 mois (120 heures)',
    prerequisites: 'Niveau intermédiaire en anglais (A2/B1)',
    objectives: 'Participer activement à des réunions en anglais\nNégocier avec des partenaires anglophones',
    targetAudience: 'Cadres, commerciaux export, entrepreneurs',
    price: 950,
    currency: 'TND',
    status: 'PUBLISHED',
    publishedAt: nowIso,
    order: 4,
    createdAt: nowIso,
    updatedAt: nowIso,
    categoryIds: ['10000000-0000-0000-0000-000000000002'],
  },
  {
    id: '20000000-0000-0000-0000-000000000007',
    title: 'Microsoft Excel Avancé',
    slug: 'microsoft-excel-avance',
    shortDescription: "Maîtrisez les fonctions avancées d'Excel pour l'analyse de données.",
    description:
      'Formation approfondie sur Microsoft Excel pour les professionnels : tableaux croisés dynamiques, macros VBA, Power Query.',
    imageUrl: '/images/placeholders/placeholder-business.jpg',
    duration: '40 heures (5 jours intensifs)',
    prerequisites: "Utilisation courante d'Excel",
    objectives: 'Créer des tableaux de bord dynamiques\nAutomatiser vos tâches répétitives',
    targetAudience: 'Comptables, financiers, responsables commerciaux',
    price: 450,
    currency: 'TND',
    status: 'PUBLISHED',
    publishedAt: nowIso,
    order: 5,
    createdAt: nowIso,
    updatedAt: nowIso,
    categoryIds: ['10000000-0000-0000-0000-000000000003'],
  },
  {
    id: '20000000-0000-0000-0000-000000000012',
    title: 'Photoshop et Design Graphique',
    slug: 'photoshop-design-graphique',
    shortDescription: 'Créez des visuels professionnels avec Adobe Photoshop.',
    description:
      'Formation complète en design graphique et retouche photo avec Adobe Photoshop.',
    imageUrl: '/images/placeholders/placeholder-creative.jpg',
    duration: '60 heures (3 semaines)',
    prerequisites: "Connaissance de base de l'informatique",
    objectives: "Maîtriser l'interface et les outils de Photoshop\nCréer des visuels pour le web et l'impression",
    targetAudience: 'Graphistes débutants, community managers, entrepreneurs',
    price: 750,
    currency: 'TND',
    status: 'PUBLISHED',
    publishedAt: nowIso,
    order: 6,
    createdAt: nowIso,
    updatedAt: nowIso,
    categoryIds: ['10000000-0000-0000-0000-000000000005'],
  },
];

const centerInfoStore = {
  id: 'center-info-1',
  name: 'MSN Académie Bouji',
  slogan: 'Votre partenaire pour le développement des compétences professionnelles',
  aboutText:
    "MSN Académie Bouji est un centre de formation professionnelle dédié à l'excellence et à l'innovation pédagogique. Nous proposons des formations de qualité dans divers domaines pour vous accompagner dans votre parcours professionnel.\n\nNotre équipe de formateurs expérimentés met tout en œuvre pour vous offrir une expérience d'apprentissage enrichissante et adaptée aux exigences du marché du travail.",
  missionText:
    "Former et accompagner les professionnels de demain en proposant des programmes de formation innovants, pratiques et adaptés aux besoins du marché. Nous nous engageons à offrir un environnement d'apprentissage stimulant et bienveillant.",
  visionText:
    'Devenir la référence en matière de formation professionnelle en Tunisie, en formant des talents compétents, confiants et prêts à relever les défis du monde professionnel moderne.',
  address: 'Rue Habib Bourguiba, au-dessus de Graeit',
  city: 'Moknine',
  region: 'Monastir',
  country: 'Tunisie',
  postalCode: '5050',
  phone: '24 012 300',
  secondaryPhone: null,
  email: 'msnboujiacademie@gmail.com',
  mapLatitude: 35.6311,
  mapLongitude: 10.9016,
  logoUrl: '/logo.png',
  createdAt: nowIso,
  updatedAt: nowIso,
};

const galleryStore = [
  {
    id: 'gal-1',
    title: 'Espace Formation Informatique',
    altText: 'Salle de formation informatique MSN Académie Bouji',
    imageUrl: '/images/placeholders/placeholder-tech.jpg',
    thumbnailUrl: '/images/placeholders/placeholder-tech.jpg',
    order: 1,
    isActive: true,
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: 'gal-2',
    title: 'Atelier Design & Multimédia',
    altText: 'Atelier design graphique MSN Académie Bouji',
    imageUrl: '/images/placeholders/placeholder-creative.jpg',
    thumbnailUrl: '/images/placeholders/placeholder-creative.jpg',
    order: 2,
    isActive: true,
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: 'gal-3',
    title: 'Formation Langues & Communication',
    altText: 'Session de formation en langues',
    imageUrl: '/images/placeholders/placeholder-languages.jpg',
    thumbnailUrl: '/images/placeholders/placeholder-languages.jpg',
    order: 3,
    isActive: true,
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: 'gal-4',
    title: 'Séminaire Gestion & Management',
    altText: 'Séminaire management MSN Académie Bouji',
    imageUrl: '/images/placeholders/placeholder-business.jpg',
    thumbnailUrl: '/images/placeholders/placeholder-business.jpg',
    order: 4,
    isActive: true,
    createdAt: nowIso,
    updatedAt: nowIso,
  },
];

const contactsStore: Array<{
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  isRead: boolean;
  createdAt: string;
}> = [
  {
    id: 'contact-1',
    fullName: 'Amine Ben Salah',
    email: 'amine.bensalah@example.com',
    phone: '+216 22 123 456',
    subject: 'Renseignement sur la formation Développement Web Full Stack',
    message: 'Bonjour, je souhaite connaître la date de la prochaine session de formation Développement Web Full Stack. Merci !',
    isRead: false,
    createdAt: nowIso,
  },
];

const socialLinksStore = [
  {
    id: 'soc-1',
    platform: 'FACEBOOK' as const,
    url: 'https://www.facebook.com',
    order: 1,
    isActive: true,
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: 'soc-2',
    platform: 'INSTAGRAM' as const,
    url: 'https://www.instagram.com',
    order: 2,
    isActive: true,
    createdAt: nowIso,
    updatedAt: nowIso,
  },
];

const mockAdminUser = {
  id: 'admin-1',
  email: 'admin@msn-academie.tn',
  firstName: 'Super',
  lastName: 'Admin',
  role: { id: 'role-super-admin', name: 'SUPER_ADMIN' },
  isActive: true,
  lastLoginAt: nowIso,
  createdAt: nowIso,
  updatedAt: nowIso,
};

function toPublicFormation(f: MockFormation) {
  const cat = categoriesStore.find((c) => f.categoryIds.includes(c.id)) || null;
  return {
    id: f.id,
    title: f.title,
    slug: f.slug,
    shortDescription: f.shortDescription,
    description: f.description,
    imageUrl: f.imageUrl,
    duration: f.duration,
    prerequisites: f.prerequisites,
    objectives: f.objectives,
    targetAudience: f.targetAudience,
    price: f.price,
    currency: f.currency,
    categoryId: cat?.id || null,
    categoryName: cat?.name || null,
    categorySlug: cat?.slug || null,
  };
}

function toAdminFormation(f: MockFormation) {
  const cats = categoriesStore
    .filter((c) => f.categoryIds.includes(c.id))
    .map((c) => ({ id: c.id, name: c.name, slug: c.slug }));
  return {
    ...f,
    categories: cats,
  };
}

export function handleMockRequest(endpoint: string, method = 'GET', body?: unknown): unknown {
  const cleanPath = endpoint.split('?')[0];

  // Public Endpoints
  if (cleanPath === '/categories/public' && method === 'GET') {
    return categoriesStore.filter((c) => c.status === 'ACTIVE');
  }
  if (cleanPath.startsWith('/categories/public/') && method === 'GET') {
    const slug = cleanPath.replace('/categories/public/', '');
    const cat = categoriesStore.find((c) => c.slug === slug);
    return cat || categoriesStore[0];
  }
  if (cleanPath === '/formations/public' && method === 'GET') {
    return formationsStore.filter((f) => f.status === 'PUBLISHED').map(toPublicFormation);
  }
  if (cleanPath.startsWith('/formations/public/by-category/') && method === 'GET') {
    const catSlug = cleanPath.replace('/formations/public/by-category/', '');
    const cat = categoriesStore.find((c) => c.slug === catSlug);
    if (!cat) return [];
    return formationsStore
      .filter((f) => f.status === 'PUBLISHED' && f.categoryIds.includes(cat.id))
      .map(toPublicFormation);
  }
  if (cleanPath.startsWith('/formations/public/') && method === 'GET') {
    const slug = cleanPath.replace('/formations/public/', '');
    const f = formationsStore.find((item) => item.slug === slug) || formationsStore[0];
    return toPublicFormation(f);
  }
  if (cleanPath === '/center-info/public' && method === 'GET') {
    return centerInfoStore;
  }
  if (cleanPath === '/gallery-images/public' && method === 'GET') {
    const active = galleryStore.filter((g) => g.isActive);
    return { data: active, total: active.length };
  }
  if (cleanPath === '/social-links/public' && method === 'GET') {
    return socialLinksStore.filter((s) => s.isActive);
  }
  if (cleanPath === '/contacts' && method === 'POST') {
    const payload = (body || {}) as Record<string, string>;
    contactsStore.unshift({
      id: `contact-${Date.now()}`,
      fullName: payload.fullName || 'Visiteur',
      email: payload.email || 'visiteur@example.com',
      phone: payload.phone || null,
      subject: payload.subject || 'Demande de contact',
      message: payload.message || '',
      isRead: false,
      createdAt: new Date().toISOString(),
    });
    return {
      success: true,
      message: 'Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.',
    };
  }

  // Admin Auth Endpoints
  if (cleanPath === '/auth/login' && method === 'POST') {
    return {
      accessToken: 'mock-jwt-token-msn-academie',
      expiresIn: '7d',
      user: mockAdminUser,
    };
  }
  if (cleanPath === '/auth/me' && method === 'GET') {
    return mockAdminUser;
  }
  if (cleanPath === '/auth/logout' && method === 'POST') {
    return {};
  }
  if (cleanPath === '/auth/refresh' && method === 'POST') {
    return { accessToken: 'mock-jwt-token-msn-academie', expiresIn: '7d' };
  }

  // Admin CRUD Endpoints
  if (cleanPath === '/formations' && method === 'GET') {
    return formationsStore.map(toAdminFormation);
  }
  if (cleanPath.startsWith('/formations/') && method === 'GET') {
    const id = cleanPath.replace('/formations/', '');
    const f = formationsStore.find((item) => item.id === id) || formationsStore[0];
    return toAdminFormation(f);
  }
  if (cleanPath === '/categories' && method === 'GET') {
    return categoriesStore;
  }
  if (cleanPath.startsWith('/categories/') && method === 'GET') {
    const id = cleanPath.replace('/categories/', '');
    return categoriesStore.find((c) => c.id === id) || categoriesStore[0];
  }
  if (cleanPath === '/contacts' && method === 'GET') {
    return { data: contactsStore, total: contactsStore.length };
  }
  if (cleanPath === '/gallery-images' && method === 'GET') {
    return galleryStore;
  }
  if (cleanPath === '/center-info' && method === 'GET') {
    return centerInfoStore;
  }
  if (cleanPath === '/social-links' && method === 'GET') {
    return socialLinksStore;
  }
  if (cleanPath === '/admin-users' && method === 'GET') {
    return {
      data: [mockAdminUser],
      meta: { total: 1, page: 1, limit: 10, totalPages: 1, hasNext: false, hasPrev: false },
    };
  }
  if (cleanPath === '/roles' && method === 'GET') {
    return [
      { id: 'role-super-admin', name: 'SUPER_ADMIN', description: 'Super Administrateur', createdAt: nowIso, updatedAt: nowIso },
      { id: 'role-admin', name: 'ADMIN', description: 'Administrateur', createdAt: nowIso, updatedAt: nowIso },
      { id: 'role-editor', name: 'EDITOR', description: 'Éditeur', createdAt: nowIso, updatedAt: nowIso },
    ];
  }

  return {};
}
