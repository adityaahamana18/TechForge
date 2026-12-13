import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Instagram, Linkedin, Mail, MapPin, MessageSquare } from 'lucide-react';
import { ForgeLogo } from '../components/ForgeLogo';
import { clubConfig, communityLinks } from '../data/clubData';
import { useModalBehavior } from '../lib/useModalBehavior';
import { useSiteContent } from '../lib/SiteContentContext';

const footerSocialIcons = {
  whatsapp: MessageSquare,
  instagram: Instagram,
  linkedin: Linkedin,
  github: Github,
};

const footerNavLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Domains', href: '#domains', id: 'domains' },
  { label: 'Events', href: '#events', id: 'events' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Team', href: '#team', id: 'team' },
];

const developers = ['Aditya Ahamana', 'Ronak Gupta'];

export function Footer() {
  const { copy } = useSiteContent();
  const [selectedDeveloper, setSelectedDeveloper] = useState<string | null>(null);
  useModalBehavior(Boolean(selectedDeveloper), () => setSelectedDeveloper(null));
  const name = copy('global.name', clubConfig.name);
  const institution = copy('global.institution', clubConfig.institution);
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

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#05060a]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">

          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="/"
              aria-label="Back to home"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              <ForgeLogo size="lg" />
            </a>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">
              A student club at{' '}
              <span className="text-slate-200">{institution}</span>{' '}
              where students learn, share ideas, and build together.
            </p>
            <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
              {tagline}
            </p>

            {socials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {socials.map((social) => {
                  const Icon = footerSocialIcons[social.id as keyof typeof footerSocialIcons];
                  if (!Icon) return null;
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

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerNavLinks.map((item) => (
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

          {/* Contact column */}
          <div className="lg:col-span-3">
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
          </div>

          {/* Map column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
              Find Us
            </h3>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.08]">
              <iframe
                title="MITS Gwalior Campus Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3602.3!2d78.1823!3d26.2313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c5e9a7a7a7a7%3A0x1234567890abcdef!2sMadhav%20Institute%20of%20Technology%20%26%20Science%2C%20Gwalior!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="180"
                style={{ border: 0, display: 'block', filter: 'invert(90%) hue-rotate(180deg) brightness(0.85) contrast(1.1)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href="https://maps.google.com/?q=Madhav+Institute+of+Technology+and+Science+Gwalior"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-blue-400 transition-colors hover:text-blue-300"
            >
              <MapPin className="h-3 w-3" />
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.07] pt-6">
          <p>
            &copy; {copyrightYear} {name} — {institution}. All rights reserved.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs text-slate-500">Developed by</span>
              {developers.map((developer) => (
                <button
                  key={developer}
                  type="button"
                  onClick={() => setSelectedDeveloper(developer)}
                  className="cursor-pointer rounded-lg border border-white/[0.09] bg-white/[0.025] px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  {developer}
                </button>
              ))}
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
              {eyebrow}
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedDeveloper && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDeveloper(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="developer-card-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#0b0d12] p-6 shadow-2xl"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Website developer
              </p>
              <h2 id="developer-card-title" className="mt-2 font-display text-xl font-semibold text-white">
                {selectedDeveloper}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Developer for the TechForge MITS website.
              </p>
              <button
                type="button"
                onClick={() => setSelectedDeveloper(null)}
                className="mt-5 cursor-pointer rounded-lg border border-white/10 px-4 py-2 text-xs text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
