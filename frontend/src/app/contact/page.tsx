import { Metadata } from 'next';
import { ContactForm } from '@/components/contact';
import { getCenterInfo } from '@/lib/api';
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact | MSN Académie Bouji',
  description:
    'Contactez MSN Académie Bouji. Nous sommes à votre disposition pour répondre à toutes vos questions concernant nos formations.',
};

export default async function ContactPage() {
  let centerInfo = null;

  try {
    centerInfo = await getCenterInfo();
  } catch {
    // Silent fail — page functions without center info
  }

  // Build Google Maps URLs
  const hasCoords = centerInfo?.mapLatitude && centerInfo?.mapLongitude;
  const mapsQuery = hasCoords
    ? `${centerInfo!.mapLatitude},${centerInfo!.mapLongitude}`
    : 'MSN+Académie+Bouji,Moknine,Monastir,Tunisia';
  const mapsUrl      = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

  const contactItems = [
    {
      icon: MapPin,
      label: 'Adresse',
      content: centerInfo?.address ? (
        <>
          {centerInfo.address}<br />
          {centerInfo.city && <span>{centerInfo.city}</span>}
          {centerInfo.region && <span>, {centerInfo.region}</span>}
          {centerInfo.country && <><br />{centerInfo.country}</>}
        </>
      ) : (
        <>Rue Habib Bourguiba, au-dessus de Graeit<br />Moknine, Monastir, Tunisie</>
      ),
      link: null,
    },
    {
      icon: Phone,
      label: 'Téléphone',
      content: centerInfo?.phone || '24 012 300',
      link: `tel:${centerInfo?.phone || '+21624012300'}`,
    },
    {
      icon: Mail,
      label: 'Email',
      content: centerInfo?.email || 'msnboujiacademie@gmail.com',
      link: `mailto:${centerInfo?.email || 'msnboujiacademie@gmail.com'}`,
    },
    {
      icon: Clock,
      label: 'Horaires',
      content: (
        <>
          Lun — Ven : 9h00 – 18h00<br />
          Sam : 9h00 – 13h00
        </>
      ),
      link: null,
    },
  ];

  return (
    <>
      {/* ── Page hero ── */}
      <section className="relative overflow-hidden bg-deep-green" aria-labelledby="contact-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 text-sm text-white/70 mb-6 select-none">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Nous sommes à votre écoute
            </span>

            <h1
              id="contact-heading"
              className="font-display font-semibold text-white"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
            >
              Contactez-<span className="text-coral">nous</span>
            </h1>

            <p className="mt-5 text-lg text-white/65 leading-relaxed max-w-2xl">
              Vous avez des questions sur nos formations ? Notre équipe est là pour
              vous accompagner et répondre à toutes vos demandes.
            </p>
          </div>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(0,60,51,0.5) 0%, transparent 100%)' }}
          aria-hidden="true"
        />
      </section>

      {/* ── Main layout — form (3/5) + sidebar (2/5) ── */}
      <section className="bg-soft-stone py-16 lg:py-20" aria-label="Formulaire de contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">

            {/* ── Contact form ── */}
            <div className="lg:col-span-3">
              <div className="bg-canvas rounded-2xl p-8 lg:p-10 border border-hairline shadow-sm">
                <div className="mb-8">
                  <h2
                    className="font-display font-semibold text-primary"
                    style={{ fontSize: 'clamp(1.375rem, 2.5vw, 1.75rem)' }}
                  >
                    Envoyez-nous un message
                  </h2>
                  <p className="mt-2 text-body-muted">
                    Remplissez le formulaire et nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>

            {/* ── Sidebar ── */}
            <div className="lg:col-span-2 space-y-6">

              {/* Contact info card */}
              <div className="bg-canvas rounded-2xl p-8 border border-hairline shadow-sm">
                <h2 className="font-display font-semibold text-primary mb-7" style={{ fontSize: 'clamp(1.125rem, 2vw, 1.375rem)' }}>
                  Informations de contact
                </h2>

                <div className="space-y-6">
                  {contactItems.map(({ icon: Icon, label, content, link }) => (
                    <div key={label} className="flex items-start gap-4 group">
                      <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-soft-stone flex items-center justify-center group-hover:bg-hairline transition-colors duration-150" aria-hidden="true">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-ink text-sm">{label}</h3>
                        {link ? (
                          <a
                            href={link}
                            className="text-deep-green hover:text-green-hover mt-0.5 block text-sm font-medium transition-colors duration-150 break-all"
                          >
                            {content}
                          </a>
                        ) : (
                          <p className="text-body-muted mt-0.5 text-sm leading-relaxed">{content}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Location card (static — no Google Maps iframe) ──
                  Approved Decision Q2 Option A: static branded location card
                  with external link to Google Maps. No iframe embed. ── */}
              <div className="bg-canvas rounded-2xl overflow-hidden border border-hairline shadow-sm">
                {/* Card header */}
                <div className="px-6 py-5 border-b border-card-border">
                  <h3 className="font-semibold text-ink">Notre emplacement</h3>
                  <p className="text-body-muted text-sm mt-0.5">Moknine, Monastir, Tunisie</p>
                </div>

                {/* Map visual — branded, no iframe */}
                <div className="relative bg-soft-stone flex flex-col items-center justify-center gap-5 py-10 px-6 text-center">
                  {/* Decorative pin */}
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-deep-green shadow-lg" aria-hidden="true">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>

                  <div>
                    <p className="font-semibold text-primary text-sm">MSN Académie Bouji</p>
                    <p className="text-body-muted text-sm mt-0.5">
                      Rue Habib Bourguiba, Moknine
                      <br />
                      Monastir, Tunisie
                    </p>
                  </div>

                  {/* CTA buttons */}
                  <div className="flex flex-col gap-2.5 w-full max-w-xs">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-deep-green transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2"
                    >
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                      Voir sur Google Maps
                    </a>
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl border border-card-border bg-canvas text-sm font-medium text-ink hover:border-hairline hover:bg-soft-stone transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2"
                    >
                      <Navigation className="w-4 h-4" aria-hidden="true" />
                      Obtenir l&apos;itinéraire
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
