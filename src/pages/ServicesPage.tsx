import { useState } from 'react';
import { ArrowRight, Check, CheckSquare, Square } from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { PageId } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { SpotlightCard } from '../components/SpotlightCard';
import { CORE_SERVICES, PHOTO_FALLBACK_SRC } from '../data/consultancyData';
import { GLOBAL_SCHOLARSHIPS } from '../data/scholarshipsData';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
}

const ADMISSIONS_MILESTONES = [
  {
    step: 'Stage 01',
    heading: 'Academic & Budget Diagnostic',
    detail:
      'Review transcripts, English proficiency status, and preferred country budgets within 48 hours of inquiry.',
  },
  {
    step: 'Stage 02',
    heading: 'Offer & Scholarship Submission',
    detail:
      'Submit polished applications to shortlisted partner universities alongside merit bursary forms.',
  },
  {
    step: 'Stage 03',
    heading: 'Embassy & Visa Compliance Audit',
    detail:
      'Verify bank statements, blocked accounts, EMGS/CAS files, and conduct 1-on-1 mock credibility interviews.',
  },
  {
    step: 'Stage 04',
    heading: 'Housing & Pre-Departure Briefing',
    detail:
      'Confirm student accommodation, flight readiness, local banking, and first-week campus onboarding.',
  },
];

