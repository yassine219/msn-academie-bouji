'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CategoryPublicResponseDto } from '@/lib/types';
import { isValidImageUrl, resolveImageUrl } from '@/lib/utils/format';

/* ── Category → placeholder image mapping ────────────────────────
   Used when a category has no admin-uploaded image (imageUrl === null).
   Matches on the category slug. Realistic editorial photos replace the
   old gradient + Folder icon fallback.
   ─────────────────────────────────────────────────────────────── */
function getCategoryPlaceholder(slug: string): string {
  if (/informatique|developpement/.test(slug)) {
    return '/images/placeholders/placeholder-tech.jpg';
  }
  if (/langues|communication/.test(slug)) {
    return '/images/placeholders/placeholder-languages.jpg';
  }
  if (/design|multimedia/.test(slug)) {
    return '/images/placeholders/placeholder-creative.jpg';
  }
  // bureautique, gestion, marketing → business/office
  return '/images/placeholders/placeholder-business.jpg';
}

interface CategoryCardProps {
  category: CategoryPublicResponseDto;
  index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const hasValidImage = isValidImageUrl(category.imageUrl);
  const imageSrc = hasValidImage
    ? resolveImageUrl(category.imageUrl)
    : getCategoryPlaceholder(category.slug);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.06, 0.24), ease: [0, 0, 0.2, 1] }}
      className="h-full"
    >
      <Link
        href={`/formations?category=${category.slug}`}
        className="group relative block h-full overflow-hidden rounded-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:ring-offset-2"
        aria-label={`Explorer les formations en ${category.name}`}
      >
        {/* Image — always present (real upload or editorial placeholder) */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={imageSrc}
            alt={category.name}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Gradient overlay — consistent depth on every card */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent group-hover:from-black/90 transition-all duration-300"
            aria-hidden="true"
          />

          {/* Content overlay */}
          <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
            {/* Title + description — lift on hover */}
            <div className="transform group-hover:-translate-y-1 transition-transform duration-200">
              <h3 className="text-lg font-semibold text-white line-clamp-2 leading-snug">
                {category.name}
              </h3>

              {category.description && (
                <p className="mt-1.5 text-sm text-white/70 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {category.description.split('\n')[0]}
                </p>
              )}
            </div>

            {/* CTA row */}
            <div className="mt-3 flex items-center gap-1.5 text-white/90 text-sm font-medium">
              <span>Explorer</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
