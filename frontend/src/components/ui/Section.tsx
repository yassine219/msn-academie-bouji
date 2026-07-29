'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  bgColor?: 'white' | 'gray' | 'blue' | 'gradient';
  titleAlign?: 'left' | 'center';
  badge?: string;
}

const bgColors = {
  white:    'bg-white',
  gray:     'bg-[#eeece7]',
  blue:     'bg-[#edfce9]',
  gradient: 'bg-white',
};

export function Section({
  children,
  title,
  subtitle,
  className = '',
  bgColor = 'white',
  titleAlign = 'center',
  badge,
}: SectionProps) {
  return (
    <section className={`py-16 lg:py-20 ${bgColors[bgColor]} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle || badge) && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.3, ease: [0, 0, 0.2, 1] }}
            className={`mb-12 ${titleAlign === 'center' ? 'text-center' : ''}`}
          >
            {badge && (
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium border border-[#ff7759]/60 text-[#ff7759] mb-4">
                {badge}
              </span>
            )}
            {title && (
              <h2
                className="font-display font-medium text-[#0f0f13] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className={`mt-4 text-lg text-[#4b5563] leading-relaxed ${
                  titleAlign === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'
                }`}
              >
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