const READINESS_CHECKLIST = [
  {
    id: 'passport',
    label: 'Valid Passport (18+ months validity)',
    tip: 'Required before EMGS, CAS, or university portal filing.',
  },
  {
    id: 'transcripts',
    label: 'Academic Transcripts & Certificates',
    tip: 'SSC/HSC, O/A-Levels, or Bachelor mark sheets & provisional certificates.',
  },
  {
    id: 'english',
    label: 'IELTS / TOEFL / SAT or MOI Letter',
    tip: 'Need prep? Our IELTS desk provides mock diagnostics and fast-track coaching.',
  },
  {
    id: 'sop',
    label: 'Statement of Purpose & Academic CV',
    tip: 'We review and sharpen your SOP to satisfy both admissions and scholarship panels.',
  },
  {
    id: 'finance',
    label: 'Sponsor Bank Plan / Scholarship Target',
    tip: 'Line-by-line liquidity verification for embassy compliance.',
  },
];

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [readyItems, setReadyItems] = useState<Record<string, boolean>>({
    passport: true,
    transcripts: true,
  });

  const completedCount = READINESS_CHECKLIST.filter(
    (item) => readyItems[item.id]
  ).length;
  const readinessPct = Math.round(
    (completedCount / READINESS_CHECKLIST.length) * 100
  );

  const toggleReadyItem = (id: string) => {
    setReadyItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-transparent text-white">
      <section className="border-b border-white/10 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wide text-cyan-300">
            Consultancy Scope &amp; Deliverables
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
            Structured higher education advisory from first shortlist to arrival.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            We replace fragmented agency handoffs with a single accountable advisory track covering course selection, applications, scholarships, visa filings, and pre-departure orientation.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-[#0B1120]/60 px-5 py-4 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10">
              <p className="font-display text-2xl font-bold text-white tabular-nums">
                <AnimatedCounter value={CORE_SERVICES.length} immediate />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Core Advisory Tracks
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B1120]/60 px-5 py-4 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10">
              <p className="font-display text-2xl font-bold text-amber-300 tabular-nums">
                <AnimatedCounter value={GLOBAL_SCHOLARSHIPS.length} immediate />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Indexed Scholarships
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B1120]/60 px-5 py-4 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10">
              <p className="font-display text-2xl font-bold text-cyan-300 tabular-nums">
                <AnimatedCounter value="48h" immediate />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Profile Diagnostic Turnaround
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B1120]/60 px-5 py-4 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10">
              <p className="font-display text-2xl font-bold text-white tabular-nums">
                <AnimatedCounter value="98%" immediate />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Visa Approval Accuracy
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl bg-transparent px-4 py-14 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SpotlightCard className="rounded-xl border border-white/10 bg-[#0B1120]/60 backdrop-blur-xl hover:border-cyan-400/50">
            <div className="divide-y divide-white/10">
              {CORE_SERVICES.map((service) => (
                <div
                  key={service.number}
                  className="group grid items-center gap-8 p-6 transition-colors hover:bg-white/[0.03] sm:p-8 lg:grid-cols-12"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/10 lg:col-span-3">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackSrc={PHOTO_FALLBACK_SRC}
                      fallbackTitle={service.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/40 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-2.5 left-3 font-mono text-xs font-semibold text-amber-300 tabular-nums">
                      {service.number} {service.timeline}
                    </span>
                  </div>

                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span className="font-mono font-semibold text-amber-300 tabular-nums">
                        {service.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.stage}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.timeline}</span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-white">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {service.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-5 lg:pl-4">
                    <h3 className="text-xs font-semibold tracking-wide text-cyan-300">
                      Included Deliverables
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-200"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </ScrollReveal>

        {/* Interactive Pre-Application Readiness Diagnostic */}
        <ScrollReveal>
          <SpotlightCard className="mt-14 rounded-2xl border border-white/15 bg-[#0B1120]/70 p-6 backdrop-blur-xl hover:border-cyan-400/50 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wide text-cyan-300">
                  Interactive Application Readiness Check
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-white">
                  Check what you already have ready before applying.
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Tick the items you currently hold. Even if you are missing an English score or SOP, our counselors help prepare every pending item on schedule.
                </p>

                <div className="mt-5 space-y-2.5">
                  {READINESS_CHECKLIST.map((item) => {
                    const checked = Boolean(readyItems[item.id]);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleReadyItem(item.id)}
                        aria-pressed={checked}
                        className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                          checked
                            ? 'border-cyan-400/50 bg-cyan-500/10 text-white'
                            : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare
                            className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                            aria-hidden="true"
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold">{item.label}</p>
                          <p className="mt-0.5 text-xs text-slate-400">{item.tip}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#060B16]/85 p-6 lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-amber-300">
                    Current Readiness Score
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-white tabular-nums">
                      {readinessPct}%
                    </span>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      ({completedCount} of {READINESS_CHECKLIST.length} documents ready)
                    </span>
                  </div>

                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full origin-left bg-gradient-to-r from-[#4F46E5] via-[#06B6D4] to-[#F59E0B] transition-transform duration-300"
                      style={{ transform: `scaleX(${readinessPct / 100})` }}
                    />
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-200">
                    {readinessPct >= 80
                      ? 'Your file is ready for immediate university application & scholarship submission across our 2026–2027 intake windows.'
                      : readinessPct >= 40
                      ? 'You have a solid starting base. Book a free diagnostic session so a counselor can finalize your shortlist and close your remaining document gaps.'
                      : 'Start early with a 1-on-1 profile planning call—our team will map out your passport, IELTS prep, and academic timeline step by step.'}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="cta-sheen inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-5 py-3 text-xs font-semibold text-white shadow-[0_0_18px_rgba(6,182,212,0.35)] transition-all hover:shadow-[0_0_26px_rgba(6,182,212,0.55)]"
                  >
                    <span>Book Free Readiness Review</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>

        {/* Four-Stage Process */}
        <div className="mt-16">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white">
              How Your Application Moves Forward
            </h2>
          </ScrollReveal>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSIONS_MILESTONES.map((milestone, idx) => (
              <ScrollReveal key={milestone.step} staggerIndex={idx} className="h-full">
                <SpotlightCard className="h-full rounded-xl border border-white/10 bg-[#0B1120]/60 p-6 backdrop-blur-xl hover:border-cyan-400/50">
                  <p className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
                    {milestone.step}
                  </p>
                  <h3 className="mt-2 font-display text-base font-semibold text-white">
                    {milestone.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {milestone.detail}
                  </p>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal>
          <SpotlightCard className="mt-14 rounded-xl border border-white/10 bg-[#0B1120]/60 p-6 backdrop-blur-xl hover:border-cyan-400/50 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Unsure which intake or scholarship cycle fits your profile?
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  Explore our indexed scholarships directory or speak directly with an advisor to receive a tailored university shortlist and document checklist.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('scholarships')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:bg-white/10 whitespace-normal text-center min-[480px]:whitespace-nowrap shrink-0"
                >
                  <span>
                    Explore <AnimatedCounter value={GLOBAL_SCHOLARSHIPS.length} /> Scholarships
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cta-sheen inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_16px_rgba(79,70,229,0.35)] transition-all hover:shadow-[0_0_24px_rgba(6,182,212,0.55)] whitespace-normal text-center min-[480px]:whitespace-nowrap shrink-0"
                >
                  <span>Request Profile Assessment</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </section>
    </div>
  );
}
