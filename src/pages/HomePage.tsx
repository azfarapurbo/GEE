import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Building2,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe2,
  GraduationCap,
  Mail,
  Phone,
  Plane,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { PageId } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { SpotlightCard } from '../components/SpotlightCard';
import { StudyPathfinder } from '../components/StudyPathfinder';
import {
  COMPANY_CONTACT,
  HERO_COLLAGE_IMAGES,
  PHOTO_FALLBACK_SRC,
  STUDENT_STORIES,
  STUDY_DESTINATIONS,
  TRUST_METRICS,
} from '../data/consultancyData';
import { OFFICIAL_PARTNERS } from '../data/partnersData';
import { GLOBAL_SCHOLARSHIPS } from '../data/scholarshipsData';
import { CONSULTATION_EMAIL } from '../lib/consultations';
import { DestinationRegionId } from './DestinationsPage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectDestination?: (destId: DestinationRegionId) => void;
}

interface AdvisoryPillar {
  number: string;
  target: PageId;
  title: string;
  subtitle: string;
  description: string;
  actionLabel: string;
  icon: typeof Globe2;
  accent: string;
  spanClass: string;
  quickRegions?: { id: DestinationRegionId; label: string }[];
}

const ADVISORY_PILLARS: AdvisoryPillar[] = [
  {
    number: '01.',
    target: 'destinations',
    title: 'Study Destinations & University Directories',
    subtitle: '576+ Indexed Universities · 7 Global Corridors',
    description:
      'Compare accredited universities, city locations, entry pathways, and post-study work rights across Malaysia, UK, Europe, Australia, Canada, and East Asia.',
    actionLabel: 'Explore Destinations',
    icon: Globe2,
    accent: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
    spanClass: 'lg:col-span-7',
    quickRegions: [
      { id: 'malaysia', label: 'Malaysia' },
      { id: 'uk', label: 'United Kingdom' },
      { id: 'europe', label: 'Europe' },
      { id: 'canada', label: 'Canada' },
      { id: 'australia', label: 'Australia' },
      { id: 'usa', label: 'USA' },
    ],
  },
  {
    number: '02.',
    target: 'scholarships',
    title: 'Scholarships & Government Grants',
    subtitle: `${GLOBAL_SCHOLARSHIPS.length} Indexed Awards`,
    description:
      'Filter government fellowships, Chevening, GREAT, DAAD, Erasmus Mundus, GKS, and institutional merit waivers by country and degree level.',
    actionLabel: 'Browse Scholarships',
    icon: Award,
    accent: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
    spanClass: 'lg:col-span-5',
  },
  {
    number: '03.',
    target: 'services',
    title: 'End-to-End Advisory Tracks',
    subtitle: '4 Structured Services',
    description:
      'Dedicated support covering Career & Course Counseling, University Applications, IELTS Preparation, and Embassy Visa Compliance Audits.',
    actionLabel: 'View Services',
    icon: BookOpenCheck,
    accent: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-200',
    spanClass: 'lg:col-span-4',
  },
  {
    number: '04.',
    target: 'stories',
    title: 'Verified Student Outcomes',
    subtitle: 'Admissions & Visa Approvals',
    description:
      'Review real admissions outcomes, Erasmus Mundus awards, and visa approvals secured by students guided through our process.',
    actionLabel: 'Read Student Stories',
    icon: ShieldCheck,
    accent: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
    spanClass: 'lg:col-span-4',
  },
  {
    number: '05.',
    target: 'about',
    title: 'Leadership & Accreditation',
    subtitle: 'A Concern of Sunshine Education',
    description:
      'Led by Samir Rahman (MSc, LSE) with over 15 years in international education, SAT Center #74108 supervision, and diplomatic delegations.',
    actionLabel: 'Meet Our Leadership',
    icon: Users,
    accent: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
    spanClass: 'lg:col-span-4',
  },
  {
    number: '06.',
    target: 'contact',
    title: '1-on-1 Profile Diagnostic & Consultation',
    subtitle: 'Online & In-Office Advisory · Dhaka, Chattogram & Khulna',
    description:
      'Schedule an interactive profile assessment via Google Meet, Zoom, WhatsApp Video, or in person at our regional advisory desks.',
    actionLabel: 'Book Free Session',
    icon: CalendarCheck,
    accent: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
    spanClass: 'lg:col-span-12',
  },
];

