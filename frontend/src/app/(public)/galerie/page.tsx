import { Metadata } from 'next';
import { Section, EmptyState, ErrorMessage } from '@/components/ui';
import { GalleryGrid } from '@/components/gallery';
import { getGalleryImages } from '@/lib/api';
import { GalleryImagePublicResponseDto } from '@/lib/types';
import { Camera, ImageOff } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Galerie | MSN Académie Bouji',
  description:
    'Découvrez notre galerie photos. MSN Académie Bouji en images : nos locaux, nos formations, nos événements.',
};

export const revalidate = 60; // Revalidate cache every 60 seconds

export default async function GalleryPage() {
  let images: GalleryImagePublicResponseDto[] = [];
  let error: string | null = null;

  try {
    const response = await getGalleryImages();
    images = response.data;
  } catch (e) {
    error = e instanceof Error ? e.message : 'Une erreur est survenue';
  }

  return (
    <>
      {/* ── Page hero ── */}
      <section className="relative overflow-hidden bg-deep-green" aria-labelledby="gallery-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 text-sm text-white/70 mb-6 select-none">
              <Camera className="w-4 h-4" aria-hidden="true" />
              {images.length} photo{images.length !== 1 ? 's' : ''}
            </span>

            <h1
              id="gallery-heading"
              className="font-display font-semibold text-white"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
            >
              Notre{' '}
              <span className="text-coral">Galerie</span>
            </h1>

            <p className="mt-5 text-lg text-white/65 leading-relaxed max-w-2xl">
              Découvrez MSN Académie Bouji en images&nbsp;: nos locaux,
              nos formations et nos événements.
            </p>
          </div>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(0,60,51,0.5) 0%, transparent 100%)' }}
          aria-hidden="true"
        />
      </section>

      {/* ── Gallery grid ── */}
      <Section bgColor="white" aria-label="Photos du centre">
        {error ? (
          <ErrorMessage
            title="Impossible de charger la galerie"
            message={error}
          />
        ) : images.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-soft-stone mb-5" aria-hidden="true">
              <ImageOff className="w-7 h-7 text-muted" />
            </div>
            <EmptyState
              icon="gallery"
              title="Aucune image disponible"
              description="Notre galerie sera bientôt enrichie de nouvelles photos."
            />
          </div>
        ) : (
          <GalleryGrid images={images} />
        )}
      </Section>
    </>
  );
}
