import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Github,
  Instagram,
  Linkedin,
  MessageSquare,
  UserPlus,
  X,
} from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { communityLinks, domainsData, type SocialLinkConfig } from '../data/clubData';
import { fadeInUp, FORGE_EASE, staggerContainer, viewportConfig } from '../lib/animations';
import { useModalBehavior } from '../lib/useModalBehavior';
import { supabase, supabaseSetupMessage } from '../lib/supabase';

const channelIcons: Record<SocialLinkConfig['id'], typeof UserPlus> = {
  registration: UserPlus,
  whatsapp: MessageSquare,
  instagram: Instagram,
  linkedin: Linkedin,
  github: Github,
};

export function JoinSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState('');
  const [branchYear, setBranchYear] = useState('');
  const [selectedDomain, setSelectedDomain] = useState(domainsData[0].name);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const resetModal = () => {
    setModalOpen(false);
    setTimeout(() => {
      setSubmitted(false);
      setFullName('');
      setBranchYear('');
      setEmail('');
      setSubmitError('');
      setIsSubmitting(false);
    }, 250);
  };

  useModalBehavior(modalOpen, resetModal);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!supabase) {
      setSubmitError(supabaseSetupMessage);
      return;
    }
    const client = supabase;

    setIsSubmitting(true);
    try {
      const { error } = await client.from('membership_applications').insert({
        full_name: fullName.trim(),
        email: email.trim(),
        branch_year: branchYear.trim(),
        domain: selectedDomain,
      });

      if (error) {
        setSubmitError(`Unable to submit your application: ${error.message}`);
        return;
      }

      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? `Unable to reach Supabase: ${error.message}`
          : 'Unable to reach Supabase. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="join"
      className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[460px] w-[760px] -translate-x-1/2 -translate-y-1/2 forge-glow-hero-blue"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-b from-[#101425] via-[#0a0d17] to-[#07080d] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.6)] sm:p-12 lg:p-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 forge-grid-bg forge-grid-masked opacity-40"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <motion.span
                variants={fadeInUp}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-200"
              >
                07 // OPEN RECRUITMENT &amp; COMMUNITY
              </motion.span>

              <motion.h2
                variants={fadeInUp}
                className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]"
              >
                YOUR NEXT BIG IDEA STARTS{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                  HERE.
                </span>
              </motion.h2>

              <motion.p
                variants={fadeInUp}
                className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                Stop waiting for the perfect opportunity. Find your people, build something meaningful, and become part of the next generation of creators.
              </motion.p>

              <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton onClick={() => setModalOpen(true)} variant="primary">
                  <span>JOIN THE COMMUNITY</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </MagneticButton>
              </motion.div>
            </div>

            <motion.div variants={fadeInUp} className="space-y-3 lg:col-span-5">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                <span>Community Channels</span>
                <span className="text-cyan-300">MITS Gwalior</span>
              </div>

              {communityLinks.map((channel) => {
                const Icon = channelIcons[channel.id];
                const isModalLink = channel.url === '#join-modal';

                if (isModalLink) {
                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => setModalOpen(true)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border border-blue-400/30 bg-blue-500/[0.08] px-4 py-3.5 text-left transition-all duration-200 hover:border-blue-400/55 hover:bg-blue-500/[0.14]"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-[#0b0e18] text-cyan-300">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-display text-sm font-semibold text-white">
                            {channel.label}
                          </p>
                          <p className="font-mono text-[11px] text-cyan-200">
                            {channel.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-cyan-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  );
                }

                if (channel.url) {
                  return (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-all duration-200 hover:border-blue-400/45 hover:bg-blue-500/[0.08]"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0b0e18] text-cyan-300 transition-colors group-hover:border-cyan-400/40">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="font-display text-sm font-semibold text-white">
                            {channel.label}
                          </p>
                          <p className="font-mono text-[11px] text-slate-300">
                            {channel.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                    </a>
                  );
                }

                return (
                  <div
                    key={channel.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 opacity-85"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0b0e18] text-slate-400">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-slate-200">
                          {channel.label}
                        </p>
                        <p className="font-mono text-[11px] text-slate-400">
                          {channel.handle}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      <Clock className="h-3 w-3" />
                      <span>Soon</span>
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetModal}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="join-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: FORGE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/15 bg-[#0b0e18] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={resetModal}
                aria-label="Close application modal"
                className="absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {!submitted ? (
                <>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                    TECHFORGE // MEMBERSHIP INTAKE
                  </span>
                  <h3
                    id="join-modal-title"
                    className="mt-2 font-display text-2xl font-bold text-white"
                  >
                    Apply to Join TechForge
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Express your interest for the upcoming MITS Gwalior onboarding cycle.
                  </p>

                  {submitError && (
                    <p
                      role="alert"
                      className="mt-4 rounded-xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                    >
                      {submitError}
                    </p>
                  )}

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="tf-name"
                        className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-300"
                      >
                        Full Name
                      </label>
                      <input
                        id="tf-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:border-blue-400 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="tf-email"
                          className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-300"
                        >
                          Institute Email
                        </label>
                        <input
                          id="tf-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@mitsgwalior.in"
                          className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:border-blue-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="tf-branch"
                          className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-300"
                        >
                          Branch &amp; Year
                        </label>
                        <input
                          id="tf-branch"
                          type="text"
                          required
                          value={branchYear}
                          onChange={(e) => setBranchYear(e.target.value)}
                          placeholder="e.g. CSE • 2nd Year"
                          className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:border-blue-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="tf-domain"
                        className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-300"
                      >
                        Primary Domain Interest
                      </label>
                      <select
                        id="tf-domain"
                        value={selectedDomain}
                        onChange={(e) => setSelectedDomain(e.target.value)}
                        className="w-full rounded-xl border border-white/12 bg-[#0f1320] px-4 py-2.5 text-sm text-white focus:border-blue-400 focus:outline-none"
                      >
                        {domainsData.map((d) => (
                          <option key={d.id} value={d.name}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex justify-end gap-3 pt-3">
                      <button
                        type="button"
                        onClick={resetModal}
                        className="cursor-pointer rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-slate-300 hover:bg-white/5 hover:text-white"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-white hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
                      >
                        <span>{isSubmitting ? 'Submitting…' : 'Submit Request'}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Application Received
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    Thanks, <span className="font-semibold text-white">{fullName}</span>. Your interest in{' '}
                    <span className="text-cyan-300">{selectedDomain}</span> has been sent to the TechForge team.
                  </p>
                  <button
                    type="button"
                    onClick={resetModal}
                    className="mt-6 cursor-pointer rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-white"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
