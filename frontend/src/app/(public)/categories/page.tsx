import { Metadata } from 'next';
import { Layers } from 'lucide-react';
import { Section, EmptyState, ErrorMessage } from '@/components/ui';
import { CategoryGrid } from '@/components/categories';
import { getCategories } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Catégories de Formation | MSN Académie Bouji',
  description:
    'Explorez nos différentes catégories de formation. MSN Académie Bouji propose des formations certifiées dans de nombreux domaines professionnels.',
};

export const revalidate = 60; // Revalidate cache every 60 seconds

export default async function CategoriesPage() {
  let categories: Awaited<ReturnType<typeof getCategories>> = [];
  let error: string | null = null;

  try {
    categories = await getCategories();
  } catch (e) {
    error = e instanceof Error ? e.message : 'Une erreur est survenue';
  }

  return (
    <>
      {/* ── Page hero ── */}
      <section
        className="relative overflow-hidden bg-deep-green"
        aria-labelledby="categories-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 text-sm text-white/70 mb-6 select-none">
              <Layers className="w-4 h-4" aria-hidden="true" />
              {categories.length} catégorie{categories.length !== 1 ? 's' : ''} disponible{categories.length !== 1 ? 's' : ''}
            </span>

            <h1
              id="categories-heading"
              className="font-display font-semibold text-white"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
            >
              Catégories de{' '}
              <span className="text-coral">Formation</span>
            </h1>

            <p className="mt-5 text-lg text-white/65 leading-relaxed max-w-2xl">
              Parcourez nos différents domaines de spécialisation et trouvez
              votre voie vers le succès professionnel.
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

      {/* ── Grid ── */}
      <section className="bg-canvas" aria-label="Liste des catégories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {error ? (
            <ErrorMessage
              title="Impossible de charger les catégories"
              message={error}
            />
          ) : categories.length === 0 ? (
            <EmptyState
              icon="categories"
              title="Aucune catégorie disponible"
              description="Revenez bientôt pour découvrir nos catégories de formation."
            />
          ) : (
            <CategoryGrid categories={categories} />
          )}
        </div>
      </section>
    </>
  );
}
