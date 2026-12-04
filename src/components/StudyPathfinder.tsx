import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Compass,
  Globe2,
  GraduationCap,
} from 'lucide-react';
import { PageId } from './Navbar';
import { SpotlightCard } from './SpotlightCard';
import { STUDY_DESTINATIONS } from '../data/consultancyData';
import { DESTINATION_DIRECTORIES } from '../data/destinationDirectories';
import { OFFICIAL_PARTNERS } from '../data/partnersData';
import { GLOBAL_SCHOLARSHIPS } from '../data/scholarshipsData';
import { DestinationRegionId } from '../pages/DestinationsPage';

type PathfinderLevel = 'Foundation' | 'Diploma' | 'Undergraduate' | 'Masters';
type PathfinderGoal =
  | 'affordable'
  | 'fast-visa'
  | 'post-study'
  | 'scholarships';
type PathfinderRegion = 'any' | 'malaysia' | 'europe' | 'uk' | 'canada' | 'australia';

interface StudyPathfinderProps {
  onNavigate: (page: PageId) => void;
  onSelectDestination?: (destId: DestinationRegionId) => void;
}

const LEVEL_OPTIONS: PathfinderLevel[] = [
  'Foundation',
  'Diploma',
  'Undergraduate',
  'Masters',
];

const GOAL_OPTIONS: { id: PathfinderGoal; label: string; hint: string }[] = [
  {
    id: 'affordable',
    label: 'Tuition Value & Public EU',
    hint: 'Cost-effective pathways',
  },
  {
    id: 'fast-visa',
    label: 'Streamlined Visa & Pathway',
    hint: 'Rapid intake turnaround',
  },
  {
    id: 'post-study',
    label: 'Post-Study Work & Settlement',
    hint: '2–4 yr work permits',
  },
  {
    id: 'scholarships',
    label: 'Merit & Gov Scholarships',
    hint: 'Fellowships & tuition waivers',
  },
];

const REGION_OPTIONS: { id: PathfinderRegion; label: string }[] = [
  { id: 'any', label: 'Recommend Best Fit' },
  { id: 'malaysia', label: 'Malaysia' },
  { id: 'europe', label: 'Europe' },
  { id: 'uk', label: 'United Kingdom' },
  { id: 'canada', label: 'Canada' },
  { id: 'australia', label: 'Australia' },
];

function resolveRecommendedRegion(
  level: PathfinderLevel,
  goal: PathfinderGoal,
  preferred: PathfinderRegion
): Exclude<PathfinderRegion, 'any'> {
  if (preferred !== 'any') {
    if ((level === 'Foundation' || level === 'Diploma') && preferred !== 'malaysia') {
      return 'malaysia';
    }
    return preferred;
  }
  if (level === 'Foundation' || level === 'Diploma') return 'malaysia';
  switch (goal) {
    case 'affordable':
      return 'europe';
    case 'fast-visa':
      return 'malaysia';
    case 'post-study':
      return 'canada';
    case 'scholarships':
      return level === 'Masters' ? 'uk' : 'australia';
  }
}

