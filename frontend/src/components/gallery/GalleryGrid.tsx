'use client';

import { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { GalleryImagePublicResponseDto } from '@/lib/types';
import { isValidImageUrl, resolveImageUrl } from '@/lib/utils/format';

/* ------------------------------------------------------------------ */
/*  Animation Variants                                                 */
/* ------------------------------------------------------------------ */

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const lightboxImageVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    transition: { duration: 0.2 },
  },
};

/* ------------------------------------------------------------------ */
/*  GalleryCard                                                        */
/* ------------------------------------------------------------------ */

interface GalleryCardProps {
  image: GalleryImagePublicResponseDto;
  onOpen: () => void;
}

function GalleryCard({ image, onOpen }: GalleryCardProps) {
  return (
    <motion.button
      variants={cardVariants}
      onClick={onOpen}
      className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl bg-slate-100 shadow-sm ring-1 ring-slate-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
    >
      {/* Image */}
      <Image
        src={resolveImageUrl(image.imageUrl)}
        alt={image.altText || image.title || 'Image de la galerie'}
        fill
        className="object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        loading="lazy"
      />

      {/* Hover overlay — navy gradient */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent opacity-0 transition-opacity duration-400 ease-out group-hover:opacity-100"
        aria-hidden
      />

      {/* Zoom icon */}
      <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 p-3 opacity-0 backdrop-blur-sm transition-all duration-400 ease-out group-hover:opacity-100 group-hover:scale-100 scale-75">
        <ZoomIn className="h-5 w-5 text-white" strokeWidth={2} />
      </span>

      {/* Caption strip */}
      {image.title && (
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 translate-y-full px-4 pb-4 pt-8 transition-transform duration-400 ease-out group-hover:translate-y-0 bg-gradient-to-t from-slate-900/80 to-transparent">
          <p className="text-sm font-medium text-white drop-shadow-sm truncate">
            {image.title}
          </p>
        </div>
      )}

      {/* Soft elevated shadow on hover (uses box-shadow instead of layout shift) */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 shadow-lg shadow-slate-900/20"
        aria-hidden
      />
    </motion.button>
  );
}

/* ------------------------------------------------------------------ */
/*  Lightbox                                                           */
/* ------------------------------------------------------------------ */

interface LightboxProps {
  images: GalleryImagePublicResponseDto[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

function Lightbox({ images, currentIndex, onClose, onNavigate }: LightboxProps) {
  const image = images[currentIndex];
  const total = images.length;

  const goPrev = useCallback(() => {
    onNavigate(currentIndex > 0 ? currentIndex - 1 : total - 1);
  }, [currentIndex, total, onNavigate]);

  const goNext = useCallback(() => {
    onNavigate(currentIndex < total - 1 ? currentIndex + 1 : 0);
  }, [currentIndex, total, onNavigate]);

  /* Keyboard navigation */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, goPrev, goNext]);

  /* Lock body scroll */
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/95 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-4 py-4 sm:px-6">
        <span className="text-sm font-medium text-white/60">
          {currentIndex + 1} / {total}
        </span>
        <button
          onClick={onClose}
          className="rounded-full bg-white/10 p-2 text-white/80 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-white"
          aria-label="Fermer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Image area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={image.id}
          className="relative z-10 mx-auto flex max-h-[85vh] w-full max-w-6xl items-center justify-center px-14 sm:px-20"
          variants={lightboxImageVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative h-[75vh] w-full">
            <Image
              src={resolveImageUrl(image.imageUrl)}
              alt={image.altText || image.title || 'Image de la galerie'}
              fill
              className="object-contain drop-shadow-2xl"
              sizes="100vw"
              priority
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Caption */}
      {image.title && (
        <motion.div
          className="absolute bottom-6 left-0 right-0 z-10 text-center"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.3 }}
        >
          <p className="inline-block rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white/90 backdrop-blur-sm">
            {image.title}
          </p>
        </motion.div>
      )}

      {/* Prev / Next buttons */}
      {total > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white/70 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white sm:left-5"
            aria-label="Image précédente"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white/70 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white sm:right-5"
            aria-label="Image suivante"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  GalleryGrid (public export)                                        */
/* ------------------------------------------------------------------ */

interface GalleryGridProps {
  images: GalleryImagePublicResponseDto[];
}

export function GalleryGrid({ images }: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const validImages = images.filter(img => isValidImageUrl(img.imageUrl));

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const navigateLightbox = useCallback((i: number) => setLightboxIndex(i), []);

  return (
    <>
      {/* Masonry-ish responsive grid */}
      <motion.div
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        {validImages.map((image, index) => (
          <GalleryCard
            key={image.id}
            image={image}
            onOpen={() => setLightboxIndex(index)}
          />
        ))}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={validImages}
            currentIndex={lightboxIndex}
            onClose={closeLightbox}
            onNavigate={navigateLightbox}
          />
        )}
      </AnimatePresence>
    </>
  );
}
