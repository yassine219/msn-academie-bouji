'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/',           label: 'Accueil' },
  { href: '/formations', label: 'Formations' },
  { href: '/categories', label: 'Catégories' },
  { href: '/a-propos',   label: 'À Propos' },
  // /contact is intentionally omitted — the "Nous contacter" CTA button is the
  // sole entry point to the contact page from the header (desktop + mobile).
  // Having both here would duplicate the link in the same UI cluster.
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    const timer = setTimeout(() => setIsMobileMenuOpen(false), 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-card-border shadow-xs'
          : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">

          {/* ── Logo ── */}
          <Link
            href="/"
            className="group flex items-center gap-3 cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2"
            aria-label="MSN Académie Bouji — Accueil"
          >
            <div className="relative flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt=""
                width={120}
                height={48}
                className="h-9 w-auto md:h-11 object-contain"
                priority
              />
            </div>
            <div className="hidden sm:flex flex-col justify-center">
              <span className="block text-base font-semibold text-primary leading-tight">
                MSN Académie <span className="text-deep-green">Bouji</span>
              </span>
              <span className="block text-xs text-muted font-medium">
                Centre de Formation
              </span>
            </div>
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navigation principale">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 ${
                  isActive(link.href)
                    ? 'text-primary'
                    : 'text-muted hover:text-ink hover:bg-soft-stone'
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-x-2 -bottom-px h-0.5 bg-primary rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* ── Desktop CTA ── */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/contact" className="btn-primary text-sm">
              Nous contacter
            </Link>
          </div>

          {/* ── Mobile hamburger (44×44px touch target) ── */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-primary hover:bg-soft-stone cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2"
            aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0, 0, 0.2, 1] }}
            className="lg:hidden border-t border-card-border bg-white overflow-hidden"
          >
            <nav
              className="max-w-7xl mx-auto px-4 py-4 space-y-1"
              aria-label="Navigation mobile"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`flex items-center min-h-[44px] px-4 py-3 text-base font-medium rounded-lg cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
                    isActive(link.href)
                      ? 'text-primary bg-soft-stone'
                      : 'text-muted hover:bg-soft-stone hover:text-ink'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-3 mt-3 border-t border-card-border">
                <Link
                  href="/contact"
                  className="flex items-center justify-center min-h-[44px] w-full px-4 py-3 text-base font-medium text-white bg-primary rounded-full cursor-pointer transition-colors duration-200 hover:bg-deep-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
                >
                  Nous contacter
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
