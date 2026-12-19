import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Search,
  ShieldCheck,
  Trophy,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PROFILE } from '../data/about';
import { EDUCATION_DATA } from '../data/education';
import {
  ACHIEVEMENTS_DATA,
  CERTIFICATES_DATA,
  CERTIFICATE_CATEGORIES,
} from '../data/certificates';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useAnimationSettings } from '../hooks/useAnimationSettings';
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Reveal from '../components/ui/Reveal';
import AnimatedTabs from '../components/ui/AnimatedTabs';
import MaskHeading from '../components/ui/MaskHeading';
import KineticTicker from '../components/ui/KineticTicker';
import { Timeline, TimelineItem } from '../components/shared/Timeline';
import CertificateCard from '../components/shared/CertificateCard';

const AboutPage = () => {
  useDocumentMeta({
    title: 'About & Education | Sahil',
    description:
      'About Sahil Miya Teli, Software Engineer & Full-Stack Developer. Education timeline, verified certificates, and achievements.',
    path: '/about',
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(null);
  const [zoomed, setZoomed] = useState(false);
  const { animationsEnabled } = useAnimationSettings();

  const years = useMemo(() => {
    const unique = Array.from(
      new Set(CERTIFICATES_DATA.map((c) => c.year).filter(Boolean))
    ).sort((a, b) => Number(b) - Number(a));
    return ['All', ...unique];
  }, []);

  const filteredCertificates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...CERTIFICATES_DATA]
      .sort((a, b) => {
        if (Boolean(b.featured) !== Boolean(a.featured)) return b.featured ? 1 : -1;
        return Number(b.year || 0) - Number(a.year || 0);
      })
      .filter((cert) => {
        const matchesCategory = selectedCategory === 'All' || cert.category === selectedCategory;
        const matchesYear = selectedYear === 'All' || cert.year === selectedYear;
        const matchesSearch =
          !q ||
          cert.title.toLowerCase().includes(q) ||
          cert.issuer.toLowerCase().includes(q) ||
          cert.category.toLowerCase().includes(q);
        return matchesCategory && matchesYear && matchesSearch;
      });
  }, [selectedCategory, selectedYear, searchQuery]);

  const previewCert =
    previewIndex !== null && filteredCertificates[previewIndex]
      ? filteredCertificates[previewIndex]
      : null;

  // Keyboard navigation in certificate lightbox
  useEffect(() => {
    if (previewIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setZoomed(false);
        setPreviewIndex((i) => (i + 1) % filteredCertificates.length);
      } else if (e.key === 'ArrowLeft') {
        setZoomed(false);
        setPreviewIndex((i) => (i - 1 + filteredCertificates.length) % filteredCertificates.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewIndex, filteredCertificates.length]);

  return (
    <div>
      {/* Editorial About Hero */}
      <section className="pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 min-w-0 space-y-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">
                01 / About Me
              </p>

              <MaskHeading
                as="h1"
                immediate
                delay={0.05}
                className="font-display text-[clamp(2.25rem,4.6vw,3.5rem)] leading-[1.06] text-[var(--text)]"
              >
                {PROFILE.aboutHeading}
              </MaskHeading>

              <p className="max-w-[65ch] text-base sm:text-lg text-[var(--text)] leading-relaxed">
                {PROFILE.aboutLead}
              </p>

              <div className="space-y-4 max-w-[65ch] text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                {PROFILE.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="grid gap-6 sm:grid-cols-2 border-t border-[var(--border)] pt-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-2)]">
                    Focus Areas
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--text-muted)] leading-relaxed">
                    Full-stack web systems, REST & GraphQL APIs, cloud architecture, and applied
                    machine learning.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-2)]">
                    Current Direction
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--text-muted)] leading-relaxed">
                    Data structures & algorithms, system design fundamentals, and 2027 software engineering internships.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button to="/contact" size="md">
                  <Mail className="h-4 w-4" />
                  Contact me
                </Button>
                <Button
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  variant="secondary"
                  size="md"
                >
                  <Download className="h-4 w-4" />
                  Download resume
                </Button>
              </div>

              <KineticTicker
                className="pt-2"
                direction="left"
                duration={24}
                dotColor="var(--accent)"
                items={[
                  'CGPA 8.19 (till 4th Sem)',
                  'AWS CLF-C02 · 890/1000',
                  'ICPC Amritapuri Ambassador 2026',
                  'MERN & Next.js',
                  'GraphQL & Prisma',
                  '418+ LeetCode Solved',
                ]}
              />
            </div>

            <div className="lg:col-span-5 min-w-0">
              <figure className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <motion.div
                  aria-hidden="true"
                  animate={
                    animationsEnabled
                      ? { scale: [1, 1.08, 1], opacity: [0.3, 0.55, 0.3] }
                      : undefined
                  }
                  transition={
                    animationsEnabled
                      ? { duration: 8, repeat: Infinity, ease: 'easeInOut' }
                      : undefined
                  }
                  className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-[var(--accent)]/12 blur-2xl"
                />
                <motion.div
                  aria-hidden="true"
                  animate={animationsEnabled ? { rotate: 360 } : undefined}
                  transition={
                    animationsEnabled
                      ? { duration: 42, repeat: Infinity, ease: 'linear' }
                      : undefined
                  }
                  className="pointer-events-none absolute -inset-2 rounded-2xl border border-dashed border-[var(--accent)]/25 hidden sm:block"
                />
                <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)]">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    width={480}
                    height={540}
                    className="aspect-[4/4.4] w-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                    onError={(e) => {
                      e.currentTarget.src = PROFILE.avatarFallback;
                    }}
                  />
                  <motion.div
                    animate={animationsEnabled ? { y: [0, -5, 0] } : undefined}
                    transition={
                      animationsEnabled
                        ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
                        : undefined
                    }
                    className="pointer-events-none absolute top-3 left-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/85 px-2.5 py-1 font-mono text-[10px] text-[var(--amber)] backdrop-blur-md"
                  >
                    CGPA 8.19 · 4th Sem
                  </motion.div>
                  <motion.div
                    animate={animationsEnabled ? { y: [0, 5, 0] } : undefined}
                    transition={
                      animationsEnabled
                        ? { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }
                        : undefined
                    }
                    className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/85 px-2.5 py-1 font-mono text-[10px] text-[var(--accent)] backdrop-blur-md"
                  >
                    418+ DSA Solved
                  </motion.div>
                </div>
                <figcaption className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-sm font-semibold text-[var(--text)]">
                      {PROFILE.name}
                    </span>
                    <Badge tone="amber">2024–2028</Badge>
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    B.E. CSE · Sri Eshwar College of Engineering
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-[var(--text-subtle)]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-2)]" />
                    Coimbatore, India · Birgunj, Nepal
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <Section
        id="education"
        number="02"
        eyebrow={
          <span className="inline-flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5" />
            Education
          </span>
        }
        title="Academic Timeline"
        subtitle="University and school milestones."
      >
        <Timeline>
          {EDUCATION_DATA.map((edu, idx) => (
            <TimelineItem key={edu.id} active={edu.current}>
              <Reveal delay={idx * 0.06}>
                <Card className="p-5 sm:p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3.5 min-w-0">
                      {edu.logo && (
                        <img
                          src={edu.logo}
                          alt={`${edu.institution} logo`}
                          width={40}
                          height={40}
                          loading="lazy"
                          className="h-10 w-10 shrink-0 rounded-lg border border-[var(--border)] object-contain bg-[var(--surface-2)] p-1"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone={edu.current ? 'accent' : 'default'}>{edu.level}</Badge>
                          {edu.cgpa && <Badge tone="amber">CGPA: {edu.cgpa}</Badge>}
                          {edu.percentage && <Badge tone="amber">Score: {edu.percentage}</Badge>}
                        </div>
                        <h3 className="mt-2.5 font-sans text-base sm:text-lg font-semibold text-[var(--text)]">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
                          {edu.institution} · {edu.location}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 self-start rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--text)]">
                      {edu.period}
                    </span>
                  </div>

                  <p className="mt-3 max-w-[68ch] text-sm text-[var(--text-muted)] leading-relaxed">
                    {edu.description}
                  </p>

                  {edu.achievements?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
                      {edu.achievements.map((ach) => (
                        <Badge key={ach}>{ach}</Badge>
                      ))}
                    </div>
                  )}
                </Card>
              </Reveal>
            </TimelineItem>
          ))}
        </Timeline>
      </Section>

      {/* Certificates Gallery */}
      <Section
        id="certificates"
        immediate
        number="03"
        eyebrow={
          <span className="inline-flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5" />
            Credentials
          </span>
        }
        title="Certificates"
        subtitle="Filter by category or year, or search by title and issuing organization."
      >
        <KineticTicker
          className="mb-7"
          direction="right"
          duration={30}
          dotColor="var(--amber)"
          items={CERTIFICATES_DATA.slice(0, 8).map((c) => ({
            label: c.title,
            sub: c.issuer,
          }))}
        />

        <div className="relative">
          {/* Subtle Ambient Background Glow */}
          <motion.div
            aria-hidden="true"
            animate={
              animationsEnabled
                ? { scale: [1, 1.1, 1], opacity: [0.35, 0.6, 0.35] }
                : undefined
            }
            transition={
              animationsEnabled
                ? { duration: 9, repeat: Infinity, ease: 'easeInOut' }
                : undefined
            }
            className="pointer-events-none absolute -top-12 right-0 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-3xl"
          />

          {/* Unified 2-Row Filter & Search Toolbar (Zero Overlap) */}
          <div className="relative mb-8 space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="w-full">
              <AnimatedTabs
                items={CERTIFICATE_CATEGORIES.map((c) => ({ id: c, label: c }))}
                activeId={selectedCategory}
                onChange={(cat) => {
                  setSelectedCategory(cat);
                  setShowAllCerts(false);
                }}
                layoutId="cert-category-tab"
                ariaLabel="Filter certificates by category"
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {years.length > 2 && (
                  <div
                    role="group"
                    aria-label="Filter certificates by year"
                    className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-1"
                  >
                    {years.map((yr) => {
                      const active = selectedYear === yr;
                      return (
                        <button
                          key={yr}
                          type="button"
                          onClick={() => setSelectedYear(yr)}
                          className={`rounded-md px-2.5 py-1 font-mono text-xs transition cursor-pointer ${
                            active
                              ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-medium'
                              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                          }`}
                        >
                          {yr === 'All' ? 'All years' : yr}
                        </button>
                      );
                    })}
                  </div>
                )}
                <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                  {filteredCertificates.length} matching
                </span>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search certificates..."
                  aria-label="Search certificates"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 py-2 pr-4 pl-9 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] transition focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/40 focus:outline-none"
                />
              </div>
            </div>
          </div>

        {filteredCertificates.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              No certificates match &ldquo;{searchQuery || selectedCategory}&rdquo;.
            </p>
          </Card>
        ) : (
          <>
            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {(showAllCerts ||
                selectedCategory !== 'All' ||
                selectedYear !== 'All' ||
                searchQuery.trim() !== ''
                  ? filteredCertificates
                  : filteredCertificates.slice(0, 6)
                ).map((cert, idx) => (
                  <motion.div
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE }}
                    className="h-full"
                  >
                    <CertificateCard
                      certificate={cert}
                      onPreview={() => {
                        setZoomed(false);
                        setPreviewIndex(idx);
                      }}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {selectedCategory === 'All' &&
              selectedYear === 'All' &&
              searchQuery.trim() === '' &&
              filteredCertificates.length > 6 && (
                <div className="mt-8 flex justify-center">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setShowAllCerts((prev) => !prev)}
                  >
                    {showAllCerts
                      ? 'Show featured 6 certificates'
                      : `Show all ${filteredCertificates.length} certificates`}
                  </Button>
                </div>
              )}
          </>
        )}
        </div>
      </Section>

      {/* Achievements */}
      <Section
        id="achievements"
        number="04"
        eyebrow={
          <span className="inline-flex items-center gap-1.5">
            <Trophy className="h-3.5 w-3.5" />
            Recognition
          </span>
        }
        title="Achievements & Leadership"
      >
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {[...ACHIEVEMENTS_DATA]
            .sort((a, b) => Number(b.year) - Number(a.year))
            .map((ach) => (
            <motion.div
              key={ach.id}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.18, ease: MOTION_EASE }}
              className="grid gap-3 py-5 md:grid-cols-12 md:items-baseline"
            >
              <div className="md:col-span-2 flex items-center gap-2">
                <Badge tone="amber">{ach.badge}</Badge>
                <span className="font-mono text-xs text-[var(--text-subtle)]">{ach.year}</span>
              </div>
              <div className="md:col-span-4 min-w-0">
                <h3 className="font-sans text-base font-semibold text-[var(--text)]">
                  {ach.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">{ach.organizer}</p>
              </div>
              <p className="md:col-span-6 text-sm text-[var(--text-muted)] leading-relaxed">
                {ach.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Accessible Certificate Lightbox Modal */}
      <Modal
        isOpen={Boolean(previewCert)}
        onClose={() => {
          setPreviewIndex(null);
          setZoomed(false);
        }}
        title={previewCert?.title || 'Certificate Details'}
      >
        {previewCert && (
          <div className="space-y-4">
            <div className="overflow-auto rounded-lg border border-[var(--border)] bg-[var(--surface-2)]">
              {previewCert.image ? (
                <img
                  src={previewCert.image}
                  alt={previewCert.title}
                  width={800}
                  height={600}
                  className={`mx-auto object-contain transition-transform duration-200 ${
                    zoomed ? 'scale-150 cursor-zoom-out' : 'w-full max-h-[60vh] cursor-zoom-in'
                  }`}
                  onClick={() => setZoomed((z) => !z)}
                />
              ) : (
                <div
                  className={`flex flex-col items-center justify-center p-10 text-center transition-transform duration-200 ${
                    zoomed ? 'scale-110' : 'scale-100'
                  }`}
                >
                  <ShieldCheck className="h-10 w-10 text-[var(--accent)]" />
                  <p className="mt-3 font-sans text-base font-semibold text-[var(--text)]">
                    {previewCert.title}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{previewCert.issuer}</p>
                  {previewCert.score && (
                    <Badge tone="amber" className="mt-3">
                      {previewCert.score}
                    </Badge>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <div>
                <p className="font-semibold text-[var(--text)]">{previewCert.issuer}</p>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {previewCert.year || previewCert.date}
                  {previewCert.score ? ` · ${previewCert.score}` : ''}
                  {previewCert.credentialId ? ` · ID: ${previewCert.credentialId}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1.5 font-mono text-xs text-[var(--text)] cursor-pointer"
                >
                  {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                  {zoomed ? '100%' : '125%'}
                </button>
                {filteredCertificates.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setZoomed(false);
                        setPreviewIndex(
                          (previewIndex - 1 + filteredCertificates.length) %
                            filteredCertificates.length
                        );
                      }}
                      aria-label="Previous certificate"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setZoomed(false);
                        setPreviewIndex((previewIndex + 1) % filteredCertificates.length);
                      }}
                      aria-label="Next certificate"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                {previewCert.credentialUrl && (
                  <Button
                    href={previewCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="sm"
                  >
                    Verify
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AboutPage;