const WORKFLOW_STAGES = [
  {
    step: '01',
    duration: 'Within 48 Hours',
    title: 'Academic & Budget Diagnostic',
    detail:
      'Evaluate grades, IELTS or SAT scores, and annual budget within 48 hours to lock in realistic country and university targets with transparent tuition math.',
    checklist: [
      'Transcript & GPA equivalence review across target countries',
      'Tuition & living-cost comparison tailored to family budget',
      'Curated shortlist of 4–6 reach, match, and safe partner campuses',
    ],
  },
  {
    step: '02',
    duration: 'Weeks 1 – 4',
    title: 'Applications & Scholarship Filing',
    detail:
      'Prepare polished statements of purpose, verify academic credentials, and submit university admissions alongside eligible merit or government bursaries.',
    checklist: [
      'Structured Statement of Purpose & academic CV editing',
      'Direct university portal filing & admission offer follow-up',
      'Simultaneous Chevening, DAAD, Erasmus, or university bursary submission',
    ],
  },
  {
    step: '03',
    duration: 'Pre-Departure',
    title: 'Visa Compliance Audit & Arrival',
    detail:
      'Complete EMGS, UKVI CAS, German APS, or study-permit financial checks, credibility mock interviews, housing booking, and pre-departure briefing.',
    checklist: [
      'Two-tier line-by-line sponsor bank & affidavit compliance audit',
      '1-on-1 embassy & university credibility mock interviews',
      'Airport pickup coordination, student housing & local banking setup',
    ],
  },
];

const HERO_CORRIDORS: {
  id: DestinationRegionId;
  label: string;
}[] = [
  { id: 'malaysia', label: 'Malaysia' },
  { id: 'europe', label: 'Europe' },
  { id: 'uk', label: 'UK' },
  { id: 'canada', label: 'Canada' },
  { id: 'australia', label: 'Australia' },
  { id: 'usa', label: 'USA' },
];

