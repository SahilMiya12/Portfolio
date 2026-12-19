import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Briefcase, Code2, Sparkles, Users } from 'lucide-react';
import { PROFILE } from '../data/about';
import { EXPERIENCE_DATA, EXPERIENCE_FILTERS } from '../data/experience';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { MOTION_DURATION, MOTION_EASE } from '../lib/motion';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import AnimatedTabs from '../components/ui/AnimatedTabs';
import Reveal from '../components/ui/Reveal';
import KineticTicker from '../components/ui/KineticTicker';
import { Timeline, TimelineItem } from '../components/shared/Timeline';
import ExperienceCard from '../components/shared/ExperienceCard';

const ExperiencePage = () => {
  useDocumentMeta({
    title: 'Experience | Sahil',
    description:
      'Internships, open source contributions, and leadership roles by Sahil Miya Teli.',
    path: '/experience',
  });

  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return EXPERIENCE_DATA;
    return EXPERIENCE_DATA.filter((item) => item.type === filter);
  }, [filter]);

  const internships = filtered.filter((item) => item.type === 'Internships');
  const otherExperience = filtered.filter((item) => item.type !== 'Internships');

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFILE.name,
    url: typeof window !== 'undefined' ? window.location.origin : 'https://sahilmiya.vercel.app',
    email: PROFILE.email,
    jobTitle: 'Software Engineer & Full-Stack Developer',
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Sri Eshwar College of Engineering (Anna University)',
    },
    sameAs: [PROFILE.social.github, PROFILE.social.linkedin, PROFILE.social.twitter],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <Section
        ruled={false}
        number="01"
        titleAs="h1"
        eyebrow={
          <span className="inline-flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5" />
            Experience
          </span>
        }
        title="Internships & Leadership"
        subtitle="Hands-on engineering roles, shipped projects, and campus leadership."
      >
        {/* Editorial Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: MOTION_EASE }}
          className="mb-8 grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-3 sm:divide-x sm:divide-[var(--border)] sm:p-5"
        >
          <div className="flex items-center gap-3 sm:pr-4">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)]">
              <Code2 className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                Internship
              </p>
              <p className="truncate text-xs sm:text-sm font-medium text-[var(--text)]">
                AlgoTutor &amp; Campus Acharya
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:px-4">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-[var(--amber)]">
              <Users className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                Leadership
              </p>
              <p className="truncate text-xs sm:text-sm font-medium text-[var(--text)]">
                Campus Technical Initiatives
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:pl-4">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-[var(--success)]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                Availability
              </p>
              <p className="truncate text-xs sm:text-sm font-medium text-[var(--text)]">
                2027 SWE Internships
              </p>
            </div>
          </div>
        </motion.div>

        {/* Moving Shipped Stack & Impact Ticker */}
        <KineticTicker
          className="mb-8"
          direction="left"
          duration={26}
          dotColor="var(--accent)"
          items={[
            'GraphQL APIs',
            'Razorpay Integration',
            'Next.js & TypeScript',
            'Role-Based Access Control',
            'MongoDB & Mongoose',
            'Completed Internships',
            'Full-Stack Architecture',
          ]}
        />

        {/* Animated Filter Tabs */}
        <div className="mb-10">
          <AnimatedTabs
            items={EXPERIENCE_FILTERS.map((c) => ({ id: c, label: c }))}
            activeId={filter}
            onChange={setFilter}
            layoutId="experience-filter-tab"
            ariaLabel="Filter experience by category"
          />
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <Reveal variant="scaleIn" immediate>
            <Card className="p-8 sm:p-10 max-w-2xl">
              <h3 className="font-display text-2xl text-[var(--text)]">Open to internships</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                No {filter === 'All' ? 'experience' : filter.toLowerCase()} entries listed yet. I am
                actively seeking 2027 software engineering and full-stack internships.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/contact" size="sm">
                  Get in touch
                </Button>
                <Button
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  variant="secondary"
                  size="sm"
                >
                  Download resume
                </Button>
              </div>
            </Card>
          </Reveal>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE }}
              className="space-y-12"
            >
              {(filter === 'All' || filter === 'Internships') && (
                <div>
                  <h3 className="mb-6 font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">
                    Internships
                  </h3>
                  {internships.length === 0 ? (
                    <Card className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-[var(--text)]">Open to internships</p>
                        <p className="mt-1 text-sm text-[var(--text-muted)]">
                          Seeking 2027 software engineering roles.
                        </p>
                      </div>
                      <Button to="/contact" size="sm">
                        Contact me
                      </Button>
                    </Card>
                  ) : (
                    <Timeline>
                      {internships.map((item, idx) => (
                        <TimelineItem key={item.id} active={item.endDate === 'Completed'}>
                          <Reveal delay={idx * 0.06}>
                            <ExperienceCard item={item} />
                          </Reveal>
                        </TimelineItem>
                      ))}
                    </Timeline>
                  )}
                </div>
              )}

              {otherExperience.length > 0 && (
                <div>
                  <h3 className="mb-6 font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">
                    Leadership & Other Experience
                  </h3>
                  <div className="space-y-4">
                    {otherExperience.map((item, idx) => (
                      <Reveal key={item.id} delay={idx * 0.06}>
                        <ExperienceCard item={item} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Bottom Collaboration CTA */}
        {filtered.length > 0 && (
          <Reveal>
            <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--amber)]">
                  Next Opportunity
                </p>
                <h3 className="mt-1 font-display text-2xl text-[var(--text)]">
                  Open for 2027 Software Engineering Internships
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
                  Full-stack React, Next.js, Node.js, Spring Boot, and API systems.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Button to="/contact" size="sm">
                  Get in touch
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
                <Button
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  variant="secondary"
                  size="sm"
                >
                  Download resume
                </Button>
              </div>
            </div>
          </Reveal>
        )}
      </Section>
    </div>
  );
};

export default ExperiencePage;
