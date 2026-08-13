import { PrismaClient, FormationStatus } from '@prisma/client';

const prisma = new PrismaClient();

export interface FormationSeedData {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  duration: string;
  prerequisites: string;
  objectives: string;
  targetAudience: string;
  price: number;
  currency: string;
  status: FormationStatus;
  order: number;
  categoryIds: string[]; // For junction table
}

export const formationsData: FormationSeedData[] = [
  // ============================================
  // INFORMATIQUE & DÉVELOPPEMENT
  // ============================================
  {
    id: '20000000-0000-0000-0000-000000000001',
    title: 'Développement Web Full Stack',
    slug: 'developpement-web-full-stack',
    shortDescription: 'Maîtrisez le développement web moderne avec HTML, CSS, JavaScript, React et Node.js.',
    description: `Formation complète en développement web, de la conception à la mise en production.

تكوين شامل في تطوير الويب، من التصميم إلى الإنتاج.

Ce programme intensif vous permet d'acquérir toutes les compétences nécessaires pour devenir développeur web professionnel. Vous apprendrez à créer des applications web modernes en utilisant les technologies les plus demandées sur le marché.

**Contenu de la formation :**
- Fondamentaux du web : HTML5, CSS3, JavaScript ES6+
- Frontend avancé : React.js, Redux, responsive design
- Backend : Node.js, Express, API REST
- Base de données : PostgreSQL, MongoDB
- Déploiement : Git, Docker, CI/CD

**Méthodologie :**
Approche projet avec réalisation d'applications réelles. Chaque module se termine par un projet pratique évalué par nos formateurs.

التعلم عبر المشاريع الحقيقية مع تقييم مستمر من المدربين المختصين.`,
    duration: '4 mois (320 heures)',
    prerequisites: `- Connaissances de base en informatique
- Maîtrise de l'outil informatique
- Motivation et disponibilité pour les travaux pratiques`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Concevoir et développer des sites web professionnels
- Créer des applications web interactives avec React
- Développer des API REST avec Node.js
- Déployer vos applications sur le cloud
- Travailler en équipe avec les outils modernes (Git, Agile)`,
    targetAudience: `- Jeunes diplômés souhaitant se reconvertir dans le développement web
- Professionnels IT voulant actualiser leurs compétences
- Entrepreneurs souhaitant créer leur propre plateforme web
- Toute personne motivée par le développement informatique`,
    price: 2500,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 1,
    categoryIds: ['10000000-0000-0000-0000-000000000001'],
  },
  {
    id: '20000000-0000-0000-0000-000000000002',
    title: 'Développement d\'Applications Mobiles',
    slug: 'developpement-applications-mobiles',
    shortDescription: 'Apprenez à créer des applications iOS et Android avec React Native.',
    description: `Devenez développeur mobile et créez des applications pour smartphones et tablettes.

تعلم تطوير تطبيقات الهاتف المحمول لنظامي iOS و Android.

Le marché des applications mobiles est en pleine expansion. Cette formation vous donne les compétences pour concevoir, développer et publier des applications mobiles professionnelles.

**Programme détaillé :**
- Fondamentaux du développement mobile
- React Native : composants, navigation, state management
- Intégration d'APIs et services backend
- Publication sur App Store et Google Play
- Tests et optimisation des performances

**Projets réalisés :**
- Application de gestion de tâches
- Application e-commerce complète
- Application de géolocalisation

مشاريع تطبيقية حقيقية مع نشر على متاجر التطبيقات.`,
    duration: '3 mois (240 heures)',
    prerequisites: `- Bases en programmation JavaScript
- Connaissance des concepts web (HTML, CSS)
- Possession d'un smartphone pour les tests`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Développer des applications mobiles cross-platform
- Maîtriser React Native et son écosystème
- Intégrer des services backend et APIs tierces
- Publier vos applications sur les stores officiels
- Optimiser les performances de vos applications`,
    targetAudience: `- Développeurs web souhaitant se diversifier vers le mobile
- Étudiants en informatique
- Entrepreneurs avec un projet d'application mobile
- Professionnels IT en reconversion`,
    price: 1800,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 2,
    categoryIds: ['10000000-0000-0000-0000-000000000001'],
  },
  {
    id: '20000000-0000-0000-0000-000000000003',
    title: 'Administration Systèmes et Réseaux',
    slug: 'administration-systemes-reseaux',
    shortDescription: 'Gérez les infrastructures informatiques avec Linux et Windows Server.',
    description: `Formation professionnelle en administration des systèmes et réseaux informatiques.

تكوين مهني في إدارة الأنظمة والشبكات الحاسوبية.

Les entreprises ont besoin d'administrateurs systèmes compétents pour gérer leurs infrastructures. Cette formation vous prépare à ce métier essentiel avec une approche pratique et orientée entreprise.

**Modules de formation :**
- Administration Linux (Ubuntu, CentOS)
- Windows Server et Active Directory
- Réseaux : TCP/IP, DNS, DHCP, VPN
- Virtualisation : VMware, Proxmox
- Sécurité informatique et pare-feu

**Certifications préparées :**
- Linux Professional Institute (LPI)
- Microsoft Certified (optionnel)

الإعداد للشهادات المهنية المعترف بها دوليًا.`,
    duration: '3 mois (240 heures)',
    prerequisites: `- Connaissances de base en informatique
- Familiarité avec les systèmes d'exploitation
- Notions de base en réseau appréciées`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Installer et configurer des serveurs Linux et Windows
- Administrer un réseau d'entreprise
- Mettre en place des solutions de virtualisation
- Assurer la sécurité des systèmes
- Diagnostiquer et résoudre les incidents`,
    targetAudience: `- Techniciens informatiques souhaitant évoluer
- Jeunes diplômés en informatique
- Autodidactes voulant se professionnaliser
- Professionnels IT en reconversion`,
    price: 1600,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 3,
    categoryIds: ['10000000-0000-0000-0000-000000000001'],
  },

  // ============================================
  // LANGUES & COMMUNICATION
  // ============================================
  {
    id: '20000000-0000-0000-0000-000000000004',
    title: 'Français Professionnel',
    slug: 'francais-professionnel',
    shortDescription: 'Perfectionnez votre français pour exceller dans le monde du travail.',
    description: `Formation intensive en français professionnel adaptée aux exigences du marché tunisien.

تكوين مكثف في اللغة الفرنسية المهنية يتناسب مع متطلبات سوق العمل التونسي.

La maîtrise du français professionnel est un atout majeur sur le marché du travail tunisien. Notre formation vous permet d'acquérir les compétences linguistiques nécessaires pour communiquer efficacement en milieu professionnel.

**Axes de formation :**
- Communication orale professionnelle
- Rédaction de documents d'entreprise
- Correspondance commerciale
- Techniques de présentation
- Vocabulaire sectoriel (commerce, technique, juridique)

**Méthode pédagogique :**
Mises en situation réelles, jeux de rôle, ateliers d'écriture et présentations orales.

تدريب عملي مع محاكاة المواقف المهنية الحقيقية.`,
    duration: '2 mois (80 heures)',
    prerequisites: `- Niveau intermédiaire en français (B1 minimum)
- Motivation pour améliorer ses compétences linguistiques`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Conduire des réunions professionnelles en français
- Rédiger des emails, rapports et propositions commerciales
- Présenter un projet devant un public
- Négocier avec des partenaires francophones
- Maîtriser le vocabulaire professionnel courant`,
    targetAudience: `- Cadres et employés d'entreprises
- Commerciaux travaillant avec des clients francophones
- Étudiants préparant leur entrée sur le marché du travail
- Toute personne souhaitant améliorer son français professionnel`,
    price: 650,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 4,
    categoryIds: ['10000000-0000-0000-0000-000000000002'],
  },
  {
    id: '20000000-0000-0000-0000-000000000005',
    title: 'Anglais des Affaires',
    slug: 'anglais-des-affaires',
    shortDescription: 'Développez vos compétences en anglais pour réussir à l\'international.',
    description: `Formation complète en anglais des affaires pour les professionnels tunisiens.

تكوين شامل في اللغة الإنجليزية التجارية للمحترفين التونسيين.

L'anglais est devenu indispensable dans le monde des affaires. Cette formation vous permet de communiquer avec confiance dans un environnement professionnel international.

**Programme de formation :**
- Business English fondamental
- Correspondance et emails professionnels
- Négociation et réunions en anglais
- Présentations et pitchs commerciaux
- Anglais téléphonique

**Points forts :**
- Formateurs natifs ou bilingues
- Petits groupes (8 participants maximum)
- Supports authentiques (presse, vidéos, documents d'entreprise)

مدربون ناطقون بالإنجليزية مع مواد تعليمية أصلية.`,
    duration: '3 mois (120 heures)',
    prerequisites: `- Niveau intermédiaire en anglais (A2/B1)
- Test de positionnement gratuit disponible`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Participer activement à des réunions en anglais
- Rédiger des documents professionnels en anglais
- Négocier avec des partenaires anglophones
- Réaliser des présentations commerciales
- Gérer les appels téléphoniques en anglais`,
    targetAudience: `- Cadres et managers d'entreprises internationales
- Commerciaux export
- Entrepreneurs visant le marché international
- Professionnels souhaitant booster leur carrière`,
    price: 950,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 5,
    categoryIds: ['10000000-0000-0000-0000-000000000002'],
  },
  {
    id: '20000000-0000-0000-0000-000000000006',
    title: 'Allemand pour Débutants',
    slug: 'allemand-pour-debutants',
    shortDescription: 'Initiez-vous à la langue allemande, partenaire économique majeur de la Tunisie.',
    description: `Formation en langue allemande adaptée au contexte professionnel tunisien.

تعلم اللغة الألمانية المكيفة مع السياق المهني التونسي.

L'Allemagne est l'un des principaux partenaires économiques de la Tunisie. Maîtriser l'allemand ouvre des portes vers des opportunités professionnelles uniques.

**Contenu du programme :**
- Niveau A1 : bases de la communication
- Niveau A2 : consolidation et autonomie
- Allemand professionnel : vocabulaire de base
- Culture et pratiques commerciales allemandes

**Certification :**
Préparation aux examens Goethe-Institut (A1, A2)

الإعداد لامتحانات معهد غوته المعترف بها دوليًا.`,
    duration: '4 mois (160 heures)',
    prerequisites: `- Aucun prérequis en allemand
- Motivation et régularité dans l'apprentissage`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Vous présenter et communiquer dans des situations simples
- Comprendre des textes et documents de base
- Rédiger des messages courts en allemand
- Connaître les bases de la culture professionnelle allemande
- Préparer la certification Goethe A2`,
    targetAudience: `- Professionnels travaillant avec des entreprises allemandes
- Candidats à l'immigration vers l'Allemagne
- Étudiants souhaitant poursuivre leurs études en Allemagne
- Toute personne intéressée par la langue allemande`,
    price: 1200,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 6,
    categoryIds: ['10000000-0000-0000-0000-000000000002'],
  },

  // ============================================
  // BUREAUTIQUE & PRODUCTIVITÉ
  // ============================================
  {
    id: '20000000-0000-0000-0000-000000000007',
    title: 'Microsoft Excel Avancé',
    slug: 'microsoft-excel-avance',
    shortDescription: 'Maîtrisez les fonctions avancées d\'Excel pour l\'analyse de données.',
    description: `Formation approfondie sur Microsoft Excel pour les professionnels.

تكوين متقدم في برنامج مايكروسوفت إكسل للمحترفين.

Excel est l'outil incontournable pour la gestion et l'analyse de données en entreprise. Cette formation avancée vous permet d'exploiter pleinement ses capacités.

**Programme complet :**
- Fonctions avancées (RECHERCHEV, INDEX-EQUIV, SI imbriqués)
- Tableaux croisés dynamiques et segments
- Graphiques avancés et dashboards
- Introduction aux macros VBA
- Power Query et Power Pivot

**Livrables de formation :**
- Modèles Excel professionnels prêts à l'emploi
- Tableau de bord de gestion personnalisé

قوالب إكسل احترافية جاهزة للاستخدام.`,
    duration: '40 heures (5 jours intensifs)',
    prerequisites: `- Utilisation courante d'Excel
- Connaissance des formules de base (SOMME, MOYENNE, SI)`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Créer des tableaux de bord dynamiques
- Automatiser vos tâches répétitives
- Analyser de grandes quantités de données
- Présenter vos données avec des graphiques professionnels
- Créer des macros simples pour gagner du temps`,
    targetAudience: `- Comptables et financiers
- Responsables commerciaux
- Chargés de reporting
- Tout professionnel utilisant Excel quotidiennement`,
    price: 450,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 7,
    categoryIds: ['10000000-0000-0000-0000-000000000003'],
  },
  {
    id: '20000000-0000-0000-0000-000000000008',
    title: 'Pack Office Complet',
    slug: 'pack-office-complet',
    shortDescription: 'Maîtrisez Word, Excel, PowerPoint et Outlook pour le travail quotidien.',
    description: `Formation complète sur la suite Microsoft Office pour une productivité optimale.

تكوين شامل على حزمة مايكروسوفت أوفيس لإنتاجية مثالية.

La maîtrise des outils bureautiques est essentielle dans presque tous les métiers. Cette formation vous donne les compétences pour utiliser efficacement les applications Office.

**Modules de formation :**

**Word :**
- Mise en forme professionnelle de documents
- Styles, sommaires et références
- Publipostage et formulaires

**Excel :**
- Formules et fonctions essentielles
- Tableaux et graphiques
- Gestion de données

**PowerPoint :**
- Création de présentations impactantes
- Animations et transitions professionnelles
- Design et mise en page

**Outlook :**
- Gestion efficace des emails
- Calendrier et planification
- Organisation et productivité`,
    duration: '60 heures (3 semaines)',
    prerequisites: `- Connaissances de base en informatique
- Maîtrise du clavier et de la souris`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Créer des documents Word professionnels
- Gérer des données et créer des graphiques dans Excel
- Réaliser des présentations PowerPoint efficaces
- Organiser votre travail avec Outlook
- Gagner en productivité dans votre travail quotidien`,
    targetAudience: `- Secrétaires et assistants administratifs
- Employés de bureau
- Étudiants et demandeurs d'emploi
- Toute personne souhaitant améliorer sa maîtrise bureautique`,
    price: 550,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 8,
    categoryIds: ['10000000-0000-0000-0000-000000000003'],
  },

  // ============================================
  // GESTION & MANAGEMENT
  // ============================================
  {
    id: '20000000-0000-0000-0000-000000000009',
    title: 'Initiation à la Comptabilité',
    slug: 'initiation-comptabilite',
    shortDescription: 'Acquérez les bases de la comptabilité générale selon les normes tunisiennes.',
    description: `Formation pratique en comptabilité générale adaptée au contexte tunisien.

تكوين عملي في المحاسبة العامة مكيف مع السياق التونسي.

La comptabilité est le langage des affaires. Cette formation vous donne les fondamentaux pour comprendre et tenir une comptabilité d'entreprise conformément à la réglementation tunisienne.

**Programme de formation :**
- Principes fondamentaux de la comptabilité
- Plan comptable tunisien
- Enregistrement des opérations courantes
- États financiers : bilan et compte de résultat
- Déclarations fiscales de base (TVA, TCL)

**Approche pratique :**
Exercices sur cas réels d'entreprises tunisiennes avec utilisation de logiciels comptables.

تمارين على حالات حقيقية لشركات تونسية مع استخدام البرامج المحاسبية.`,
    duration: '2 mois (80 heures)',
    prerequisites: `- Niveau baccalauréat ou équivalent
- Bonne maîtrise du calcul
- Connaissance de base d'Excel`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Comprendre le fonctionnement comptable d'une entreprise
- Enregistrer les opérations courantes
- Établir un bilan et un compte de résultat
- Préparer les déclarations fiscales de base
- Utiliser un logiciel de comptabilité`,
    targetAudience: `- Entrepreneurs et créateurs d'entreprise
- Employés souhaitant évoluer vers la comptabilité
- Étudiants en gestion et commerce
- Toute personne intéressée par la comptabilité`,
    price: 700,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 9,
    categoryIds: ['10000000-0000-0000-0000-000000000004'],
  },
  {
    id: '20000000-0000-0000-0000-000000000010',
    title: 'Gestion des Ressources Humaines',
    slug: 'gestion-ressources-humaines',
    shortDescription: 'Maîtrisez les fondamentaux de la GRH pour gérer efficacement vos équipes.',
    description: `Formation complète en gestion des ressources humaines pour managers et responsables RH.

تكوين شامل في إدارة الموارد البشرية للمدراء ومسؤولي الموارد البشرية.

La gestion des ressources humaines est un levier stratégique pour la performance de l'entreprise. Cette formation vous donne les outils pour recruter, former et fidéliser vos collaborateurs.

**Modules de formation :**
- Recrutement et intégration
- Gestion administrative du personnel
- Formation et développement des compétences
- Évaluation et gestion des performances
- Droit du travail tunisien
- Gestion de la paie

**Études de cas :**
Analyse de situations réelles d'entreprises tunisiennes avec élaboration de solutions pratiques.

تحليل حالات حقيقية لشركات تونسية مع تطوير حلول عملية.`,
    duration: '2 mois (80 heures)',
    prerequisites: `- Niveau licence ou expérience professionnelle équivalente
- Intérêt pour les métiers des ressources humaines`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Conduire un processus de recrutement efficace
- Gérer l'administration du personnel
- Mettre en place un plan de formation
- Évaluer les performances des collaborateurs
- Appliquer les bases du droit du travail tunisien`,
    targetAudience: `- Responsables RH et assistants RH
- Managers et chefs d'équipe
- Entrepreneurs et dirigeants de PME
- Professionnels souhaitant évoluer vers les RH`,
    price: 800,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 10,
    categoryIds: ['10000000-0000-0000-0000-000000000004'],
  },
  {
    id: '20000000-0000-0000-0000-000000000011',
    title: 'Gestion de Projet',
    slug: 'gestion-de-projet',
    shortDescription: 'Apprenez à planifier, exécuter et clôturer vos projets avec succès.',
    description: `Formation en gestion de projet selon les méthodologies internationales.

تكوين في إدارة المشاريع وفق المنهجيات الدولية.

La gestion de projet est une compétence clé dans tous les secteurs d'activité. Cette formation vous enseigne les méthodes et outils pour mener vos projets à bien.

**Programme détaillé :**
- Fondamentaux de la gestion de projet
- Méthodologies : classique (PMI) et Agile (Scrum)
- Planification et estimation
- Gestion des risques et des parties prenantes
- Outils de gestion de projet (MS Project, Trello, Jira)
- Communication et leadership de projet

**Projet fil rouge :**
Simulation d'un projet réel avec toutes les phases de gestion.

محاكاة مشروع حقيقي مع جميع مراحل الإدارة.`,
    duration: '40 heures (2 semaines intensives)',
    prerequisites: `- Expérience professionnelle souhaitée
- Connaissance de base des outils bureautiques`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Définir le périmètre et les objectifs d'un projet
- Planifier et ordonnancer les tâches
- Gérer les ressources et le budget
- Identifier et traiter les risques
- Communiquer efficacement avec les parties prenantes`,
    targetAudience: `- Chefs de projet débutants ou confirmés
- Managers et responsables d'équipe
- Consultants et freelances
- Toute personne amenée à gérer des projets`,
    price: 600,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 11,
    categoryIds: ['10000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000001'],
  },

  // ============================================
  // DESIGN & MULTIMÉDIA
  // ============================================
  {
    id: '20000000-0000-0000-0000-000000000012',
    title: 'Photoshop et Design Graphique',
    slug: 'photoshop-design-graphique',
    shortDescription: 'Créez des visuels professionnels avec Adobe Photoshop.',
    description: `Formation complète en design graphique et retouche photo avec Adobe Photoshop.

تكوين شامل في التصميم الجرافيكي وتعديل الصور باستخدام أدوبي فوتوشوب.

Photoshop est l'outil de référence pour la création graphique et la retouche d'images. Cette formation vous permet de maîtriser ses fonctionnalités pour créer des visuels professionnels.

**Contenu de la formation :**
- Interface et outils de base
- Gestion des calques et masques
- Retouche et correction d'images
- Création de compositions graphiques
- Effets spéciaux et styles
- Exportation pour le web et l'impression

**Projets pratiques :**
- Création d'une affiche publicitaire
- Retouche portrait professionnelle
- Montage photo créatif

مشاريع إبداعية حقيقية من التصميم إلى التنفيذ.`,
    duration: '60 heures (3 semaines)',
    prerequisites: `- Connaissance de base de l'informatique
- Sensibilité artistique appréciée`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Maîtriser l'interface et les outils de Photoshop
- Retoucher et améliorer des photos
- Créer des visuels pour le web et les réseaux sociaux
- Réaliser des montages photo professionnels
- Préparer des fichiers pour l'impression`,
    targetAudience: `- Graphistes débutants
- Photographes souhaitant maîtriser la retouche
- Community managers
- Entrepreneurs créant leurs propres visuels`,
    price: 750,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 12,
    categoryIds: ['10000000-0000-0000-0000-000000000005'],
  },
  {
    id: '20000000-0000-0000-0000-000000000013',
    title: 'Montage Vidéo avec Premiere Pro',
    slug: 'montage-video-premiere-pro',
    shortDescription: 'Apprenez le montage vidéo professionnel avec Adobe Premiere Pro.',
    description: `Formation professionnelle en montage vidéo avec Adobe Premiere Pro.

تكوين مهني في المونتاج الفيديو باستخدام أدوبي بريمير برو.

La vidéo est devenue incontournable dans la communication digitale. Cette formation vous enseigne les techniques de montage pour créer des vidéos de qualité professionnelle.

**Programme de formation :**
- Interface et workflow de Premiere Pro
- Import et organisation des médias
- Techniques de montage et transitions
- Correction colorimétrique
- Mixage audio et sound design
- Effets visuels et titrage
- Export et compression

**Projet final :**
Réalisation d'un film court-métrage ou d'une vidéo promotionnelle.

إنتاج فيلم قصير أو فيديو ترويجي كمشروع نهائي.`,
    duration: '60 heures (3 semaines)',
    prerequisites: `- Connaissance de base de l'informatique
- Ordinateur performant pour les exercices pratiques`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Maîtriser l'interface de Premiere Pro
- Organiser et monter vos séquences vidéo
- Appliquer des corrections colorimétriques
- Intégrer des effets et transitions professionnels
- Exporter vos vidéos pour différentes plateformes`,
    targetAudience: `- Vidéastes et YouTubers débutants
- Community managers
- Professionnels de la communication
- Passionnés de vidéo souhaitant se professionnaliser`,
    price: 850,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 13,
    categoryIds: ['10000000-0000-0000-0000-000000000005'],
  },

  // ============================================
  // MARKETING DIGITAL
  // ============================================
  {
    id: '20000000-0000-0000-0000-000000000014',
    title: 'Community Management',
    slug: 'community-management',
    shortDescription: 'Gérez et animez les réseaux sociaux pour développer votre communauté.',
    description: `Formation complète en community management et animation de réseaux sociaux.

تكوين شامل في إدارة المجتمعات الرقمية وتنشيط شبكات التواصل الاجتماعي.

Les réseaux sociaux sont devenus essentiels pour la communication des entreprises. Cette formation vous enseigne les techniques pour animer une communauté et développer la visibilité de votre marque.

**Modules de formation :**
- Stratégie social media
- Facebook et Instagram : fonctionnalités avancées
- LinkedIn pour les entreprises
- Création de contenu engageant
- Gestion de crise et modération
- Outils de planification et de reporting

**Ateliers pratiques :**
- Création d'un calendrier éditorial
- Rédaction de posts engageants
- Analyse des statistiques et optimisation

ورشات عملية مع حالات حقيقية لشركات تونسية.`,
    duration: '40 heures (2 semaines)',
    prerequisites: `- Utilisation personnelle des réseaux sociaux
- Bonne expression écrite en français`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Élaborer une stratégie social media
- Créer du contenu adapté à chaque plateforme
- Animer et développer une communauté
- Gérer les situations de crise en ligne
- Mesurer et analyser les performances`,
    targetAudience: `- Community managers débutants
- Responsables communication et marketing
- Entrepreneurs et auto-entrepreneurs
- Étudiants en communication et marketing`,
    price: 500,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 14,
    categoryIds: ['10000000-0000-0000-0000-000000000006'],
  },
  {
    id: '20000000-0000-0000-0000-000000000015',
    title: 'SEO et Référencement Web',
    slug: 'seo-referencement-web',
    shortDescription: 'Optimisez la visibilité de votre site web sur les moteurs de recherche.',
    description: `Formation approfondie en référencement naturel (SEO) pour améliorer votre visibilité en ligne.

تكوين معمق في تحسين محركات البحث لتعزيز ظهورك على الإنترنت.

Le référencement naturel est la clé pour attirer du trafic qualifié sur votre site web. Cette formation vous enseigne les techniques pour positionner votre site en première page de Google.

**Programme détaillé :**
- Fondamentaux du SEO et fonctionnement des moteurs
- Recherche de mots-clés et stratégie de contenu
- Optimisation on-page (titres, meta, structure)
- SEO technique (vitesse, mobile, indexation)
- Netlinking et autorité de domaine
- Outils SEO : Google Search Console, Semrush, Ahrefs

**Cas pratiques :**
Audit SEO complet d'un site web avec plan d'action personnalisé.

تدقيق كامل لموقع ويب مع خطة عمل مخصصة.`,
    duration: '40 heures (2 semaines)',
    prerequisites: `- Connaissance de base du web
- Avoir un site web ou projet de site est un plus`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Comprendre le fonctionnement des moteurs de recherche
- Identifier les mots-clés pertinents pour votre activité
- Optimiser les pages de votre site pour le SEO
- Analyser vos performances avec les outils appropriés
- Mettre en place une stratégie de netlinking`,
    targetAudience: `- Responsables marketing et communication
- Entrepreneurs et webmasters
- Rédacteurs web et content managers
- Développeurs web souhaitant élargir leurs compétences`,
    price: 550,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 15,
    categoryIds: ['10000000-0000-0000-0000-000000000006', '10000000-0000-0000-0000-000000000001'],
  },
  {
    id: '20000000-0000-0000-0000-000000000016',
    title: 'Publicité en Ligne (Google & Facebook Ads)',
    slug: 'publicite-en-ligne-ads',
    shortDescription: 'Maîtrisez la publicité digitale pour générer des leads et des ventes.',
    description: `Formation pratique sur la publicité en ligne avec Google Ads et Facebook Ads.

تكوين عملي على الإعلانات الرقمية باستخدام جوجل أدز وفيسبوك أدز.

La publicité en ligne permet de toucher votre audience cible avec précision. Cette formation vous enseigne comment créer et optimiser des campagnes publicitaires rentables.

**Programme de formation :**

**Google Ads :**
- Réseau de recherche et Display
- Création de campagnes et groupes d'annonces
- Ciblage et enchères
- Mesure des conversions

**Facebook & Instagram Ads :**
- Business Manager et Ads Manager
- Objectifs et formats publicitaires
- Audiences et ciblage avancé
- A/B testing et optimisation

**Budget et ROI :**
- Gestion budgétaire
- Calcul du retour sur investissement
- Optimisation des campagnes

تعلم كيفية حساب العائد على الاستثمار وتحسين حملاتك الإعلانية.`,
    duration: '40 heures (2 semaines)',
    prerequisites: `- Connaissance de base du marketing digital
- Compte Google et Facebook actifs`,
    objectives: `À l'issue de cette formation, vous serez capable de :
- Créer des campagnes Google Ads efficaces
- Maîtriser Facebook Ads Manager
- Définir des audiences ciblées pertinentes
- Mesurer et optimiser les performances
- Gérer un budget publicitaire efficacement`,
    targetAudience: `- Responsables marketing digital
- Entrepreneurs et e-commerçants
- Consultants en marketing
- Toute personne souhaitant maîtriser la publicité en ligne`,
    price: 650,
    currency: 'TND',
    status: FormationStatus.PUBLISHED,
    order: 16,
    categoryIds: ['10000000-0000-0000-0000-000000000006'],
  },
  {
    id: '356ab965-241c-4ab8-ba7f-9a6d48ef4120',
    title: 'DevOps',
    slug: 'devops',
    shortDescription: "Une formation DevOps vise à combler le fossé entre les équipes de développement (Dev) et d'exploitation (Ops) pour accélérer la livraison de logiciels de haute qualité",
    description: "Objectif : Acquérir les compétences pour automatiser les déploiements, gérer l'infrastructure de manière agile et améliorer la collaboration (culture CALMS).\n\nPublic Cible : Développeurs, administrateurs système, ingénieurs IT, chefs de projet, désirant obtenir un profil full-stack.\n\nPrérequis : Une expérience préalable dans un service informatique (développement, intégration, exploitation) est généralement nécessaire",
    duration: "4 mois (320 heures)",
    prerequisites: "1. Fondamentaux du Système (Indispensable)\nLinux : C'est le cœur du DevOps. Vous devez être à l'aise avec la ligne de commande (Bash), la gestion des permissions, des processus et des fichiers.\nRéseau : Comprendre le modèle OSI, le protocole TCP/IP, le DNS, le SSH et le fonctionnement des équilibreurs de charge (Load Balancers).\n\n2. Développement et Scripting\nScripting : Savoir automatiser des tâches simples avec Bash ou Python.\nGit : Maîtriser les bases du versionnage de code (commit, push, pull, branch) est obligatoire, car tout en DevOps est traité comme du code.\n\n3. Culture Informatique\nCycle de vie du logiciel (SDLC) : Comprendre comment on passe de l'idée d'une fonctionnalité à sa mise en production.\nVirtualisation : Avoir une idée de ce qu'est une machine virtuelle (VM) par rapport à un serveur physique.",
    objectives: "Briser les silos : Apprendre à faire travailler ensemble les développeurs et les opérationnels avec une responsabilité partagée.\nRéduire le \"Time-to-Market\" : Être capable de passer d'une idée de fonctionnalité à une mise en production en quelques heures plutôt qu'en quelques mois.\nAméliorer la fiabilité : Garantir que chaque mise à jour ne casse pas le système grâce à des tests automatisés.",
    targetAudience: "Développeurs ",
    price: 100,
    currency: "TND",
    status: FormationStatus.PUBLISHED,
    order: 17,
    categoryIds: ['10000000-0000-0000-0000-000000000001'],
  }
];

export async function seedFormations(): Promise<void> {
  console.log('📚 Seeding formations...');

  for (const formation of formationsData) {
    const { categoryIds, ...formationData } = formation;

    await prisma.formation.upsert({
      where: { slug: formationData.slug },
      update: {
        title: formationData.title,
        shortDescription: formationData.shortDescription,
        description: formationData.description,
        duration: formationData.duration,
        prerequisites: formationData.prerequisites,
        objectives: formationData.objectives,
        targetAudience: formationData.targetAudience,
        price: formationData.price,
        currency: formationData.currency,
        status: formationData.status,
        order: formationData.order,
        publishedAt: new Date(),
      },
      create: {
        id: formationData.id,
        title: formationData.title,
        slug: formationData.slug,
        shortDescription: formationData.shortDescription,
        description: formationData.description,
        duration: formationData.duration,
        prerequisites: formationData.prerequisites,
        objectives: formationData.objectives,
        targetAudience: formationData.targetAudience,
        price: formationData.price,
        currency: formationData.currency,
        status: formationData.status,
        order: formationData.order,
        publishedAt: new Date(),
      },
    });
  }

  console.log(`✅ ${formationsData.length} formations seeded`);
}

export async function cleanFormations(): Promise<void> {
  await prisma.formation.deleteMany({
    where: {
      id: { in: formationsData.map((f) => f.id) },
    },
  });
  console.log('🧹 Formations cleaned');
}