export function HomePage({ onNavigate, onSelectDestination }: HomePageProps) {
  const [heroCorridor, setHeroCorridor] =
    useState<DestinationRegionId>('malaysia');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const featuredAlumni = STUDENT_STORIES.slice(0, 6);
  const activeCorridorMeta =
    STUDY_DESTINATIONS.find((d) => d.id === heroCorridor) ??
    STUDY_DESTINATIONS[0];
  const activeAlumni =
    featuredAlumni[spotlightIndex % featuredAlumni.length] ?? STUDENT_STORIES[0];
  const activeStage = WORKFLOW_STAGES[activeStageIdx] ?? WORKFLOW_STAGES[0];

  const partnerRowOne = OFFICIAL_PARTNERS.slice(0, 13);
  const partnerRowTwo = OFFICIAL_PARTNERS.slice(13);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % featuredAlumni.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [featuredAlumni.length]);

  const handleOpenCorridor = (corridorId: DestinationRegionId) => {
    if (onSelectDestination) {
      onSelectDestination(corridorId);
    }
    onNavigate('destinations');
  };

  return (
    <div className="bg-transparent text-white">
      {/* Layer 1: Dynamic Hero Showcase & Corridor Preview */}
      <section className="relative border-b border-white/10 bg-transparent text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Core Proposition + Live Corridor Switcher */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-cyan-300">
                Malaysia <span aria-hidden="true">·</span> Europe{' '}
                <span aria-hidden="true">·</span> United Kingdom{' '}
                <span aria-hidden="true">·</span> Canada{' '}
                <span aria-hidden="true">·</span> Australia
              </p>

              <h1 className="mt-3 font-display text-[clamp(2.25rem,4.1vw,3.65rem)] leading-[1.08] font-bold tracking-tight text-white [text-wrap:balance]">
                Your Global Campus Awaits – Study Abroad with Experts
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                From university shortlisting, IELTS preparation, and merit scholarships to embassy visa approval, Global Education Expert guides international students every step of the way.
              </p>

              {/* Interactive Corridor Preview Strip */}
              <div className="mt-6 rounded-xl border border-white/10 bg-[#0B1120]/65 p-4 backdrop-blur-xl">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-300">
                    Live Corridor Preview
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenCorridor(heroCorridor)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 transition-colors hover:text-white"
                  >
                    <span>Open {activeCorridorMeta.regionLabel} Guide</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="Preview study destination corridors"
                  className="mt-2.5 flex flex-wrap gap-1.5"
                >
                  {HERO_CORRIDORS.map((item) => {
                    const active = heroCorridor === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setHeroCorridor(item.id)}
                        aria-pressed={active}
                        className={`min-h-[44px] lg:min-h-[38px] rounded-md px-3 py-1 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white shadow-[0_0_14px_rgba(6,182,212,0.35)]'
                            : 'border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-xs text-slate-300">
                  <span>
                    Intakes:{' '}
                    <strong className="font-medium text-white">
                      {activeCorridorMeta.intakeWindows}
                    </strong>
                  </span>
                  <span className="text-amber-300 font-medium">
                    {activeCorridorMeta.postStudyWork}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cta-sheen inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(79,70,229,0.45)] transition-all duration-200 hover:shadow-[0_0_30px_rgba(6,182,212,0.65)] whitespace-normal text-center min-[480px]:whitespace-nowrap sm:px-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('destinations')}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/20 bg-[#0B1120]/60 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xl transition-all hover:border-cyan-400/50 hover:bg-white/10 whitespace-normal text-center min-[480px]:whitespace-nowrap sm:px-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore 576+ Universities
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Campus Collage + Live Alumni Outcome Spotlight */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <div className="grid flex-1 gap-4 sm:grid-cols-12">
                <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#0B1120]/60 shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 sm:col-span-7">
                  <div className="relative aspect-[4/3] h-full min-h-[250px] w-full overflow-hidden">
                    <ResilientImage
                      src={activeCorridorMeta.image}
                      alt={activeCorridorMeta.imageAlt}
                      fallbackSrc={HERO_COLLAGE_IMAGES.campusStudents.src}
                      fallbackTitle={activeCorridorMeta.regionLabel}
                      loading="eager"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/40 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                        <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{activeCorridorMeta.regionLabel}</span>
                      </div>
                      <p className="mt-1 font-display text-base font-bold text-white">
                        {activeCorridorMeta.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {activeCorridorMeta.levelsSupported.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 sm:col-span-5">
                  <div className="group relative flex-1 overflow-hidden rounded-2xl border border-white/15 bg-[#0B1120]/60 shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50">
                    <div className="relative aspect-[4/3] h-full min-h-[160px] w-full overflow-hidden">
                      <ResilientImage
                        src={HERO_COLLAGE_IMAGES.airportTravel.src}
                        alt={HERO_COLLAGE_IMAGES.airportTravel.alt}
                        fallbackSrc={PHOTO_FALLBACK_SRC}
                        fallbackTitle="Airport Departure & Visa Readiness"
                        loading="eager"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/40 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-3.5">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
                          <Plane className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Departure Ready</span>
                        </div>
                        <p className="mt-0.5 font-display text-sm font-bold text-white">
                          <AnimatedCounter value="98%" immediate /> Visa Success
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Alumni Outcome Spotlight Card */}
                  <div className="rounded-2xl border border-white/15 bg-[#0B1120]/75 p-4 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-wide text-amber-300">
                        Verified Student Outcome
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setSpotlightIndex(
                              (prev) =>
                                (prev - 1 + featuredAlumni.length) %
                                featuredAlumni.length
                            )
                          }
                          aria-label="Previous alumni outcome"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white lg:h-9 lg:w-9"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setSpotlightIndex(
                              (prev) => (prev + 1) % featuredAlumni.length
                            )
                          }
                          aria-label="Next alumni outcome"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white lg:h-9 lg:w-9"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate('stories')}
                      className="mt-2.5 flex w-full items-center gap-3 text-left group/alumni"
                    >
                      <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-cyan-400/40 bg-[#0B1120]">
                        {activeAlumni.portraitImage ? (
                          <img
                            src={activeAlumni.portraitImage}
                            alt={activeAlumni.studentName}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs font-bold text-cyan-300">
                            {activeAlumni.studentName.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-xs font-bold text-white group-hover/alumni:text-cyan-300 transition-colors">
                          {activeAlumni.studentName}
                        </p>
                        <p className="truncate text-[11px] text-cyan-200">
                          {activeAlumni.university}
                        </p>
                        <p className="truncate text-[11px] text-slate-400">
                          {activeAlumni.destinationLabel} · {activeAlumni.outcomeMetric}
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Trust Metrics Strip */}
          <SpotlightCard className="mt-10 rounded-xl border border-white/10 bg-[#0B1120]/60 backdrop-blur-xl hover:border-cyan-400/50">
            <div className="grid grid-cols-2 divide-y divide-white/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {TRUST_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="px-5 py-5 transition-colors hover:bg-white/[0.04] sm:px-6"
                >
                  <p className="font-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                    <AnimatedCounter value={metric.value} immediate />
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-100">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{metric.context}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Interactive Study Abroad Pathfinder */}
          <StudyPathfinder
            onNavigate={onNavigate}
            onSelectDestination={onSelectDestination}
          />
        </div>
      </section>

      {/* Layer 2: Asymmetric Bento Showcase of Dedicated Consultancy Workspaces */}
      <section className="mx-auto max-w-7xl bg-transparent px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-cyan-300">
                Structured Advisory Platform
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-3xl">
                Every stage of your study abroad journey in dedicated workspaces.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-slate-400 sm:text-right">
              Explore regional admissions directories, scholarship registries, visa compliance workflows, and verified placements.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {ADVISORY_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal
                key={pillar.number}
                staggerIndex={idx % 3}
                className={`h-full ${pillar.spanClass}`}
              >
                <SpotlightCard
                  as="article"
                  className="h-full rounded-xl border border-white/10 bg-[#0B1120]/60 p-6 backdrop-blur-xl hover:border-cyan-400/50"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs font-semibold text-cyan-300 tabular-nums">
                          {pillar.number} {pillar.subtitle}
                        </span>
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border backdrop-blur-md ${pillar.accent}`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold text-white sm:text-xl">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {pillar.description}
                      </p>

                      {pillar.quickRegions && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {pillar.quickRegions.map((reg) => (
                            <button
                              key={reg.id}
                              type="button"
                              onClick={() => handleOpenCorridor(reg.id)}
                              className="min-h-[44px] lg:min-h-[36px] rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-white whitespace-nowrap shrink-0"
                            >
                              {reg.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(pillar.target)}
                        className="inline-flex min-h-[44px] lg:min-h-[38px] items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-white whitespace-normal text-left min-[480px]:whitespace-nowrap"
                      >
                        <span>{pillar.actionLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Continuous Dual-Track Showcase of All 25 Partner Institutions */}
        <ScrollReveal>
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#0B1120]/65 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-cyan-400/45 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wide text-cyan-300">
                  Our Partners · Hover Any Track to Pause
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                  Official Global University Partners ({OFFICIAL_PARTNERS.length})
                </h3>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  Direct application channels with accredited institutions across Canada, USA, Europe, Australia, New Zealand, and Malaysia.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('partners')}
                className="inline-flex min-h-[44px] lg:min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25 hover:text-white whitespace-normal text-center min-[480px]:whitespace-nowrap shrink-0"
              >
                <span>View All {OFFICIAL_PARTNERS.length} Partners</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <div className="marquee-wrapper mt-6 space-y-3 overflow-hidden">
              <div className="flex w-max gap-3 animate-marquee">
                {[...partnerRowOne, ...partnerRowOne].map((partner, idx) => (
                  <button
                    key={`r1-${partner.id}-${idx}`}
                    type="button"
                    onClick={() => onNavigate('partners')}
                    title={`${partner.name} (${partner.country})`}
                    className="flex h-20 w-44 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/95 p-3 transition-transform duration-200 hover:-translate-y-0.5 hover:border-cyan-400"
                  >
                    <img
                      src={partner.image}
                      alt={`${partner.name} logo`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>

              <div className="flex w-max gap-3 animate-marquee-reverse">
                {[...partnerRowTwo, ...partnerRowTwo].map((partner, idx) => (
                  <button
                    key={`r2-${partner.id}-${idx}`}
                    type="button"
                    onClick={() => onNavigate('partners')}
                    title={`${partner.name} (${partner.country})`}
                    className="flex h-20 w-44 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/95 p-3 transition-transform duration-200 hover:-translate-y-0.5 hover:border-cyan-400"
                  >
                    <img
                      src={partner.image}
                      alt={`${partner.name} logo`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Layer 3: Interactive 3-Stage Admissions Explorer */}
      <section className="border-y border-white/10 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wide text-cyan-300">
                  Interactive Admissions Roadmap
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Three disciplined stages from profile review to campus arrival.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex min-h-[44px] lg:min-h-0 items-center gap-1.5 text-sm font-semibold text-cyan-300 underline-offset-4 hover:text-white hover:underline whitespace-normal text-left min-[480px]:whitespace-nowrap"
              >
                <span>View Full Process &amp; Readiness Check</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Stage Selector Buttons */}
            <div className="space-y-3 lg:col-span-5">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const active = activeStageIdx === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    aria-pressed={active}
                    className={`w-full rounded-xl border p-5 text-left transition-all duration-200 ${
                      active
                        ? 'border-cyan-400/70 bg-gradient-to-r from-[#4F46E5]/20 to-[#06B6D4]/20 shadow-[0_0_24px_rgba(6,182,212,0.18)]'
                        : 'border-white/10 bg-[#0B1120]/60 hover:border-white/25 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
                        Stage {stage.step}
                      </span>
                      <span className="text-xs font-medium text-cyan-300">
                        {stage.duration}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-bold text-white">
                      {stage.title}
                    </h3>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Detail Panel */}
            <SpotlightCard className="rounded-2xl border border-white/15 bg-[#0B1120]/70 p-6 backdrop-blur-xl sm:p-8 lg:col-span-7">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
                      Stage {activeStage.step} · {activeStage.duration}
                    </span>
                    <span className="text-xs font-medium text-cyan-300">
                      Counselor Guided Milestone
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    {activeStage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {activeStage.detail}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                    {activeStage.checklist.map((item) => (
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

                <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="cta-sheen inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_18px_rgba(6,182,212,0.35)] transition-all hover:shadow-[0_0_26px_rgba(6,182,212,0.55)] whitespace-normal text-center min-[480px]:whitespace-nowrap"
                  >
                    <span>Start Stage {activeStage.step} With an Advisor</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-cyan-400/50 hover:bg-white/10 whitespace-normal text-center min-[480px]:whitespace-nowrap"
                  >
                    Interactive Readiness Check
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Layer 4: Regional Advisory Desks & Direct Consultation CTA */}
      <section className="mx-auto max-w-7xl bg-transparent px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <ScrollReveal>
          <SpotlightCard className="rounded-2xl border border-white/10 bg-[#0B1120]/60 p-6 backdrop-blur-xl hover:border-cyan-400/45 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wide text-cyan-300">
                  Start Your Application · 2026 &amp; 2027 Intakes
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-3xl">
                  Speak directly with a GEX counselor online or in person.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
                  Consultations are conducted via Google Meet, Zoom, WhatsApp Video, or by appointment at our regional offices. Book your session on our dedicated Consultation page.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="cta-sheen inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(79,70,229,0.35)] transition-all hover:shadow-[0_0_28px_rgba(6,182,212,0.55)] whitespace-normal text-center min-[480px]:whitespace-nowrap"
                  >
                    <span>Book Free Consultation</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('scholarships')}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:bg-white/10 whitespace-normal text-center min-[480px]:whitespace-nowrap"
                  >
                    <span>Check Scholarship Eligibility</span>
                  </button>
                </div>
              </div>

              <div className="space-y-4 rounded-xl border border-white/10 bg-[#0B1120]/70 p-5 text-xs text-slate-300 lg:col-span-5">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-semibold text-white">Phone &amp; WhatsApp Lines</p>
                    <p>
                      Chittagong &amp; Dhaka:{' '}
                      <a
                        href="tel:+8801717149453"
                        className="font-mono text-cyan-300 hover:text-white"
                      >
                        +880 1717149453
                      </a>
                    </p>
                    <p>
                      Khulna:{' '}
                      <a
                        href="tel:+8801686395927"
                        className="font-mono text-cyan-300 hover:text-white"
                      >
                        +880 1686395927
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-white/10 pt-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-white">Email</p>
                    <a
                      href={`mailto:${CONSULTATION_EMAIL}`}
                      className="break-all text-cyan-300 underline-offset-4 hover:text-white hover:underline sm:break-normal"
                    >
                      {CONSULTATION_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-white/10 pt-3">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Chattogram Headquarters</p>
                    <p>{COMPANY_CONTACT.offices[0].addressLines.join(', ')}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-white/10 pt-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Counseling Hours</p>
                    <p>Office: Saturday – Thursday, 10:00 AM – 6:30 PM</p>
                    <p>Online: Sunday – Saturday, 10:00 AM – 6:30 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </section>
    </div>
  );
}
