import { Metadata } from 'next';
import { BookOpen } from 'lucide-react';
import { FormationsClientPage } from '@/components/formations';
import { getFormations, getFormationsByCategory } from '@/lib/api/formations';
import { getCategories } from '@/lib/api';

// Force dynamic rendering — prevents stale data baked in at build time
// (Render free tier may be asleep during Vercel builds)
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Nos Formations | MSN Académie Bouji',
  description:
    'Découvrez notre catalogue complet de formations professionnelles. MSN Académie Bouji vous accompagne dans le développement de vos compétences.',
};

interface FormationsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function FormationsPage({ searchParams }: FormationsPageProps) {
  const { category: categoryParam = '' } = await searchParams;

  // Parallel fetch — categories for dropdown, formations for initial grid
  const [categoriesResult, formationsResult] = await Promise.allSettled([
    getCategories(),
    categoryParam ? getFormationsByCategory(categoryParam) : getFormations(),
  ]);

  const categories = categoriesResult.status === 'fulfilled' ? categoriesResult.value : [];
  const initialFormations = formationsResult.status === 'fulfilled' ? formationsResult.value : [];

  // Resolve the active category label for the page badge
  const activeCategory = categories.find((c) => c.slug === categoryParam);

  return (
    <>
      {/* ── Page hero ── */}
      <section className="relative overflow-hidden bg-deep-green" aria-labelledby="formations-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 text-sm text-white/70 mb-6 select-none">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              {activeCategory
                ? activeCategory.name
                : `${initialFormations.length} formation${initialFormations.length !== 1 ? 's' : ''} disponible${initialFormations.length !== 1 ? 's' : ''}`}
            </span>

            <h1
              id="formations-heading"
              className="font-display font-semibold text-white"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
            >
              Nos{' '}
              <span className="text-coral">Formations</span>
            </h1>

            <p className="mt-5 text-lg text-white/65 leading-relaxed max-w-2xl">
              Explorez notre catalogue complet de formations professionnelles et trouvez
              celle qui correspond à vos objectifs de carrière.
            </p>
          </div>
        </div>

        {/* Subtle bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(0,60,51,0.5) 0%, transparent 100%)' }}
          aria-hidden="true"
        />
      </section>

      {/* ── Filter + Grid ── */}
      <section className="bg-canvas" aria-label="Liste des formations">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <FormationsClientPage
            initialFormations={initialFormations}
            initialCategory={categoryParam}
            categories={categories.map((c) => ({ id: c.id, name: c.name, slug: c.slug }))}
          />
        </div>
      </section>
    </>
  );
}
