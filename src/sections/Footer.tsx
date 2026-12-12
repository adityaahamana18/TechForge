import { Github, Instagram, Linkedin, Mail, MapPin, MessageSquare } from 'lucide-react';
import { ForgeLogo } from '../components/ForgeLogo';
import { clubConfig, communityLinks, navItems } from '../data/clubData';
import { useSiteContent } from '../lib/SiteContentContext';
import { appPath } from '../lib/sitePaths';

const footerSocialIcons = {
  whatsapp: MessageSquare,
  instagram: Instagram,
  linkedin: Linkedin,
  github: Github,
};

interface FooterProps {
  minimal?: boolean;
}

export function Footer({ minimal = false }: FooterProps) {
  const { copy } = useSiteContent();
  const name = copy('global.name', clubConfig.name);
  const institution = copy('global.institution', clubConfig.institution);
  const institutionShort = copy('global.institution_short', clubConfig.institutionShort);
  const eyebrow = copy('global.eyebrow', clubConfig.eyebrow);
  const tagline = copy('global.tagline', clubConfig.tagline);
  const email = copy('global.email', clubConfig.email ?? '');
  const location = copy('global.location', clubConfig.location);
  const yearValue = Number(copy('global.copyright_year', String(clubConfig.copyrightYear)));
  const copyrightYear = Number.isInteger(yearValue) && yearValue > 0
    ? yearValue
    : clubConfig.copyrightYear;
  const socials = communityLinks.flatMap((item) => {
    if (item.id === 'registration') return [];
    const url = copy(`social.${item.id}.url`, item.url ?? '');
    return url
      ? [{ ...item, url, label: copy(`social.${item.id}.label`, item.label) }]
      : [];
  });

  const footerNav = [...navItems, { label: 'Join Us', href: appPath('/join'), id: 'join' }];

  if (minimal) {
    return (
      <footer className="minimal-footer">
        <div className="minimal-footer-inner">
          <a href={appPath('/')} aria-label="Back to TechForge home"><ForgeLogo size="sm" /></a>
          <nav aria-label="Footer navigation">
            {['/about', '/domains', '/join'].map((href) => {
              const item = footerNav.find((link) => link.href === appPath(href));
              return item ? <a href={item.href} key={item.id}>{item.label}</a> : null;
            })}
          </nav>
          <p>&copy; {copyrightYear} {name} · {institutionShort}</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#05060a]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <a href={appPath('/')} aria-label="Back to home">
              <ForgeLogo size="lg" />
            </a>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">
              A student club at{' '}
              <span className="text-slate-200">{institution}</span>{' '}
              where students learn, share ideas, and build together.
            </p>
            <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
              {tagline}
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
                <span>{location}</span>
              </p>
              {email && (
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-violet-400" />
                  <a
                    href={`mailto:${email}`}
                    className="transition-colors hover:text-white"
                  >
                    {email}
                  </a>
                </p>
              )}
            </div>

            {socials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2.5">
              {socials.map((social) => {
                if (social.id === 'registration') return null;
                const Icon = footerSocialIcons[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-all hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:text-white"
                    >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {copyrightYear} {name} — {institution}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
            {eyebrow}
          </p>
        </div>
      </div>
    </footer>
  );
}
