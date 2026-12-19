import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Copy, ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/about';
import { PROJECTS_DATA } from '../data/projects';
import { EXPERIENCE_DATA } from '../data/experience';
import { SKILL_GROUPS } from '../data/skills';
import { CERTIFICATES_DATA } from '../data/certificates';
import { PROBLEM_SOLVING_FALLBACK } from '../data/problemSolving';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useLeetCodeStats } from '../hooks/useLeetCodeStats';
import { MOTION_EASE, fadeUp, staggerContainer } from '../lib/motion';
import { useAnimationSettings } from '../hooks/useAnimationSettings';
import Section from '../components/ui/Section';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import Reveal from '../components/ui/Reveal';
import MaskHeading from '../components/ui/MaskHeading';
import MagneticButton from '../components/ui/MagneticButton';
import CountUpOnce from '../components/ui/CountUpOnce';
import ProjectFrame from '../components/shared/ProjectFrame';
import GitHubHeatmap from '../components/shared/GitHubHeatmap';
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons';

const ROTATING_ROLES = ['Software Engineer', 'Full-Stack Developer', 'DSA & Problem Solver'];
const HERO_TICKER = [
  'Full-Stack Systems',
  'React & Next.js',
  'Node.js & GraphQL',
  'Spring Boot',
  'Applied ML',
  '418+ LeetCode Solved',
  'AWS Cloud Practitioner',
];
const CREDENTIAL_TICKER = [
  'AWS CLF-C02 · 890/1000',
  'NPTEL Java Programming',
  'Verified Cloud Foundations',
  'Full-Stack Engineering',
  'Algorithms & Data Structures',
  'REST & GraphQL APIs',
];

