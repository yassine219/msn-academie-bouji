import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { Container, Section, Button, EmptyState, ErrorMessage } from '@/components/ui';
import { FormationGrid } from '@/components/formations';
import { getCategoryBySlug, getFormationsByCategory } from '@/lib/api';
import { isValidImageUrl, resolveImageUrl } from '@/lib/utils/format';

// Force dynamic rendering — prevents stale data baked in at build time
export const dynamic = 'force-dynamic';

interface CategoryDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const category = await getCategoryBySlug(slug);
    return {
      title: `${category.name} | MSN Académie Bouji`,
      description:
        category.description?.split('\n')[0] ||
        `Découvrez nos formations dans la catégorie ${category.name}`,
    };
  } catch {
    return { title: 'Catégorie non trouvée' };
  }
}

export default async function CategoryDetailPage({ params }: CategoryDetailPageProps) {
  const { slug } = await params;

  const [categoryResult, formationsResult] = await Promise.allSettled([
    getCategoryBySlug(slug),
    getFormationsByCategory(slug),
  ]);

  if (categoryResult.status === 'rejected') {
    const msg = categoryResult.reason?.message || '';
    if (msg.includes('404')) notFound();
    return (
      <Container className="py-12">
        <ErrorMessage
          title="Erreur de chargement"
          message={msg || 'Impossible de charger la catégorie'}
        />
      </Container>
    );
  }

  const category = categoryResult.value;
  const formations = formationsResult.status === 'fulfilled' ? formationsResult.value : [];
  const formationsError =
    formationsResult.status === 'rejected'
      ? formationsResult.reason?.message || 'Impossible de charger les formations'
      : null;

  const hasImage = isValidImageUrl(category.imageUrl);

  return (
    <>
      {/* ── Category hero ── */}
      <div className="relative bg-primary" aria-labelledby="category-heading">
        {/* Background image */}
        <div className="relative h-[260px] md:h-[360px] overflow-hidden">
          {hasImage ? (
            <Image
              src={resolveImageUrl(category.imageUrl)}
              alt=""
              fill
              className="object-cover opacity-50"
              priority
              aria-hidden="true"
            />
          ) : (
            <div className="absolute inset-0 bg-deep-green" aria-hidden="true" />
          )}
          {/* Gradient — fades bottom into the text area */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Text overlay — sits at the bottom of the image area */}
        <Container className="absolute inset-x-0 bottom-0 pb-8">
          <div className="max-w-4xl">
            {/* Back link */}
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 text-sm text-coral/70 hover:text-coral transition-colors duration-150 mb-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-1 rounded-sm"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              Toutes les catégories
            </Link>

            <h1
              id="category-heading"
              className="font-display font-semibold text-white"
              style={{ fontSize: 'clamp(1.875rem, 4vw, 3.5rem)' }}
            >
              {category.name}
            </h1>

            {category.description && (
              <p className="mt-4 text-lg text-white/60 max-w-2xl leading-relaxed">
                {/* Show only the first paragraph — descriptions can be bilingual/long */}
                {category.description.split('\n')[0]}
              </p>
            )}
          </div>
        </Container>
      </div>

      {/* ── Formations in this category ── */}
      <Section
        title={`Formations en ${category.name}`}
        subtitle="Découvrez toutes les formations disponibles dans cette catégorie."
      >
        {formationsError ? (
          <ErrorMessage
            title="Impossible de charger les formations"
            message={formationsError}
          />
        ) : formations.length === 0 ? (
          <EmptyState
            icon="formations"
            title="Aucune formation disponible"
            description={`Il n'y a pas encore de formations dans la catégorie « ${category.name} ». Revenez bientôt !`}
          />
        ) : (
          /* showPrice defaults to true — price is shown on all interior pages */
          <FormationGrid formations={formations} />
        )}
      </Section>

      {/* ── Navigation footer ── */}
      <Container className="pb-12">
        <div className="flex flex-wrap gap-4">
          <Button href="/categories" variant="outline">
            <ChevronLeft className="w-4 h-4 mr-1.5" aria-hidden="true" />
            Toutes les catégories
          </Button>
          <Button href="/formations" variant="secondary">
            Voir toutes les formations
          </Button>
        </div>
      </Container>
    </>
  );
}
