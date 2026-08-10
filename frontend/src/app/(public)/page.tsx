import { Section, Button, EmptyState, ErrorMessage } from '@/components/ui';
import { HeroSection } from '@/components/home';
import { FormationGrid } from '@/components/formations';
import { CategoryGrid } from '@/components/categories';
import { getFormations, getCategories, getCenterInfo } from '@/lib/api';
import { ArrowRight } from 'lucide-react';

// Force dynamic rendering — prevents stale data baked in at build time
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [formationsResult, categoriesResult, centerInfoResult] = await Promise.allSettled([
    getFormations(),
    getCategories(),
    getCenterInfo(),
  ]);

  const formations = formationsResult.status === 'fulfilled' ? formationsResult.value : [];
  const categories = categoriesResult.status === 'fulfilled' ? categoriesResult.value : [];
  const centerInfo = centerInfoResult.status === 'fulfilled' ? centerInfoResult.value : null;

  const hasFormationsError = formationsResult.status === 'rejected';
  const hasCategoriesError = categoriesResult.status === 'rejected';

  return (
    <>
      {/* ── Hero (Concept C — full-bleed photo) ── */}
      <HeroSection
        centerName={centerInfo?.name}
        slogan={centerInfo?.slogan ?? undefined}
      />

      {/* ── Catégories de Formation ── */}
      <Section
        title="Catégories de Formation"
        subtitle="Explorez nos domaines de spécialisation et trouvez la formation qui correspond à vos objectifs professionnels."
        badge="Domaines"
        bgColor="white"
      >
        {hasCategoriesError ? (
          <ErrorMessage
            title="Impossible de charger les catégories"
            message="Veuillez réessayer plus tard."
          />
        ) : categories.length === 0 ? (
          <EmptyState
            icon="categories"
            title="Aucune catégorie disponible"
            description="Revenez bientôt pour découvrir nos catégories de formation."
          />
        ) : (
          <>
            <CategoryGrid categories={categories.slice(0, 6)} />
            {categories.length > 6 && (
              <div className="mt-12 text-center">
                <Button
                  href="/categories"
                  variant="outline"
                  icon={<ArrowRight className="w-5 h-5" />}
                >
                  Voir toutes les catégories
                </Button>
              </div>
            )}
          </>
        )}
      </Section>

      {/* ── Nos Formations preview — NO prices on homepage ── */}
      <Section
        title="Nos Formations"
        subtitle="Découvrez notre catalogue de formations professionnelles conçues pour développer vos compétences et booster votre carrière."
        badge="Formations"
        bgColor="gray"
      >
        {hasFormationsError ? (
          <ErrorMessage
            title="Impossible de charger les formations"
            message="Veuillez réessayer plus tard."
          />
        ) : formations.length === 0 ? (
          <EmptyState
            icon="formations"
            title="Aucune formation disponible"
            description="Revenez bientôt pour découvrir nos nouvelles formations."
          />
        ) : (
          <>
            {/*
             * showPrice={false} — price is hidden on the homepage per content spec.
             * Price is displayed on /formations (listing) and /formations/[slug] (detail) only.
             */}
            <FormationGrid formations={formations.slice(0, 6)} showPrice={false} />
            {formations.length > 6 && (
              <div className="mt-12 text-center">
                <Button
                  href="/formations"
                  variant="outline"
                  icon={<ArrowRight className="w-5 h-5" />}
                >
                  Voir toutes les formations ({formations.length})
                </Button>
              </div>
            )}
          </>
        )}
      </Section>

      {/* ── CTA band ── */}
      <section
        className="relative overflow-hidden bg-deep-green py-16 lg:py-20"
        aria-labelledby="cta-heading"
      >
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            id="cta-heading"
            className="font-display font-semibold text-white"
            style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
          >
            Prêt à commencer votre{' '}
            <span className="text-coral">formation</span> ?
          </h2>
          <p className="mt-5 text-lg text-white/70 max-w-xl mx-auto leading-relaxed">
            Rejoignez des centaines de diplômés qui ont fait confiance à MSN Académie Bouji
            pour leur développement professionnel.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="/formations" className="btn-primary">
              Découvrir nos formations
            </a>
            <a href="/contact" className="btn-ghost-white">
              Nous contacter
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
