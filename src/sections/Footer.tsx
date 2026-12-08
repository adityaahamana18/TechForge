import { Github, Instagram, Linkedin, Mail, MapPin, MessageSquare } from 'lucide-react';
import { ForgeLogo } from '../components/ForgeLogo';
import { clubConfig, communityLinks, navItems } from '../data/clubData';

const footerSocialIcons = {
  whatsapp: MessageSquare,
  instagram: Instagram,
  linkedin: Linkedin,
  github: Github,
};

export function Footer() {
  const socials = communityLinks.filter(
    (item): item is typeof item & { id: keyof typeof footerSocialIcons } =>
      item.id !== 'registration'
  );

  const footerNav = [...navItems, { label: 'Join Us', href: '#join', id: 'join' }];

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#05060a]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <a href="#home" aria-label="Back to top">
              <ForgeLogo size="lg" showSubtext />
            </a>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">
              A student-led technical and developer community at{' '}
              <span className="text-slate-200">{clubConfig.institution}</span>{' '}
              dedicated to turning curiosity into real-world engineering.
            </p>
            <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
              {clubConfig.tagline}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {footerNav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              Campus &amp; Connect
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-slate-400">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{clubConfig.location}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-violet-400" />
                {clubConfig.email ? (
                  <a
                    href={`mailto:${clubConfig.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {clubConfig.email}
                  </a>
                ) : (
                  <span>Official club email pending setup</span>
                )}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {socials.map((social) => {
                const Icon = footerSocialIcons[social.id];
                if (social.url) {
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-all hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                }

                return (
                  <span
                    key={social.id}
                    title={`${social.label} — link pending configuration`}
                    aria-label={`${social.label} pending`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.02] text-slate-500"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {clubConfig.copyrightYear} {clubConfig.name} — {clubConfig.institution}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
            MITS GWALIOR • TECH COMMUNITY
          </p>
        </div>
      </div>
    </footer>
  );
}
