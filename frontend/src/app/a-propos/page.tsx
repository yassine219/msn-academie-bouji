import { Metadata } from 'next';
import Image from 'next/image';
import { Section } from '@/components/ui';
import { getCenterInfo } from '@/lib/api';
import { Users, Eye, MapPin, Phone, Mail, Zap, Award, BookOpen, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'À Propos | MSN Académie Bouji',
  description:
    'Découvrez MSN Académie Bouji, votre centre de formation professionnelle en Tunisie. Notre mission, notre vision et nos valeurs.',
};

const defaults = {
  name: 'MSN Académie Bouji',
  slogan: 'Votre partenaire pour le développement des compétences professionnelles',
  aboutText:
    "MSN Académie Bouji est un centre de formation professionnelle dédié à l'excellence et à l'innovation pédagogique. Nous proposons des formations de qualité dans divers domaines pour vous accompagner dans votre parcours professionnel.\n\nNotre équipe de formateurs expérimentés met tout en œuvre pour vous offrir une expérience d'apprentissage enrichissante et adaptée aux exigences du marché du travail.",
  missionText:
    "Former et accompagner les professionnels de demain en proposant des programmes de formation innovants, pratiques et adaptés aux besoins du marché. Nous nous engageons à offrir un environnement d'apprentissage stimulant et bienveillant.",
  visionText:
    'Devenir la référence en matière de formation professionnelle en Tunisie, en formant des talents compétents, confiants et prêts à relever les défis du monde professionnel moderne.',
};

const VALUES = [
  { icon: Award,    title: 'Excellence',      desc: 'Des formations de haute qualité dispensées par des experts reconnus.' },
  { icon: BookOpen, title: 'Innovation',       desc: 'Des méthodes pédagogiques modernes et interactives, adaptées au marché.' },
  { icon: Users,    title: 'Accompagnement',   desc: 'Un suivi personnalisé pour chaque apprenant, du début à la certification.' },
  { icon: Heart,    title: 'Engagement',       desc: 'Un engagement fort envers la réussite professionnelle de nos étudiants.' },
];

