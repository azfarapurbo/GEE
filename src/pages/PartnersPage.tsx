import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  Globe2,
  MapPin,
  Search,
} from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { PageId } from '../components/Navbar';
import { ScrollReveal } from '../components/ScrollReveal';
import { SpotlightCard } from '../components/SpotlightCard';
import { OFFICIAL_PARTNERS, PartnerRegionId } from '../data/partnersData';
import { DestinationRegionId } from './DestinationsPage';

interface PartnersPageProps {
  onNavigate: (page: PageId) => void;
  onSelectDestination?: (destId: DestinationRegionId) => void;
}

const REGION_FILTERS: { id: 'all' | PartnerRegionId; label: string }[] = [
  { id: 'all', label: 'All Partners (25)' },
  { id: 'europe', label: 'Europe (11)' },
  { id: 'canada-usa', label: 'Canada & USA (6)' },
  { id: 'australia-nz', label: 'Australia & NZ (5)' },
  { id: 'malaysia', label: 'Malaysia (3)' },
];

export function PartnersPage({
  onNavigate,
  onSelectDestination,
}: PartnersPageProps) {
  const [regionFilter, setRegionFilter] = useState<'all' | PartnerRegionId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPartners = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OFFICIAL_PARTNERS.filter((partner) => {
      const matchesRegion =
        regionFilter === 'all' || partner.region === regionFilter;
      const matchesSearch =
        !q ||
        partner.name.toLowerCase().includes(q) ||
        partner.country.toLowerCase().includes(q) ||
        partner.city.toLowerCase().includes(q) ||
        partner.institutionType.toLowerCase().includes(q) ||
        partner.flagshipPrograms.toLowerCase().includes(q) ||
        partner.regionLabel.toLowerCase().includes(q);
      return matchesRegion && matchesSearch;
    });
  }, [regionFilter, searchQuery]);

  return (
    <div className="bg-transparent text-white">
      <section className="border-b border-white/10 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wide text-cyan-300">
            Our Partners
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
            Representing accredited global universities and partner institutions.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Global Education Expert collaborates directly with leading public research universities, applied sciences institutes, and specialist schools across Canada, the United States, Europe, Australia, New Zealand, and Malaysia.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-[#0B1120]/60 px-5 py-4 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10">
              <p className="font-display text-2xl font-bold text-white tabular-nums">
                <AnimatedCounter value={OFFICIAL_PARTNERS.length} immediate />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Featured Partner Institutions
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B1120]/60 px-5 py-4 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10">
              <p className="font-display text-2xl font-bold text-cyan-300 tabular-nums">
                <AnimatedCounter value="576+" immediate />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Extended Global University Network
              </p>
            </div>
            <div className="col-span-2 rounded-xl border border-white/10 bg-[#0B1120]/60 px-5 py-4 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10 sm:col-span-1">
              <p className="font-display text-2xl font-bold text-amber-300 tabular-nums">
                <AnimatedCounter value={14} immediate />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Host Countries Represented
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter partner universities by region"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#0B1120]/60 p-1 backdrop-blur-xl"
            >
              {REGION_FILTERS.map((tab) => {
                const active = regionFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setRegionFilter(tab.id)}
                    className={`min-h-[44px] lg:min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white shadow-sm'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search university, city, or program..."
                aria-label="Search partner universities"
                className="min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0B1120]/80 py-2 pr-3 pl-9 text-base md:text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl bg-transparent px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-cyan-300">
              Verified Institutional Profiles
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Global Partner University Directory
            </h2>
          </div>
          <p className="text-xs text-slate-400 tabular-nums">
            Showing {filteredPartners.length} of {OFFICIAL_PARTNERS.length} partner institutions
          </p>
        </div>

        {filteredPartners.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#0B1120]/60 px-6 py-12 text-center backdrop-blur-xl">
            <p className="text-sm text-slate-300">
              No partner universities match your search query.
            </p>
            <button
              type="button"
              onClick={() => {
                setRegionFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex min-h-[44px] lg:min-h-[40px] items-center rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPartners.map((partner, idx) => (
              <ScrollReveal key={partner.id} staggerIndex={idx % 3} className="h-full">
                <SpotlightCard
                  as="article"
                  className="h-full rounded-xl border border-white/10 bg-[#0B1120]/65 p-5 backdrop-blur-xl hover:border-cyan-400/50"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-white/95 p-4 shadow-inner">
                        <img
                          src={partner.image}
                          alt={`${partner.name} official logo`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover/spot:scale-105"
                        />
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="inline-flex items-center gap-1 font-semibold text-cyan-300">
                          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>
                            {partner.city}, {partner.country}
                          </span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{partner.regionLabel}</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-white">
                        {partner.name}
                      </h3>

                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                        <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{partner.institutionType}</span>
                      </p>

                      <p className="mt-3 text-xs leading-relaxed text-slate-300">
                        {partner.overview}
                      </p>

                      <dl className="mt-4 space-y-2 border-t border-white/10 pt-3 text-xs">
                        <div className="flex items-start gap-2">
                          <BookOpen
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="font-semibold text-slate-200">
                              Flagship Faculties
                            </dt>
                            <dd className="text-slate-300">
                              {partner.flagshipPrograms}
                            </dd>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Calendar
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300"
                            aria-hidden="true"
                          />
                          <div>
                            <dt className="font-semibold text-slate-200">
                              Intake Windows
                            </dt>
                            <dd className="text-slate-300">{partner.intakes}</dd>
                          </div>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                      <button
                        type="button"
                        onClick={() => {
                          if (onSelectDestination) {
                            onSelectDestination(partner.destinationTarget);
                          }
                          onNavigate('destinations');
                        }}
                        className="inline-flex min-h-[44px] lg:min-h-0 items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-white"
                      >
                        <Globe2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Country Guide</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('contact')}
                        className="inline-flex min-h-[44px] lg:min-h-0 items-center gap-1 text-xs font-semibold text-amber-300 transition-colors hover:text-amber-200"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        )}

        {/* Complete Enlisted 25 Partner Universities Reference */}
        <ScrollReveal>
          <div className="mt-14 rounded-xl border border-white/10 bg-[#0B1120]/60 p-6 backdrop-blur-xl sm:p-8">
            <div className="flex flex-col justify-between gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wide text-cyan-300">
                  Official Roster
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                  Enlisted Partner Universities ({OFFICIAL_PARTNERS.length})
                </h2>
              </div>
              <p className="text-xs text-slate-400">
                Complete list of featured partner institutions
              </p>
            </div>

            <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {OFFICIAL_PARTNERS.map((partner, idx) => (
                <li
                  key={partner.id}
                  className="flex items-start justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs transition-colors hover:border-cyan-400/40 hover:bg-white/[0.06]"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="font-mono font-semibold text-cyan-300 tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span className="min-w-0 font-medium text-white break-words">
                      {partner.name}
                    </span>
                  </div>
                  <span className="shrink-0 text-[11px] text-slate-400">
                    {partner.country}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <SpotlightCard className="mt-12 rounded-xl border border-white/10 bg-[#0B1120]/60 px-6 py-8 text-white backdrop-blur-xl hover:border-cyan-400/50 sm:px-8 sm:py-10">
            <div className="sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Check eligibility for a partner university
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-300">
                  Share your academic transcripts and target intake so our regional admissions desk can shortlist your best-fit partner campuses and available scholarships.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="cta-sheen mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_16px_rgba(79,70,229,0.35)] transition-all hover:shadow-[0_0_24px_rgba(6,182,212,0.55)] whitespace-normal text-center min-[480px]:whitespace-nowrap shrink-0 sm:mt-0"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </section>
    </div>
  );
}
