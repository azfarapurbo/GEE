import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  Maximize2,
  Search,
  X,
} from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { PageId } from '../components/Navbar';
import { ScrollReveal } from '../components/ScrollReveal';
import { SpotlightCard } from '../components/SpotlightCard';
import { STUDENT_STORIES } from '../data/consultancyData';
import {
  StoryArchiveRegion,
  SUCCESS_STORY_GALLERY,
} from '../data/successStoryGallery';

interface StoriesPageProps {
  onNavigate: (page: PageId) => void;
}

type StoriesFilterId = 'all' | StoryArchiveRegion;

const STORY_FILTERS: {
  id: StoriesFilterId;
  label: string;
}[] = [
  { id: 'all', label: 'All Outcomes' },
  { id: 'australia', label: 'Australia' },
  { id: 'malaysia', label: 'Malaysia' },
  { id: 'usa', label: 'USA' },
  { id: 'uk', label: 'UK' },
  { id: 'canada', label: 'Canada' },
  { id: 'europe', label: 'Europe' },
  { id: 'global', label: 'Russia & Global' },
];

const GALLERY_PAGE_SIZE = 12;

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function StoriesPage({ onNavigate }: StoriesPageProps) {
  const [regionFilter, setRegionFilter] = useState<StoriesFilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [scholarshipsOnly, setScholarshipsOnly] = useState(false);
  const [failedPortraits, setFailedPortraits] = useState<Record<string, boolean>>({});
  const [galleryPage, setGalleryPage] = useState(1);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const stories = useMemo(() => {
    return STUDENT_STORIES.filter((s) => {
      const matchesRegion =
        regionFilter === 'all' ||
        (regionFilter === 'global'
          ? s.destinationId === 'east-asia'
          : s.destinationId === regionFilter);

      const matchesSearch =
        !normalizedQuery ||
        s.studentName.toLowerCase().includes(normalizedQuery) ||
        s.university.toLowerCase().includes(normalizedQuery) ||
        s.program.toLowerCase().includes(normalizedQuery) ||
        s.destinationLabel.toLowerCase().includes(normalizedQuery);

      const matchesScholarship =
        !scholarshipsOnly ||
        s.outcomeMetric.toLowerCase().includes('scholarship');

      return matchesRegion && matchesSearch && matchesScholarship;
    });
  }, [regionFilter, normalizedQuery, scholarshipsOnly]);

  const filteredPosters = useMemo(() => {
    return SUCCESS_STORY_GALLERY.filter((poster) => {
      const matchesRegion =
        regionFilter === 'all' || poster.region === regionFilter;
      const matchesScholarship = !scholarshipsOnly || Boolean(poster.scholarship);
      const matchesSearch =
        !normalizedQuery ||
        poster.studentName.toLowerCase().includes(normalizedQuery) ||
        poster.university.toLowerCase().includes(normalizedQuery) ||
        poster.program.toLowerCase().includes(normalizedQuery) ||
        poster.country.toLowerCase().includes(normalizedQuery) ||
        (poster.scholarship?.toLowerCase().includes(normalizedQuery) ?? false);
      return matchesRegion && matchesScholarship && matchesSearch;
    });
  }, [regionFilter, scholarshipsOnly, normalizedQuery]);

  const totalGalleryPages = Math.max(
    1,
    Math.ceil(filteredPosters.length / GALLERY_PAGE_SIZE)
  );
  const safePage = Math.min(galleryPage, totalGalleryPages);
  const galleryStart = (safePage - 1) * GALLERY_PAGE_SIZE;
  const visiblePosters = filteredPosters.slice(
    galleryStart,
    galleryStart + GALLERY_PAGE_SIZE
  );

  useEffect(() => {
    setGalleryPage(1);
    setLightboxIdx(null);
  }, [regionFilter, searchQuery, scholarshipsOnly]);

  useEffect(() => {
    if (lightboxIdx === null || filteredPosters.length === 0) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredPosters.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPosters.length) % filteredPosters.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, filteredPosters.length]);

  const activeLightboxPoster =
    lightboxIdx !== null ? filteredPosters[lightboxIdx] ?? null : null;

  const scholarshipCount = useMemo(
    () => SUCCESS_STORY_GALLERY.filter((p) => Boolean(p.scholarship)).length,
    []
  );

  return (
    <div className="bg-transparent text-white">
      <section className="border-b border-white/10 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wide text-cyan-300">
            Student Success Stories
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
            Verified admissions, Erasmus Mundus awards, and international placements.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Explore real student placement milestones, university scholarships, and alumni testimonials from Global Education Expert across Australia, Malaysia, the United States, the United Kingdom, Canada, Europe, and global medical programs.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-[#0B1120]/60 px-5 py-4 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10">
              <p className="font-display text-2xl font-bold text-white tabular-nums">
                <AnimatedCounter value="500+" immediate />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Students Placed Globally
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0B1120]/60 px-5 py-4 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10">
              <p className="font-display text-2xl font-bold text-cyan-300 tabular-nums">
                <AnimatedCounter value={SUCCESS_STORY_GALLERY.length} immediate />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Documented Student Placements
              </p>
            </div>
            <div className="col-span-2 rounded-xl border border-white/10 bg-[#0B1120]/60 px-5 py-4 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10 sm:col-span-1">
              <p className="font-display text-2xl font-bold text-amber-300 tabular-nums">
                <AnimatedCounter value={scholarshipCount} immediate />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300">
                Verified Scholarship Recipients Listed
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4">
            <div
              role="group"
              aria-label="Filter stories by destination"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#0B1120]/60 p-1 backdrop-blur-xl"
            >
              {STORY_FILTERS.map((tab) => {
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

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-md">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search student name, university, degree, or country..."
                  aria-label="Search student success stories"
                  className="min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0B1120]/80 py-2 pr-3 pl-9 text-base md:text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setScholarshipsOnly((prev) => !prev)}
                aria-pressed={scholarshipsOnly}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-all whitespace-normal text-center min-[480px]:whitespace-nowrap shrink-0 ${
                  scholarshipsOnly
                    ? 'border-amber-400/60 bg-amber-500/20 text-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.2)]'
                    : 'border-white/15 bg-[#0B1120]/70 text-slate-300 hover:border-amber-400/40 hover:text-white'
                }`}
              >
                <Award className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>Scholarships Only ({scholarshipCount})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Layer 1: Alumni Reviews & Portraits */}
      {stories.length > 0 && (
        <section className="mx-auto max-w-7xl bg-transparent px-4 pt-14 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-cyan-300">
                Alumni Voices
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Verified Student Testimonials
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Showing {stories.length} of {STUDENT_STORIES.length} featured reviews
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((story, idx) => {
              const hasPortrait =
                Boolean(story.portraitImage) && !failedPortraits[story.id];
              const isCircularPortrait = Boolean(
                story.portraitImage?.includes('/r_max/')
              );

              return (
                <ScrollReveal key={story.id} staggerIndex={idx % 3} className="h-full">
                  <SpotlightCard
                    as="article"
                    className="h-full overflow-hidden rounded-xl border border-white/10 bg-[#0B1120]/60 backdrop-blur-xl hover:border-cyan-400/50"
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#0F172A] via-[#0B1120] to-[#111C35]">
                          {hasPortrait ? (
                            <img
                              src={story.portraitImage}
                              alt={story.portraitAlt || story.studentName}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedPortraits((prev) => ({
                                  ...prev,
                                  [story.id]: true,
                                }))
                              }
                              className={`h-full w-full transition-transform duration-500 hover:scale-105 ${
                                isCircularPortrait
                                  ? 'object-contain p-3'
                                  : 'object-cover object-top'
                              }`}
                            />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/40 bg-gradient-to-br from-indigo-500/25 to-cyan-500/25 font-display text-xl font-bold text-cyan-200 shadow-[0_0_24px_rgba(6,182,212,0.2)]">
                              {getInitials(story.studentName)}
                            </div>
                            <p className="mt-3 text-xs font-semibold text-cyan-300">
                              {story.destinationLabel}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-400">
                              {story.university}
                            </p>
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0B1120]/85 to-transparent"
                        />
                      </div>

                      <div className="px-6 pt-5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                          <span className="font-semibold text-cyan-300">
                            {story.destinationLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{story.degreeLevel}</span>
                        </div>
                        <p className="mt-1.5 font-display text-sm font-semibold text-amber-300">
                          {story.outcomeMetric}
                        </p>
                        <blockquote className="mt-3 text-sm leading-relaxed text-slate-200">
                          “{story.quote}”
                        </blockquote>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-white/10 px-6 py-4">
                      <p className="font-display text-base font-semibold text-white">
                        {story.studentName}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        Origin: {story.originCountry} · Admitted to {story.university}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {story.program} · {story.intakeYear}
                      </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>
        </section>
      )}

      {/* Layer 2: Official Visa & Admission Gallery with Extracted Student Records */}
      <section className="mx-auto max-w-7xl bg-transparent px-4 py-14 sm:px-6 lg:px-8">
        <div
          className={
            stories.length > 0 ? 'mt-2 border-t border-white/10 pt-14' : ''
          }
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-cyan-300">
                Official Student Placement Archive
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                Visa, Scholarship &amp; University Admissions Directory
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Every verified placement includes the student’s portrait card, admitted university, degree program, destination country, and scholarship award. Select any card to view full size.
              </p>
            </div>
            <p className="font-mono text-xs text-slate-400 tabular-nums">
              {filteredPosters.length === 0
                ? '0 matching placements'
                : `Showing ${galleryStart + 1}–${Math.min(
                    galleryStart + GALLERY_PAGE_SIZE,
                    filteredPosters.length
                  )} of ${filteredPosters.length}`}
            </p>
          </div>

          {filteredPosters.length === 0 ? (
            <div className="mt-8 rounded-xl border border-white/10 bg-[#0B1120]/60 px-6 py-12 text-center backdrop-blur-xl">
              <p className="text-sm text-slate-300">
                No student placement records match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setRegionFilter('all');
                  setSearchQuery('');
                  setScholarshipsOnly(false);
                }}
                className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visiblePosters.map((poster, idx) => {
                  const absoluteIdx = galleryStart + idx;
                  return (
                    <SpotlightCard
                      key={poster.id}
                      as="article"
                      className="group overflow-hidden rounded-xl border border-white/10 bg-[#0B1120]/65 backdrop-blur-xl hover:border-cyan-400/60"
                    >
                      <div className="flex h-full flex-col justify-between">
                        <button
                          type="button"
                          onClick={() => setLightboxIdx(absoluteIdx)}
                          className="relative block aspect-[4/3] w-full overflow-hidden bg-[#060913] text-left focus:outline-none"
                        >
                          <img
                            src={poster.image}
                            alt={poster.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                          <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-white/15 bg-[#0B1120]/85 px-2.5 py-1 text-[11px] font-medium text-cyan-200 backdrop-blur-md">
                            <Maximize2 className="h-3 w-3" aria-hidden="true" />
                            <span>Expand</span>
                          </span>
                        </button>

                      <div className="flex flex-1 flex-col justify-between border-t border-white/10 p-4">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300">
                              <MapPin
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{poster.country}</span>
                            </span>
                            {poster.scholarship && (
                              <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-200">
                                <Award
                                  className="h-3 w-3 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{poster.scholarship}</span>
                              </span>
                            )}
                          </div>

                          <h3 className="mt-2 font-display text-base font-bold text-white">
                            {poster.studentName}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-slate-200">
                            {poster.university}
                          </p>
                          <p className="mt-1 inline-flex items-start gap-1.5 text-xs text-slate-400">
                            <GraduationCap
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300/80"
                              aria-hidden="true"
                            />
                            <span>{poster.program}</span>
                          </p>
                        </div>
                      </div>
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>

              {/* Pagination Controls */}
              {totalGalleryPages > 1 && (
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0B1120]/60 px-5 py-4 backdrop-blur-xl">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setGalleryPage((p) => Math.max(1, p - 1))}
                    className="inline-flex min-h-[44px] lg:min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-cyan-400/50 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {Array.from({ length: totalGalleryPages }, (_, i) => i + 1).map(
                      (pageNum) => {
                        const active = pageNum === safePage;
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            onClick={() => setGalleryPage(pageNum)}
                            aria-current={active ? 'page' : undefined}
                            className={`min-h-[44px] min-w-[44px] lg:h-9 lg:min-w-[36px] rounded-md px-2.5 text-xs font-semibold transition-all tabular-nums ${
                              active
                                ? 'bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white shadow-sm'
                                : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/40 hover:text-white'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      }
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={safePage >= totalGalleryPages}
                    onClick={() =>
                      setGalleryPage((p) => Math.min(totalGalleryPages, p + 1))
                    }
                    className="inline-flex min-h-[44px] lg:min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-cyan-400/50 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Layer 3: Direct Consultation CTA */}
        <ScrollReveal>
          <SpotlightCard className="mt-14 rounded-xl border border-white/10 bg-[#0B1120]/60 px-8 py-10 text-white backdrop-blur-xl hover:border-cyan-400/50">
            <div className="sm:flex sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Start building your own admission case
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-300">
                  Share your target degree and preferred country in a free 30-minute consultation session.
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

      {/* Accessible Lightbox Modal */}
      {activeLightboxPoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeLightboxPoster.studentName} — ${activeLightboxPoster.university}`}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0B1120] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-5">
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-bold text-white">
                  {activeLightboxPoster.studentName}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  {activeLightboxPoster.program} ·{' '}
                  <span className="text-cyan-300">
                    {activeLightboxPoster.university}
                  </span>{' '}
                  ({activeLightboxPoster.country})
                </p>
                {activeLightboxPoster.scholarship && (
                  <p className="mt-1 inline-flex items-center gap-1 rounded border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-200">
                    <Award className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{activeLightboxPoster.scholarship}</span>
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close expanded view"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400/50 hover:text-white lg:h-9 lg:w-9"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#060913] p-3 sm:p-4">
              <img
                src={activeLightboxPoster.image}
                alt={activeLightboxPoster.alt}
                className="max-h-[64vh] w-auto rounded-lg object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-white/10 px-4 py-3 sm:px-5">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + filteredPosters.length) %
                        filteredPosters.length
                  )
                }
                className="inline-flex min-h-[44px] lg:min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-cyan-400/50 hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {(lightboxIdx ?? 0) + 1} / {filteredPosters.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null ? null : (prev + 1) % filteredPosters.length
                  )
                }
                className="inline-flex min-h-[44px] lg:min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-cyan-400/50 hover:bg-white/10"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
