'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { SocialLinkPublicResponseDto } from '@/lib/types';

interface FooterProps {
  socialLinks?: SocialLinkPublicResponseDto[];
}

const navigationLinks = [
  { href: '/',           label: 'Accueil' },
  { href: '/formations', label: 'Formations' },
  { href: '/categories', label: 'Catégories' },
  { href: '/galerie',    label: 'Galerie' },
  { href: '/a-propos',   label: 'À Propos' },
  { href: '/contact',    label: 'Contact' },
];

/* ── Inline SVG icon components — avoids lucide bundle in footer ── */
function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}
function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  );
}
function EnvelopeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

function getSocialIcon(platform: string) {
  const cls = "h-5 w-5";
  switch (platform) {
    case 'FACEBOOK':
      return <svg className={cls} fill="currentColor" viewBox="0 0 24 24"><path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z" /></svg>;
    case 'INSTAGRAM':
      return <svg className={cls} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>;
    case 'LINKEDIN':
      return <svg className={cls} fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>;
    case 'YOUTUBE':
      return <svg className={cls} fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>;
    case 'WHATSAPP':
      return <svg className={cls} fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>;
    default:
      return <svg className={cls} fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22c-5.523 0-10-4.477-10-10S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" /></svg>;
  }
}

const SOCIAL_LINK_CLS =
  'min-w-[44px] min-h-[44px] w-11 h-11 rounded-lg bg-white/5 flex items-center justify-center text-muted hover:bg-white/15 hover:text-white cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring';

export function Footer({ socialLinks = [] }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} className="relative bg-primary">

      {/* ── Main columns ── */}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Column 1 — Brand */}
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-semibold text-white tracking-tight font-display">
                MSN Académie <span className="text-coral">Bouji</span>
              </h3>
              <div className="mt-1.5 h-0.5 w-14 bg-coral rounded-full" aria-hidden="true" />
            </div>
            <p className="text-muted text-sm leading-relaxed">
              Centre de formation professionnelle à Moknine, Monastir, Tunisie.
              Nous vous accompagnons dans le développement de vos compétences
              avec des formations de qualité adaptées au marché de l&apos;emploi.
            </p>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-white/15 text-muted">
              <svg className="w-3.5 h-3.5 text-success flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Formation Certifiée
            </span>
          </div>

          {/* Column 2 — Navigation */}
          <div className="space-y-5">
            <div>
              <h4 className="text-base font-semibold text-white">Navigation</h4>
              <div className="mt-1.5 h-0.5 w-10 bg-hairline rounded-full" aria-hidden="true" />
            </div>
            <nav aria-label="Liens du site">
              <ul className="space-y-1">
                {navigationLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center min-h-[36px] text-sm text-muted hover:text-white cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-1 rounded-sm"
                    >
                      <span className="w-0 h-0.5 bg-coral group-hover:w-3 transition-all duration-200 mr-0 group-hover:mr-2 rounded-full" aria-hidden="true" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3 — Contact info */}
          <div className="space-y-5">
            <div>
              <h4 className="text-base font-semibold text-white">Contact</h4>
              <div className="mt-1.5 h-0.5 w-10 bg-hairline rounded-full" aria-hidden="true" />
            </div>
            <div className="space-y-4">

              {/* Address */}
              <div className="flex items-start gap-3 group">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors duration-300">
                  <MapPinIcon className="w-5 h-5 text-muted" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/80">Adresse</p>
                  <p className="text-sm text-muted leading-relaxed mt-0.5">
                    Rue Habib Bourguiba, au-dessus de Graeit<br />
                    Moknine, Monastir, Tunisie
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3 group">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors duration-300">
                  <PhoneIcon className="w-5 h-5 text-muted" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/80">Téléphone</p>
                  <a
                    href="tel:+21624012300"
                    className="text-sm text-muted hover:text-white cursor-pointer transition-colors duration-200 mt-0.5 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
                  >
                    +216 24 012 300
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3 group">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors duration-300">
                  <EnvelopeIcon className="w-5 h-5 text-muted" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/80">Email</p>
                  <a
                    href="mailto:msnboujiacademie@gmail.com"
                    className="text-sm text-muted hover:text-white cursor-pointer transition-colors duration-200 break-all mt-0.5 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
                  >
                    msnboujiacademie@gmail.com
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Column 4 — Social + trust */}
          <div className="space-y-5">
            <div>
              <h4 className="text-base font-semibold text-white">Académie BOUJI Moknine</h4>
              <div className="mt-1.5 h-0.5 w-10 bg-hairline rounded-full" aria-hidden="true" />
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Suivez-nous sur les réseaux sociaux pour rester informé de nos
              dernières formations et actualités.
            </p>

            {/* Social icons */}
            {socialLinks.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={SOCIAL_LINK_CLS}
                    aria-label={`Suivez-nous sur ${link.platform}`}
                  >
                    {getSocialIcon(link.platform)}
                  </a>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-3">
                <a href="https://www.facebook.com/share/1BzJWRWCUW/" target="_blank" rel="noopener noreferrer" className={SOCIAL_LINK_CLS} aria-label="Suivez-nous sur Facebook">
                  {getSocialIcon('FACEBOOK')}
                </a>
                <a href="https://www.instagram.com/academieboujimoknine?igsh=Z2o3bGdma2pzcHky" target="_blank" rel="noopener noreferrer" className={SOCIAL_LINK_CLS} aria-label="Suivez-nous sur Instagram">
                  {getSocialIcon('INSTAGRAM')}
                </a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className={SOCIAL_LINK_CLS} aria-label="Suivez-nous sur LinkedIn">
                  {getSocialIcon('LINKEDIN')}
                </a>
              </div>
            )}

            {/* Trust badge */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-muted text-xs">
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Centre agréé par l&apos;État</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/10">
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm text-center md:text-left">
              © {currentYear} MSN Académie Bouji — Tous droits réservés
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/contact"
                className="text-white/40 hover:text-white text-sm cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded-sm"
              >
                Contactez-nous
              </Link>
              <span className="text-white/20" aria-hidden="true">|</span>
              <span className="text-white/40 text-xs">
                Moknine, Monastir — Tunisie
              </span>
            </div>
          </div>
        </div>
      </div>

    </footer>
  );
}
