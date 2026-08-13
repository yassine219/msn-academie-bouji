'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import { FormationListItemDto } from '@/lib/types';
import { formatPrice, isValidImageUrl, resolveImageUrl } from '@/lib/utils/format';

/* ── Category → placeholder image mapping ─────────────────────────
   Used when a formation has no uploaded image (imageUrl === null).
   Keys are derived from the formation slug prefix — this is a
   graceful fallback only; real images uploaded via admin always take
   precedence. No override map needed: all "test" images are temporary
   and will be replaced through the admin panel.
   ─────────────────────────────────────────────────────────────────── */
function getPlaceholderImage(slug: string): string {
  if (/^(developpement|devops|administration|mobile)/i.test(slug)) {
    return '/images/placeholders/placeholder-tech.jpg';
  }
  if (/^(francais|anglais|allemand|langues)/i.test(slug)) {
    return '/images/placeholders/placeholder-languages.jpg';
  }
  if (/^(photoshop|montage|design|community|seo|publicite|marketing)/i.test(slug)) {
    return '/images/placeholders/placeholder-creative.jpg';
  }
  // Default: business/office covers bureautique, gestion, comptabilité, GRH, etc.
  return '/images/placeholders/placeholder-business.jpg';
}

interface FormationCardProps {
  formation: FormationListItemDto;
  index?: number;
  /**
   * showPrice — set to false on homepage preview cards.
   * Defaults to true on the dedicated formations listing page.
   */
  showPrice?: boolean;
}

export function FormationCard({
  formation,
  index = 0,
  showPrice = true,
}: FormationCardProps) {
  const hasValidImage = isValidImageUrl(formation.imageUrl);
  const imageSrc = hasValidImage
    ? resolveImageUrl(formation.imageUrl)
    : getPlaceholderImage(formation.slug);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.06, 0.24), ease: [0, 0, 0.2, 1] }}
      className="h-full"
    >
      <Link
        href={`/formations/${formation.slug}`}
        className="group flex flex-col h-full bg-canvas rounded-xl overflow-hidden card-lift cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:ring-offset-2"
      >
        {/* ── Image ── */}
        <div className="relative aspect-[16/10] overflow-hidden flex-shrink-0">
          <Image
            src={imageSrc}
            alt={formation.title}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Dark gradient for readability on any image */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
            aria-hidden="true"
          />

          {/* Price badge — shown only when showPrice is true */}
          {showPrice && formation.price != null && formation.currency && (
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold bg-primary text-canvas shadow-sm">
                {formatPrice(formation.price, formation.currency)}
              </span>
            </div>
          )}
        </div>

        {/* ── Content ── */}
        <div className="flex flex-col flex-1 p-5">
          {formation.categoryName && (
            <span className="text-xs font-semibold text-deep-green/80 tracking-wider uppercase mb-1.5 block">
              {formation.categoryName}
            </span>
          )}
          <h3 className="text-base font-semibold text-primary group-hover:text-deep-green transition-colors duration-200 line-clamp-2 leading-snug">
            {formation.title}
          </h3>

          {formation.shortDescription && (
            <p className="mt-2 text-sm text-body-muted line-clamp-2 leading-relaxed flex-1">
              {formation.shortDescription}
            </p>
          )}

          {/* Meta row */}
          <div className="mt-4 pt-4 border-t border-card-border flex items-center justify-between">
            {formation.duration ? (
              <div className="flex items-center gap-1.5 text-sm text-muted">
                <Clock className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span>{formation.duration}</span>
              </div>
            ) : (
              <span />
            )}

            <span className="inline-flex items-center gap-1 text-sm font-medium text-deep-green">
              Voir plus
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