export function StudyPathfinder({
  onNavigate,
  onSelectDestination,
}: StudyPathfinderProps) {
  const [level, setLevel] = useState<PathfinderLevel>('Undergraduate');
  const [goal, setGoal] = useState<PathfinderGoal>('scholarships');
  const [preferredRegion, setPreferredRegion] =
    useState<PathfinderRegion>('any');

  const recommendation = useMemo(() => {
    const matchedSlug = resolveRecommendedRegion(level, goal, preferredRegion);
    const dest =
      STUDY_DESTINATIONS.find((d) => d.id === matchedSlug) ??
      STUDY_DESTINATIONS[0];

    const directoryRows =
      DESTINATION_DIRECTORIES[
        matchedSlug as keyof typeof DESTINATION_DIRECTORIES
      ] ?? [];

    const matchedPartners = OFFICIAL_PARTNERS.filter((p) => {
      if (matchedSlug === 'europe') return p.region === 'europe';
      if (matchedSlug === 'canada') return p.destinationTarget === 'canada';
      if (matchedSlug === 'australia') return p.destinationTarget === 'australia';
      if (matchedSlug === 'malaysia') return p.destinationTarget === 'malaysia';
      return p.destinationTarget === 'canada' || p.region === 'europe';
    }).slice(0, 4);

    const matchedScholarships = GLOBAL_SCHOLARSHIPS.filter((sch) => {
      const c = sch.country.toLowerCase();
      const levelMatch = sch.levels.includes(level);
      if (!levelMatch) return false;
      if (matchedSlug === 'malaysia') return c.includes('malaysia') || c === 'all';
      if (matchedSlug === 'uk')
        return c.includes('uk') || c.includes('scotland') || c === 'all';
      if (matchedSlug === 'canada') return c.includes('canada') || c === 'all';
      if (matchedSlug === 'australia')
        return c.includes('australia') || c === 'all';
      return (
        c.includes('europe') ||
        c.includes('germany') ||
        c.includes('sweden') ||
        c.includes('spain') ||
        c.includes('ireland') ||
        c === 'all'
      );
    });

    const pathwayFallbackNotice =
      preferredRegion !== 'any' &&
      preferredRegion !== 'malaysia' &&
      (level === 'Foundation' || level === 'Diploma');

    return {
      matchedSlug,
      dest,
      universityCount: directoryRows.length || dest.partnerUniversities.length,
      matchedPartners,
      scholarshipCount: matchedScholarships.length,
      topScholarship: matchedScholarships[0]?.award ?? 'Merit Bursary & Tuition Waiver',
      pathwayFallbackNotice,
    };
  }, [level, goal, preferredRegion]);

  return (
    <SpotlightCard
      as="section"
      className="mt-10 rounded-2xl border border-white/15 bg-[#0B1120]/70 p-6 backdrop-blur-xl hover:border-cyan-400/50 sm:p-8"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Interactive 3-Step Selector */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-cyan-300">
              <Compass className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>Interactive Study Abroad Pathfinder</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-3xl">
              Find your best-fit destination and scholarship track in seconds.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Select your target degree level, priority objective, and region preference to preview matched partner institutions and funding eligibility.
            </p>

            {/* Step 1: Study Level */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-slate-200">
                01. Desired Degree Level
              </p>
              <div
                role="group"
                aria-label="Select desired degree level"
                className="mt-2 flex flex-wrap gap-2"
              >
                {LEVEL_OPTIONS.map((opt) => {
                  const active = level === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setLevel(opt)}
                      aria-pressed={active}
                      className={`min-h-[44px] lg:min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-cyan-400/70 bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white shadow-[0_0_16px_rgba(6,182,212,0.35)]'
                          : 'border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Primary Objective */}
            <div className="mt-5">
              <p className="text-xs font-semibold text-slate-200">
                02. Primary Student Priority
              </p>
              <div
                role="group"
                aria-label="Select primary student priority"
                className="mt-2 grid gap-2 sm:grid-cols-2"
              >
                {GOAL_OPTIONS.map((item) => {
                  const active = goal === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setGoal(item.id)}
                      aria-pressed={active}
                      className={`flex min-h-[44px] flex-col items-start justify-between gap-1 rounded-lg border px-3.5 py-2.5 text-left transition-all min-[420px]:flex-row min-[420px]:items-center min-[420px]:gap-2 ${
                        active
                          ? 'border-cyan-400/70 bg-cyan-500/15 text-white shadow-[0_0_14px_rgba(6,182,212,0.2)]'
                          : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span className="text-xs font-semibold">{item.label}</span>
                      <span className="text-[11px] text-slate-400 shrink-0">
                        {item.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Preferred Region */}
            <div className="mt-5">
              <p className="text-xs font-semibold text-slate-200">
                03. Region Preference
              </p>
              <div
                role="group"
                aria-label="Select region preference"
                className="mt-2 flex flex-wrap gap-1.5"
              >
                {REGION_OPTIONS.map((reg) => {
                  const active = preferredRegion === reg.id;
                  return (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => setPreferredRegion(reg.id)}
                      aria-pressed={active}
                      className={`min-h-[44px] lg:min-h-[38px] rounded-md border px-3 py-1.5 text-xs font-semibold transition-all whitespace-normal text-left min-[480px]:whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                          : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {reg.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live Matched Pathway Output */}
        <div className="flex flex-col justify-between rounded-xl border border-cyan-400/30 bg-[#060B16]/85 p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                <span>Recommended Corridor</span>
              </div>
              <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
                {recommendation.universityCount}+ Institutions
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-bold text-white">
              {recommendation.dest.regionLabel} · {level}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {recommendation.dest.tagline}
            </p>

            {recommendation.pathwayFallbackNotice && (
              <p className="mt-2.5 text-xs font-medium text-amber-300">
                Foundation and Diploma entry tracks route through Malaysia’s accredited credit-transfer and pathway campuses.
              </p>
            )}

            <dl className="mt-4 space-y-2.5 border-y border-white/10 py-3.5 text-xs">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-slate-400">Intake Windows</dt>
                <dd className="text-right font-medium text-white">
                  {recommendation.dest.intakeWindows}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-slate-400">Post-Study Work</dt>
                <dd className="text-right font-medium text-cyan-200">
                  {recommendation.dest.postStudyWork}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-slate-400">Eligible Scholarships</dt>
                <dd className="text-right font-mono font-semibold text-amber-300 tabular-nums">
                  {recommendation.scholarshipCount} Indexed Awards
                </dd>
              </div>
            </dl>

            <div className="mt-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                <Award className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span>Top Funding Track: {recommendation.topScholarship}</span>
              </p>
              {recommendation.matchedPartners.length > 0 && (
                <div className="mt-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                    <GraduationCap className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                    <span>Matched Partner Universities</span>
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {recommendation.matchedPartners.map((partner) => (
                      <li
                        key={partner.id}
                        className="flex items-center gap-1.5 text-xs text-slate-200"
                      >
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-cyan-300"
                          aria-hidden="true"
                        />
                        <span className="truncate">{partner.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                if (onSelectDestination) {
                  onSelectDestination(recommendation.matchedSlug);
                }
                onNavigate('destinations');
              }}
              className="cta-sheen inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_18px_rgba(6,182,212,0.35)] transition-all hover:shadow-[0_0_26px_rgba(6,182,212,0.55)] whitespace-normal text-center min-[480px]:whitespace-nowrap"
            >
              <span>Explore {recommendation.dest.regionLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-cyan-400/50 hover:bg-white/10 whitespace-normal text-center min-[480px]:whitespace-nowrap shrink-0"
            >
              Book Session
            </button>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