const HomePage = () => {
  useDocumentMeta({
    title: 'Sahil | Software Engineering',
    description: PROFILE.heroSubline,
    path: '/',
  });

  const { animationsEnabled, isReduced } = useAnimationSettings();
  const lc = useLeetCodeStats(PROFILE.social.leetcodeUsername);
  const featuredProjects = PROJECTS_DATA.filter((p) => p.featured);
  const moreProjects = PROJECTS_DATA.filter((p) => !p.featured);
  const marqueeRow1 = SKILL_GROUPS.slice(0, 3).flatMap((g) =>
    g.skills.map((s) => ({ name: s.name, group: g.title }))
  );
  const marqueeRow2 = SKILL_GROUPS.slice(3).flatMap((g) =>
    g.skills.map((s) => ({ name: s.name, group: g.title }))
  );
  const featuredCertificates = CERTIFICATES_DATA.filter((c) => c.featured);

  const [roleIdx, setRoleIdx] = useState(0);
  const [hoveredProject, setHoveredProject] = useState(featuredProjects[0] || PROJECTS_DATA[0]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!animationsEnabled) return undefined;
    const id = setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROTATING_ROLES.length);
    }, 2800);
    return () => clearInterval(id);
  }, [animationsEnabled]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div>
      {/* 01 — HERO */}
      <section className="pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={animationsEnabled ? 'hidden' : false}
            animate="visible"
            variants={staggerContainer(isReduced)}
            className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-7 min-w-0 space-y-6">
              <motion.div
                variants={fadeUp(isReduced)}
                className="flex flex-wrap items-center gap-2.5"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--success)]/40 bg-[var(--surface)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--success)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--success)]" />
                  </span>
                  Open to Work · 2027 Internships
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--amber)]">
                  Algo Tutor Intern · Completed
                </span>
              </motion.div>

              <motion.div
                variants={fadeUp(isReduced)}
                className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
              >
                <div className="h-5 overflow-hidden font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_ROLES[roleIdx]}
                      initial={animationsEnabled ? { opacity: 0, y: 8 } : false}
                      animate={{ opacity: 1, y: 0 }}
                      exit={animationsEnabled ? { opacity: 0, y: -8 } : undefined}
                      transition={{ duration: 0.22, ease: MOTION_EASE }}
                      className="inline-block"
                    >
                      {ROTATING_ROLES[roleIdx]}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span aria-hidden="true" className="hidden sm:inline text-[var(--text-subtle)]">
                  ·
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {PROFILE.availabilityBadge}
                </span>
              </motion.div>

              <MaskHeading
                as="h1"
                immediate
                delay={0.05}
                className="font-display text-[clamp(2.4rem,5.4vw,4.25rem)] leading-[1.03] text-[var(--text)]"
              >
                {PROFILE.heroHeadline}
              </MaskHeading>

              <motion.p
                variants={fadeUp(isReduced, 0.1)}
                className="max-w-[60ch] text-base sm:text-lg text-[var(--text-muted)] leading-relaxed"
              >
                {PROFILE.heroSubline}
              </motion.p>

              <motion.div
                variants={fadeUp(isReduced, 0.15)}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <MagneticButton>
                  <Button href={PROFILE.resumeUrl} download={PROFILE.resumeFileName} size="lg">
                    Download Resume
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </MagneticButton>
                <MagneticButton>
                  <Button to="/contact" variant="secondary" size="lg">
                    Get in touch
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </MagneticButton>
              </motion.div>

              <motion.div
                variants={fadeUp(isReduced, 0.2)}
                className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-[var(--text-muted)]"
              >
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <GithubIcon className="h-4 w-4" />
                  @{PROFILE.social.githubUsername}
                </a>
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  {PROFILE.email}
                </a>
              </motion.div>

              {/* Kinetic Hero Focus Ticker */}
              <div className="pt-2 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
                <div className="flex w-max">
                  <motion.div
                    className="flex shrink-0 items-center gap-2.5 pr-2.5"
                    animate={animationsEnabled ? { x: ['0%', '-50%'] } : undefined}
                    transition={
                      animationsEnabled
                        ? { duration: 24, repeat: Infinity, ease: 'linear' }
                        : undefined
                    }
                  >
                    {[...HERO_TICKER, ...HERO_TICKER].map((label, idx) => (
                      <span
                        key={`hero-tick-${idx}`}
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--amber)]" />
                        {label}
                      </span>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>

            <Reveal variant="clipReveal" immediate delay={0.12} className="lg:col-span-5 min-w-0">
              <figure className="relative mx-auto max-w-[360px] lg:ml-auto">
                {/* Ambient pulsing radial glow behind portrait */}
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
                  className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-[var(--accent)]/14 blur-2xl"
                />
                {/* Subtle rotating orbital ring */}
                <motion.div
                  aria-hidden="true"
                  animate={animationsEnabled ? { rotate: 360 } : undefined}
                  transition={
                    animationsEnabled
                      ? { duration: 40, repeat: Infinity, ease: 'linear' }
                      : undefined
                  }
                  className="pointer-events-none absolute -inset-3 rounded-2xl border border-dashed border-[var(--accent)]/25 hidden sm:block"
                />

                <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    width={360}
                    height={405}
                    fetchPriority="high"
                    className="aspect-[4/4.5] w-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                    onError={(e) => {
                      e.currentTarget.src = PROFILE.avatarFallback;
                    }}
                  />

                  {/* Floating micro-badges inside frame */}
                  <motion.div
                    animate={animationsEnabled ? { y: [0, -5, 0] } : undefined}
                    transition={
                      animationsEnabled
                        ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
                        : undefined
                    }
                    className="pointer-events-none absolute top-3 left-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/85 px-2.5 py-1 font-mono text-[10px] text-[var(--accent)] backdrop-blur-md"
                  >
                    418+ DSA
                  </motion.div>

                  <motion.div
                    animate={animationsEnabled ? { y: [0, 5, 0] } : undefined}
                    transition={
                      animationsEnabled
                        ? { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }
                        : undefined
                    }
                    className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/85 px-2.5 py-1 font-mono text-[10px] text-[var(--amber)] backdrop-blur-md"
                  >
                    AWS Certified
                  </motion.div>
                </div>
                <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] text-[var(--text-subtle)]">
                  <span>{PROFILE.name}</span>
                  <span>SECE · 2024–2028</span>
                </figcaption>
              </figure>
            </Reveal>
          </motion.div>
        </div>
      </section>

      {/* 02 — ABOUT PREVIEW */}
      <Section
        number="02"
        eyebrow="About"
        title="Background & Education"
        action={
          <Link
            to="/about"
            className="group inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
          >
            Read full biography{' '}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        }
      >
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 min-w-0 space-y-4">
              <p className="max-w-[65ch] text-base text-[var(--text)] leading-relaxed">
                {PROFILE.aboutLead}
              </p>
              <p className="max-w-[65ch] text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                {PROFILE.aboutParagraphs[0]}
              </p>
            </div>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="lg:col-span-5 min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4 transition-colors hover:border-[var(--accent)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--amber)]">
                    Education
                  </p>
                  <Badge tone="accent">2024–2028</Badge>
                </div>
                <p className="mt-2 font-display text-xl text-[var(--text)]">
                  B.E. Computer Science and Engineering
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  Sri Eshwar College of Engineering (Anna University)
                </p>
                <p className="mt-1.5 font-mono text-xs text-[var(--accent)]">
                  CGPA: 8.19 / 10 (till 4th Sem)
                </p>
              </div>
              <div className="border-t border-[var(--border)] pt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--amber)]">
                  Location
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Coimbatore, Tamil Nadu, India · Remote / On-site
                </p>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </Section>

      {/* 03 — EXPERIENCE PREVIEW */}
      <Section
        number="03"
        eyebrow="Experience"
        title="Internships & Leadership"
        action={
          <Link
            to="/experience"
            className="group inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
          >
            View full timeline{' '}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        }
      >
        <Reveal>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--success)]" />
              </span>
              <p className="text-xs sm:text-sm text-[var(--text)]">
                <span className="font-semibold">Open for 2027 Internships</span>
                <span className="text-[var(--text-muted)]">
                  {' '}
                  · Completed Campus Acharya &amp; AlgoTutor Internships
                </span>
              </p>
            </div>
            <Link
              to="/contact"
              className="font-mono text-xs text-[var(--accent)] hover:underline shrink-0"
            >
              Hire / Collaborate →
            </Link>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="divide-y divide-[var(--border)] border-y border-[var(--border)]"
          >
            {EXPERIENCE_DATA.map((exp) => (
              <motion.div
                key={exp.id}
                variants={fadeUp}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.18, ease: MOTION_EASE }}
                className="group relative grid gap-4 py-6 md:grid-cols-12 md:items-start"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 bottom-4 left-0 w-0.5 origin-center scale-y-0 rounded-full bg-[var(--accent)] transition-transform duration-200 group-hover:scale-y-100"
                />
                <div className="md:col-span-3 pl-3 font-mono text-xs text-[var(--amber)]">
                  {exp.duration ? `${exp.duration} · ` : ''}
                  {exp.endDate}
                </div>
                <div className="md:col-span-5 min-w-0">
                  <h3 className="font-sans text-base font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                    {exp.company}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--text-muted)]">{exp.role}</p>
                </div>
                <div className="md:col-span-4 min-w-0 space-y-2">
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{exp.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.stack.slice(0, 4).map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>
      </Section>

      {/* 04 — SKILLS PREVIEW */}
      <Section
        number="04"
        eyebrow="Skills"
        title="Technical Stack"
        action={
          <Link
            to="/skills"
            className="group inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
          >
            Explore all categories{' '}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        }
      >
        <Reveal>
          {/* Dual-Track Moving Technical Stack Marquee */}
          <div className="mb-8 space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
            {/* Row 1: Right -> Left */}
            <div className="flex w-max">
              <motion.div
                className="flex shrink-0 items-center gap-3 pr-3"
                animate={animationsEnabled ? { x: ['0%', '-50%'] } : undefined}
                transition={
                  animationsEnabled
                    ? { duration: 28, repeat: Infinity, ease: 'linear' }
                    : undefined
                }
              >
                {[...marqueeRow1, ...marqueeRow1].map((item, idx) => (
                  <span
                    key={`r1-${item.name}-${idx}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 font-mono text-xs text-[var(--text)] shadow-xs transition-colors hover:border-[var(--accent)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    <span>{item.name}</span>
                    <span className="text-[10px] text-[var(--text-subtle)]">{item.group}</span>
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Row 2: Left -> Right */}
            <div className="flex w-max">
              <motion.div
                className="flex shrink-0 items-center gap-3 pr-3"
                animate={animationsEnabled ? { x: ['-50%', '0%'] } : undefined}
                transition={
                  animationsEnabled
                    ? { duration: 32, repeat: Infinity, ease: 'linear' }
                    : undefined
                }
              >
                {[...marqueeRow2, ...marqueeRow2].map((item, idx) => (
                  <span
                    key={`r2-${item.name}-${idx}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface-2)]/80 px-4 py-2 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--amber)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--amber)]" />
                    <span>{item.name}</span>
                    <span className="text-[10px] text-[var(--text-subtle)]">{item.group}</span>
                  </span>
                ))}
              </motion.div>
            </div>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {SKILL_GROUPS.map((group) => (
              <motion.div
                key={group.id}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: MOTION_EASE }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 min-w-0 transition-colors hover:border-[var(--accent)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[var(--accent)] to-[var(--amber)] transition-transform duration-300 group-hover:scale-x-100"
                />
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[var(--amber)]">
                      {group.number}
                    </span>
                    <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-subtle)]">
                      {group.skills.length} tools
                    </span>
                  </div>
                  <h3 className="mt-2 font-sans text-base font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                    {group.title}
                  </h3>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface-2)]/80 px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors group-hover:border-[var(--border-strong)] group-hover:text-[var(--text)]"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>
      </Section>

      {/* 05 — PROBLEM SOLVING PREVIEW */}
      <Section
        number="05"
        eyebrow="Problem Solving"
        title="LeetCode & GitHub Activity"
        action={
          <Link
            to="/problem-solving"
            className="group inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
          >
            Open problem solving log{' '}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        }
      >
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-4 min-w-0 flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-2)]">
                  LeetCode · @{PROFILE.social.leetcodeUsername}
                </span>
                <a
                  href={PROFILE.social.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open LeetCode profile"
                  className="text-[var(--text-muted)] hover:text-[var(--accent)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {lc.data ? (
                <>
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-display text-4xl text-[var(--text)]">
                      <CountUpOnce target={lc.data.totalSolved} />{' '}
                      <span className="font-sans text-sm text-[var(--text-muted)]">solved</span>
                    </p>
                    {lc.data.ranking && (
                      <span className="font-mono text-xs text-[var(--text-subtle)]">
                        #{lc.data.ranking.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.55, ease: MOTION_EASE }}
                      className="origin-left"
                      style={{
                        width: `${Math.round((lc.data.easy / Math.max(lc.data.totalSolved, 1)) * 100)}%`,
                        backgroundColor: 'var(--text-muted)',
                      }}
                    />
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.65, delay: 0.1, ease: MOTION_EASE }}
                      className="origin-left"
                      style={{
                        width: `${Math.round((lc.data.medium / Math.max(lc.data.totalSolved, 1)) * 100)}%`,
                        backgroundColor: 'var(--accent-2)',
                      }}
                    />
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.75, delay: 0.2, ease: MOTION_EASE }}
                      className="origin-left"
                      style={{
                        width: `${Math.round((lc.data.hard / Math.max(lc.data.totalSolved, 1)) * 100)}%`,
                        backgroundColor: 'var(--accent)',
                      }}
                    />
                  </div>

                  <div className="flex justify-between font-mono text-xs text-[var(--text-muted)]">
                    <span>Easy: {lc.data.easy}</span>
                    <span className="text-[var(--accent-2)]">Med: {lc.data.medium}</span>
                    <span className="text-[var(--accent)]">Hard: {lc.data.hard}</span>
                  </div>
                </>
              ) : (
                <>
                  <p className="font-display text-4xl text-[var(--text)]">
                    {PROBLEM_SOLVING_FALLBACK.summary.totalSolvedLabel}{' '}
                    <span className="font-sans text-sm text-[var(--text-muted)]">DSA problems</span>
                  </p>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    Practicing data structures, algorithms, and daily software development.
                  </p>
                </>
              )}

              <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
                {PROBLEM_SOLVING_FALLBACK.platforms.map((p) => (
                  <a
                    key={p.id}
                    href={p.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-1 font-mono text-[11px] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    {p.name}
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 min-w-0">
              <GitHubHeatmap username={PROFILE.social.githubUsername} compact />
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 06 — FEATURED CERTIFICATES STRIP */}
      <Section
        number="06"
        eyebrow="Credentials"
        title="Featured Certificates"
        action={
          <Link
            to="/about#certificates"
            className="group inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
          >
            Inspect all certificates{' '}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        }
      >
        <Reveal>
          {/* Moving Verified Credentials Ribbon */}
          <div className="mb-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
            <div className="flex w-max">
              <motion.div
                className="flex shrink-0 items-center gap-3 pr-3"
                animate={animationsEnabled ? { x: ['-50%', '0%'] } : undefined}
                transition={
                  animationsEnabled
                    ? { duration: 26, repeat: Infinity, ease: 'linear' }
                    : undefined
                }
              >
                {[...CREDENTIAL_TICKER, ...CREDENTIAL_TICKER].map((item, idx) => (
                  <span
                    key={`cred-${idx}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {item}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid gap-6 md:grid-cols-2"
          >
            {featuredCertificates.map((cert, idx) => (
              <motion.div
                key={cert.id}
                variants={fadeUp}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.22, ease: MOTION_EASE }}
                className="min-w-0"
              >
                <Link
                  to="/about#certificates"
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-7 min-w-0 transition-colors duration-200 hover:border-[var(--accent)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-[var(--accent)]/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[var(--accent)] via-[var(--amber)] to-transparent transition-transform duration-300 group-hover:scale-x-100"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--accent)] transition-transform duration-200 group-hover:scale-105">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-subtle)]">
                          Credential 0{idx + 1}
                        </span>
                        <p className="font-mono text-xs text-[var(--success)]">
                          Verified Record
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <Badge tone="accent">{cert.category}</Badge>
                      {cert.score && <Badge tone="amber">{cert.score}</Badge>}
                    </div>
                  </div>

                  <div className="relative mt-6">
                    <h3 className="font-display text-2xl sm:text-[1.7rem] leading-tight text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                      {cert.title}
                    </h3>
                    {cert.summary && (
                      <p className="mt-2 line-clamp-2 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                        {cert.summary}
                      </p>
                    )}
                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5 font-mono text-xs text-[var(--text-muted)]">
                      <span>
                        {cert.issuer} · {cert.year || cert.date}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                        Inspect credential{' '}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>
      </Section>

      {/* 07 — SELECTED PROJECTS */}
      <Section
        id="work"
        number="07"
        eyebrow="Selected Work"
        title="Featured Projects"
        subtitle="Full-stack platforms, multi-role systems, and applied machine learning tools."
      >
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 min-w-0 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {featuredProjects.map((project) => {
              const isActive = hoveredProject?.id === project.id;
              return (
                <article
                  key={project.id}
                  onMouseEnter={() => setHoveredProject(project)}
                  onFocus={() => setHoveredProject(project)}
                  className="relative py-6"
                >
                  {isActive && (
                    <motion.span
                      layoutId="featured-project-active"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="pointer-events-none absolute inset-y-2 -inset-x-3 rounded-xl bg-[var(--surface)]/80 border border-[var(--border)]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="relative z-10">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono text-xs text-[var(--accent-2)] shrink-0">
                        {project.number}
                      </span>
                      <h3 className="font-display text-2xl sm:text-[1.65rem] leading-tight text-[var(--text)]">
                        {project.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-subtle)] shrink-0">
                      {project.year}
                    </span>
                  </div>

                  {/* Mobile 16:10 Browser Frame */}
                  <div className="mt-4 lg:hidden">
                    <ProjectFrame project={project} />
                  </div>

                  <p className="mt-3 max-w-[65ch] text-sm text-[var(--text-muted)] leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--accent)]"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        Source code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline"
                      >
                        Live deployment
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-[var(--text)] hover:text-[var(--accent)] cursor-pointer"
                    >
                      Read case study →
                    </button>
                  </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Desktop Sticky Browser Frame Preview */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24 min-w-0 space-y-3">
            <div className="relative">
              <motion.div
                aria-hidden="true"
                animate={
                  animationsEnabled
                    ? { scale: [1, 1.08, 1], opacity: [0.3, 0.55, 0.3] }
                    : undefined
                }
                transition={
                  animationsEnabled
                    ? { duration: 7, repeat: Infinity, ease: 'easeInOut' }
                    : undefined
                }
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-[var(--accent)]/12 blur-2xl"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={hoveredProject?.id}
                  initial={{ opacity: 0, y: 8, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.985 }}
                  transition={{ duration: 0.22, ease: MOTION_EASE }}
                  className="relative"
                >
                  <ProjectFrame project={hoveredProject} priority />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-baseline justify-between gap-3 px-1">
              <p className="font-mono text-xs text-[var(--text-muted)]">
                {hoveredProject?.number} · {hoveredProject?.title}
              </p>
              <button
                type="button"
                onClick={() => setSelectedProject(hoveredProject)}
                className="shrink-0 font-mono text-xs text-[var(--accent)] hover:underline cursor-pointer"
              >
                Inspect
              </button>
            </div>

            {hoveredProject && (
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--amber)]">
                    Active Preview · {hoveredProject.year}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                    {hoveredProject.tech.length} technologies
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {hoveredProject.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {hoveredProject.tech.slice(0, 5).map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-3 text-xs font-medium">
                  {hoveredProject.github && (
                    <a
                      href={hoveredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--accent)]"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      Source
                    </a>
                  )}
                  {hoveredProject.demo && (
                    <a
                      href={hoveredProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline"
                    >
                      Live demo
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(hoveredProject)}
                    className="ml-auto font-mono text-xs text-[var(--text)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    Case study →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Additional Projects */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {moreProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="group space-y-3 min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
            >
              <ProjectFrame project={project} />
              <div className="px-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-sans text-base font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                    {project.title}
                  </h4>
                  <span className="font-mono text-xs text-[var(--text-subtle)]">
                    {project.year}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)] leading-relaxed">
                  {project.summary}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-medium">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--text-muted)] hover:text-[var(--accent)]"
                    >
                      GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent)] hover:underline"
                    >
                      Live demo
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-[var(--text)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    Case study →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* 08 — CONTACT CTA */}
      <Section
        number="08"
        eyebrow="Contact"
        title="Let's build something reliable."
        subtitle="Available for 2027 software engineering internships, backend/full-stack roles, and technical collaborations."
      >
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-9">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[var(--accent)] via-[var(--amber)] to-transparent"
            />
            <motion.div
              aria-hidden="true"
              animate={
                animationsEnabled
                  ? { scale: [1, 1.1, 1], opacity: [0.3, 0.55, 0.3] }
                  : undefined
              }
              transition={
                animationsEnabled
                  ? { duration: 8, repeat: Infinity, ease: 'easeInOut' }
                  : undefined
              }
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--accent)]/14 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-52 w-52 rounded-full bg-[var(--amber)]/10 blur-3xl"
            />

            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--success)]/35 bg-[var(--bg)]/70 px-3 py-1">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--success)]" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--success)]">
                    Open for 2027 Internships · &lt; 24h reply
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl leading-snug text-[var(--text)]">
                  Have an engineering role, product idea, or collaboration in mind?
                </h3>

                <p className="max-w-xl text-sm text-[var(--text-muted)] leading-relaxed">
                  Based in Coimbatore, India (IST). Reach out with internship details, full-stack projects, or backend architecture opportunities.
                </p>

                <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-[var(--text-muted)]">
                  <span className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1">
                    Remote / On-site
                  </span>
                  <span className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1">
                    MERN · Next.js · GraphQL
                  </span>
                  <span className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1">
                    IST (UTC +5:30)
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)]/55 p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--amber)]">
                  Direct Channels
                </p>
                <MagneticButton>
                  <Button to="/contact" size="lg" className="w-full justify-between">
                    Open contact form
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </MagneticButton>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={handleCopyEmail}
                  className="w-full justify-between"
                >
                  {copiedEmail ? (
                    <>
                      <span>Copied {PROFILE.email}</span>
                      <Check className="h-4 w-4 text-[var(--success)]" />
                    </>
                  ) : (
                    <>
                      <span className="truncate">Copy {PROFILE.email}</span>
                      <Copy className="h-4 w-4 shrink-0" />
                    </>
                  )}
                </Button>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="mt-1 inline-flex items-center justify-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
                >
                  Download Resume PDF
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Project Case Study Modal */}
      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || 'Project Case Study'}
      >
        {selectedProject && (
          <div className="space-y-4">
            <ProjectFrame project={selectedProject} />
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {selectedProject.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {selectedProject.tech.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              {selectedProject.github && (
                <Button
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub Repository
                </Button>
              )}
              {selectedProject.demo && (
                <Button
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="sm"
                >
                  Live Deployment
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default HomePage;
