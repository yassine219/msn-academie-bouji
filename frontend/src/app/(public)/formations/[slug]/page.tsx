import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container, Button, ErrorMessage } from '@/components/ui';
import { getFormationBySlug } from '@/lib/api';
import { formatPrice, isValidImageUrl, resolveImageUrl } from '@/lib/utils/format';
import { FormationPublicResponseDto } from '@/lib/types';

// Force dynamic rendering — prevents stale data baked in at build time
export const dynamic = 'force-dynamic';

interface FormationDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: FormationDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  
  try {
    const formation = await getFormationBySlug(slug);
    return {
      title: formation.title,
      description: formation.shortDescription || formation.description?.substring(0, 160),
    };
  } catch {
    return {
      title: 'Formation non trouvée',
    };
  }
}

export default async function FormationDetailPage({ params }: FormationDetailPageProps) {
  const { slug } = await params;
  
  let formation: FormationPublicResponseDto | null = null;
  let error: string | null = null;

  try {
    formation = await getFormationBySlug(slug);
  } catch (e) {
    if (e instanceof Error && e.message.includes('404')) {
      notFound();
    }
    error = e instanceof Error ? e.message : 'Une erreur est survenue';
  }

  if (error) {
    return (
      <Container className="py-12">
        <ErrorMessage 
          title="Erreur de chargement"
          message={error}
        />
      </Container>
    );
  }

  if (!formation) {
    notFound();
  }

  const hasValidImage = isValidImageUrl(formation.imageUrl);

  return (
    <article>
      {/* Hero Section with Image */}
      <div className="relative bg-[#17171c]">
        {hasValidImage ? (
          <div className="relative h-[300px] md:h-[400px]">
            <Image
              src={resolveImageUrl(formation.imageUrl)}
              alt={formation.title}
              fill
              className="object-cover opacity-50"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#17171c] to-transparent" />
          </div>
        ) : (
          <div className="h-[200px] md:h-[300px] bg-[#003c33]" />
        )}
        
        {/* Title overlay */}
        <Container className="absolute inset-x-0 bottom-0 pb-8">
          <div className="max-w-4xl">
            {formation.categoryName && (
              <span className="inline-block mb-3 px-3 py-1 bg-primary text-white text-xs font-semibold uppercase tracking-wider rounded-full">
                {formation.categoryName}
              </span>
            )}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-normal text-white tracking-[-0.48px] font-display">
              {formation.title}
            </h1>
          </div>
        </Container>
      </div>

      {/* Content */}
      <Container className="py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {formation.shortDescription && (
              <p className="text-xl text-[#616161] mb-8 leading-relaxed">
                {formation.shortDescription}
              </p>
            )}

            {formation.description && (
              <div className="prose prose-lg max-w-none">
                <h2 className="text-2xl font-normal text-[#17171c] mb-4 font-display">Description</h2>
                <div 
                  className="text-[#616161] whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ __html: formation.description }}
                />
              </div>
            )}

            {formation.objectives && (
              <div className="mt-10">
                <h2 className="text-2xl font-normal text-[#17171c] mb-4 font-display">Objectifs</h2>
                <div 
                  className="prose prose-lg max-w-none text-[#616161]"
                  dangerouslySetInnerHTML={{ __html: formation.objectives }}
                />
              </div>
            )}

            {formation.prerequisites && (
              <div className="mt-10">
                <h2 className="text-2xl font-normal text-[#17171c] mb-4 font-display">Prérequis</h2>
                <div 
                  className="prose prose-lg max-w-none text-[#616161]"
                  dangerouslySetInnerHTML={{ __html: formation.prerequisites }}
                />
              </div>
            )}

            {formation.targetAudience && (
              <div className="mt-10">
                <h2 className="text-2xl font-normal text-[#17171c] mb-4 font-display">Public cible</h2>
                <div 
                  className="prose prose-lg max-w-none text-[#616161]"
                  dangerouslySetInnerHTML={{ __html: formation.targetAudience }}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-[22px] border border-[#d9d9dd] p-6 sticky top-24">
              {/* Price */}
              {formation.price !== null && formation.price !== undefined && formation.currency && (
                <div className="mb-6 pb-6 border-b border-[#f2f2f2]">
                  <p className="text-sm text-[#93939f] mb-1">Prix</p>
                  <p className="text-3xl font-normal text-[#17171c] font-display">
                    {formatPrice(formation.price, formation.currency)}
                  </p>
                </div>
              )}

              {/* Details */}
              <div className="space-y-4 mb-6">
                {formation.duration && (
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#eeece7] rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-[#17171c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-[#93939f]">Durée</p>
                      <p className="font-medium text-[#212121]">{formation.duration}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* CTA */}
              <div className="space-y-3">
                <Button href="/contact" className="w-full" size="lg">
                  S&apos;inscrire à cette formation
                </Button>
                <Button href="/formations" variant="outline" className="w-full">
                  Voir toutes les formations
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Back Link */}
      <Container className="pb-12">
        <Link 
          href="/formations"
          className="inline-flex items-center text-[#1863dc] hover:text-[#17171c] transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Retour aux formations
        </Link>
      </Container>
    </article>
  );
}