export default async function AboutPage() {
  let centerInfo = null;

  try {
    centerInfo = await getCenterInfo();
  } catch {
    // Silent fail — defaults are used below
  }

  const info = {
    name:        centerInfo?.name        || defaults.name,
    slogan:      centerInfo?.slogan      || defaults.slogan,
    aboutText:   centerInfo?.aboutText   || defaults.aboutText,
    missionText: centerInfo?.missionText || defaults.missionText,
    visionText:  centerInfo?.visionText  || defaults.visionText,
    address:     centerInfo?.address     || null,
    city:        centerInfo?.city        || 'Moknine',
    region:      centerInfo?.region      || 'Monastir',
    country:     centerInfo?.country     || 'Tunisie',
    phone:       centerInfo?.phone       || null,
    email:       centerInfo?.email       || null,
    logoUrl:     centerInfo?.logoUrl     || null,
  };

  return (
    <>
      {/* ── Page hero ── */}
      <section className="relative overflow-hidden bg-deep-green" aria-labelledby="about-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 text-sm text-white/70 mb-6 select-none">
              <Users className="w-4 h-4" aria-hidden="true" />
              Notre Histoire
            </span>

            <h1
              id="about-heading"
              className="font-display font-semibold text-white"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
            >
              À Propos de{' '}
              <span className="text-coral">Nous</span>
            </h1>

            <p className="mt-5 text-lg text-white/65 leading-relaxed max-w-2xl">
              {info.slogan}
            </p>
          </div>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-12 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(0,60,51,0.5) 0%, transparent 100%)' }}
          aria-hidden="true"
        />
      </section>

      {/* ── About — name + text + logo ── */}
      <Section className="py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2
              className="font-display font-semibold text-primary mb-6"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
            >
              {info.name}
            </h2>
            <div className="space-y-4 text-body-muted leading-relaxed">
              {info.aboutText.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="relative">
            {info.logoUrl ? (
              <div className="relative aspect-square max-w-md mx-auto rounded-2xl overflow-hidden">
                <Image
                  src={info.logoUrl}
                  alt={info.name}
                  fill
                  className="object-contain"
                />
              </div>
            ) : (
              /* Logo fallback — branded card, no banned graduation cap icon */
              <div className="aspect-square max-w-md mx-auto bg-deep-green rounded-2xl flex flex-col items-center justify-center p-10 select-none">
                <div
                  className="font-display font-semibold text-white text-center leading-tight mb-3"
                  style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}
                  aria-hidden="true"
                >
                  MSN Académie
                  <br />
                  <span className="text-coral">Bouji</span>
                  <span className="text-coral">.</span>
                </div>
                <p className="text-white/50 text-sm text-center">
                  Centre de Formation Professionnelle
                </p>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* ── Values ── */}
      <Section bgColor="gray" className="py-16 lg:py-20">
        <div className="text-center mb-12">
          <h2
            className="font-display font-semibold text-primary"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
          >
            Nos Valeurs
          </h2>
          <p className="mt-4 text-body-muted max-w-2xl mx-auto leading-relaxed">
            Les principes qui guident notre approche pédagogique
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((value) => (
            <div
              key={value.title}
              className="bg-canvas rounded-xl p-6 border border-card-border hover:border-hairline hover:shadow-md transition-all duration-200 text-center"
            >
              <div className="w-14 h-14 bg-deep-green rounded-xl flex items-center justify-center mx-auto mb-4" aria-hidden="true">
                <value.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-base font-semibold text-ink mb-2">{value.title}</h3>
              <p className="text-body-muted text-sm leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Mission & Vision ── */}
      <Section className="py-16 lg:py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { icon: Zap, title: 'Notre Mission', text: info.missionText },
            { icon: Eye, title: 'Notre Vision',  text: info.visionText  },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="bg-canvas rounded-xl p-8 border border-card-border hover:border-hairline hover:shadow-md transition-all duration-200"
            >
              <div className="w-14 h-14 bg-deep-green rounded-xl flex items-center justify-center mb-6" aria-hidden="true">
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3
                className="font-display font-semibold text-ink mb-4"
                style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)' }}
              >
                {title}
              </h3>
              <div className="space-y-3 text-body-muted leading-relaxed">
                {text.split('\n').filter(Boolean).map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Coordinates ── */}
      <Section bgColor="gray" className="py-16 lg:py-20">
        <div className="text-center mb-12">
          <h2
            className="font-display font-semibold text-primary"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}
          >
            Nos Coordonnées
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Address — always shown */}
          <div className="bg-canvas rounded-xl p-6 border border-card-border text-center">
            <div className="w-12 h-12 bg-deep-green rounded-full flex items-center justify-center mx-auto mb-4" aria-hidden="true">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-ink mb-2">Adresse</h3>
            <p className="text-body-muted text-sm leading-relaxed">
              {info.address && <span>{info.address}<br /></span>}
              {info.city}{info.region && `, ${info.region}`}
              {info.country && <span><br />{info.country}</span>}
            </p>
          </div>

          {/* Phone — shown when configured */}
          {info.phone && (
            <div className="bg-canvas rounded-xl p-6 border border-card-border text-center">
              <div className="w-12 h-12 bg-deep-green rounded-full flex items-center justify-center mx-auto mb-4" aria-hidden="true">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-ink mb-2">Téléphone</h3>
              <a
                href={`tel:${info.phone}`}
                className="text-deep-green hover:text-green-hover font-semibold transition-colors duration-150"
              >
                {info.phone}
              </a>
            </div>
          )}

          {/* Email — shown when configured */}
          {info.email && (
            <div className="bg-canvas rounded-xl p-6 border border-card-border text-center">
              <div className="w-12 h-12 bg-deep-green rounded-full flex items-center justify-center mx-auto mb-4" aria-hidden="true">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-ink mb-2">Email</h3>
              <a
                href={`mailto:${info.email}`}
                className="text-deep-green hover:text-green-hover font-semibold transition-colors duration-150 break-all text-sm"
              >
                {info.email}
              </a>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
