'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';

interface HeroProps {
  centerName?: string;
  slogan?: string;
}

const stats = [
  { value: '500+', label: 'Diplômés' },
  { value: '30+',  label: 'Formations' },
  { value: '15+',  label: 'Certifications' },
  { value: '50+',  label: 'Formateurs' },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden:   { opacity: 0, y: 20 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0, 0, 0.2, 1] } },
};

const statsVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const statItemVariants: Variants = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: [0, 0, 0.2, 1] } },
};

export function HeroSection({ centerName, slogan }: HeroProps) {
  return (
    <>
      {/* ── Hero — full-bleed photo with green overlay (Concept C) ── */}
      <section
        className="relative min-h-[85vh] flex flex-col justify-end overflow-hidden"
        aria-label="Présentation du centre"
      >
        {/* Background photo */}
        <div className="absolute inset-0 img-zoom-wrap">
          <Image
            src="/images/placeholders/placeholder-tech.jpg"
            alt=""
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
            aria-hidden="true"
          />
        </div>

        {/* Brand green overlay */}
        <div className="hero-overlay" aria-hidden="true" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-16 pt-32 lg:pb-24">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/25 text-sm text-white/80 select-none backdrop-blur-sm">
                <span
                  className="w-2 h-2 rounded-full bg-coral-soft"
                  aria-hidden="true"
                />
                Centre de Formation Agréé — Moknine, Monastir
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              variants={itemVariants}
              className="font-display font-semibold text-white"
              style={{ fontSize: 'clamp(2.75rem, 6vw, 5rem)' }}
            >
              {slogan || 'Formez-vous aux'}{' '}
              {!slogan && (
                <span className="text-coral">métiers de demain</span>
              )}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="mt-5 text-lg sm:text-xl text-white/75 leading-relaxed max-w-2xl"
            >
              30+ formations certifiées en présentiel à Moknine, Monastir —
              développez vos compétences avec des experts du marché tunisien.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link href="/formations" className="btn-primary group">
                Parcourir les formations
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150"
                  aria-hidden="true"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

              <Link href="/contact" className="btn-ghost-white">
                Nous contacter
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom fade into stats band */}
        <div
          className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(23,23,28,0.6) 0%, transparent 100%)' }}
          aria-hidden="true"
        />
      </section>

      {/* ── Stats band — charcoal, integrated with hero ── */}
      <section className="bg-primary" aria-label="Chiffres clés">
        <motion.div
          variants={statsVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
        >
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={statItemVariants}
                className="bg-primary px-8 py-7 text-center first:rounded-l-2xl last:rounded-r-2xl"
              >
                <dd
                  className="font-display font-semibold text-white leading-none"
                  style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
                >
                  {stat.value}
                </dd>
                {/* Orange underline accent below stat number */}
                <div className="mx-auto mt-1.5 mb-2.5 h-0.5 w-8 bg-coral rounded-full" aria-hidden="true" />
                <dt className="text-sm text-white/55 font-medium">{stat.label}</dt>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </section>
    </>
  );
}
