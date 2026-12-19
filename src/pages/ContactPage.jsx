import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Clock,
  Code2,
  Copy,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/about';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { MOTION_EASE, listItem, listStagger } from '../lib/motion';
import Section from '../components/ui/Section';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import MagneticButton from '../components/ui/MagneticButton';

const INQUIRY_TOPICS = [
  '2027 SWE Internship',
  'Full-Stack Project',
  'Backend / API Work',
  'Technical Collaboration',
  'General Inquiry',
];

const COLLABORATION_AREAS = [
  {
    num: '01',
    icon: Code2,
    title: 'Full-Stack Web Applications',
    detail: 'React, Next.js, TypeScript, Node.js, Express.js, and GraphQL.',
  },
  {
    num: '02',
    icon: Briefcase,
    title: 'Software Engineering Internships',
    detail: 'Available for 2027 roles · Completed Campus Acharya & AlgoTutor internships.',
  },
  {
    num: '03',
    icon: GraduationCap,
    title: 'Education & Foundation',
    detail: 'B.E. CSE (2024–2028) at Sri Eshwar College of Engineering (Anna University).',
  },
];

const SNAPSHOT_LINKS = [
  {
    to: '/#work',
    index: '01',
    tag: '07 Projects',
    title: 'Featured Work',
    desc: 'MERN, Next.js, Spring Boot & applied ML systems',
    cta: 'View projects',
    externalArrow: false,
  },
  {
    to: '/experience',
    index: '02',
    tag: 'Internships',
    title: 'Internship Experience',
    desc: 'AlgoTutor & Campus Acharya full-stack engineering',
    cta: 'View timeline',
    externalArrow: false,
  },
  {
    to: '/problem-solving',
    index: '03',
    tag: 'LeetCode & GitHub',
    title: 'Problem Solving',
    desc: '418 LeetCode solved · @SahilMiya12 contributions',
    cta: 'View analytics',
    externalArrow: false,
  },
  {
    to: '/about#certificates',
    index: '04',
    tag: 'Credentials',
    title: 'Certificates & Bio',
    desc: 'AWS CLF-C02 (890/1000) & 14 verified credentials',
    cta: 'View credentials',
    externalArrow: true,
    icon: ShieldCheck,
  },
];

const ContactPage = () => {
  useDocumentMeta({
    title: 'Contact | Sahil',
    description:
      'Contact Sahil Miya Teli for 2027 software engineering internships or full-stack project inquiries.',
    path: '/contact',
  });

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    priority: 'Important',
    botcheck: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) nextErrors.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botcheck) return;
    if (!validate()) return;

    const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    const formspreeUrl = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    if (!web3Key && !formspreeUrl) {
      setStatus({
        type: 'error',
        message:
          'Contact endpoint not configured. Set VITE_WEB3FORMS_ACCESS_KEY or VITE_FORMSPREE_ENDPOINT in .env, or email directly.',
      });
      return;
    }

    setStatus({ type: 'loading', message: '' });

    try {
      const cleanName = form.name.trim();
      const cleanEmail = form.email.trim();
      const cleanSubject = form.subject.trim();
      const cleanMessage = form.message.trim();

      if (formspreeUrl) {
        const res = await fetch(formspreeUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            subject: cleanSubject,
            message: cleanMessage,
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
      } else {
        const formData = new FormData();
        formData.append('access_key', web3Key);
        formData.append('from_name', 'Sahil | Software Engineer');
        formData.append('subject', `✨ Portfolio Contact: ${cleanName} - ${cleanSubject}`);
        formData.append('name', cleanName);
        formData.append('email', cleanEmail);
        formData.append('Topic', cleanSubject);
        formData.append('message', cleanMessage);

        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
        });
        const json = await res.json();
        if (!res.ok || !json.success) {
          throw new Error(json.message || 'Submission failed');
        }
      }

      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        priority: 'Important',
        botcheck: '',
      });
      setStatus({
        type: 'success',
        message: "Message sent. I'll reply within 24 hours.",
      });
    } catch (err) {
      const detail =
        err instanceof Error && err.message && err.message !== 'Submission failed'
          ? ` (${err.message})`
          : '';
      setStatus({
        type: 'error',
        message: `Failed to send message${detail}. Please try again or email me directly.`,
      });
    }
  };

  return (
    <div>
      <Section
        ruled={false}
        immediate
        number="01"
        titleAs="h1"
        eyebrow={
          <span className="inline-flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5" />
            Contact
          </span>
        }
        title={
          <>
            Let&apos;s build something <span className="italic text-[var(--accent)]">together</span>.
          </>
        }
        subtitle="Reach out regarding 2027 software engineering internships, full-stack roles, or project collaborations."
      >
        <Reveal immediate>
          {/* Editorial Status & Quick Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: MOTION_EASE }}
            className="mb-10 grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-3 sm:divide-x sm:divide-[var(--border)] sm:p-5"
          >
            <div className="flex items-center gap-3 sm:pr-4">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--success)]" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                  Availability
                </p>
                <p className="truncate text-xs sm:text-sm font-medium text-[var(--text)]">
                  Open for 2027 Internships
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:px-4">
              <Clock className="h-4 w-4 shrink-0 text-[var(--amber)]" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                  Response SLA
                </p>
                <p className="truncate text-xs sm:text-sm font-medium text-[var(--text)]">
                  Within 24 hours (IST)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:pl-4">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                  Location
                </p>
                <p className="truncate text-xs sm:text-sm font-medium text-[var(--text)]">
                  Coimbatore, IN · Remote OK
                </p>
              </div>
            </div>
          </motion.div>

          {/* Main Asymmetric 12-Column Editorial Layout */}
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* Left Rail: Executive Dossier & Bento Channels */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.06, ease: MOTION_EASE }}
              className="lg:col-span-5 min-w-0 space-y-6"
            >
              {/* Portrait + Direct Email Hero Card */}
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[var(--accent)]/12 blur-3xl"
                />

                <div className="relative p-5 sm:p-6 space-y-5">
                  <div className="flex items-center gap-4">
                    <img
                      src={PROFILE.avatar}
                      alt={PROFILE.name}
                      width={64}
                      height={64}
                      className="h-16 w-16 shrink-0 rounded-xl border border-[var(--border-strong)] object-cover object-top"
                      onError={(e) => {
                        e.currentTarget.src = PROFILE.avatarFallback;
                      }}
                    />
                    <div className="min-w-0">
                      <h2 className="font-display text-2xl leading-tight text-[var(--text)]">
                        {PROFILE.name}
                      </h2>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">{PROFILE.role}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <Badge tone="accent">Remote / On-site</Badge>
                        <Badge tone="neutral">B.E. CSE 2024–2028</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Direct Email Pill */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-3.5">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="mt-0.5 block break-words text-sm font-medium text-[var(--accent)] hover:underline"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex self-start sm:self-center shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--text)] transition hover:border-[var(--accent)] cursor-pointer"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-[var(--success)]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  {/* Indexed Collaboration Scope */}
                  <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                    {COLLABORATION_AREAS.map(({ num, icon: Icon, title, detail }) => (
                      <div key={title} className="flex items-start gap-3 py-3.5 first:pt-4 last:pb-0">
                        <span className="font-mono text-[11px] text-[var(--text-subtle)] pt-1">
                          {num}
                        </span>
                        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)]">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[var(--text)]">{title}</p>
                          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                            {detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Resume Download Card */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  Curriculum Vitae · PDF
                </span>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2 font-mono text-xs text-[var(--accent)] transition hover:border-[var(--accent)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume
                </a>
              </div>
            </motion.div>

            {/* Right Column: Editorial Inquiry Composer */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.12, ease: MOTION_EASE }}
              className="lg:col-span-7 min-w-0"
            >
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/60 to-transparent"
                />

                <div className="mb-6 border-b border-[var(--border)] pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
                      01 · Inquiry Composer
                    </span>
                    <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-0.5">
                      {['Important', 'Standard'].map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, priority: level }))}
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider transition cursor-pointer ${
                            form.priority === level
                              ? 'bg-[var(--accent)] text-[var(--bg)] font-semibold'
                              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  <h2 className="mt-2 font-display text-3xl tracking-tight text-[var(--text)]">
                    Send a message
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
                    Pick a quick topic or write your own subject, delivered straight to my inbox.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {INQUIRY_TOPICS.map((topic) => {
                      const active = form.subject === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, subject: topic }))}
                          className={`relative rounded-lg border px-3 py-1.5 font-mono text-[11px] transition cursor-pointer ${
                            active
                              ? 'border-[var(--accent)] text-[var(--accent)]'
                              : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="contact-topic-pill"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                              className="absolute inset-0 rounded-[7px] bg-[var(--accent-soft)]"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{topic}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.botcheck}
                    onChange={(e) => setForm({ ...form, botcheck: e.target.value })}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] transition focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/40 focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[var(--danger)]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                      >
                        Your email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] transition focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/40 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[var(--danger)]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Internship inquiry / Project collaboration"
                      className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] transition focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/40 focus:outline-none"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-[var(--danger)]">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]"
                      >
                        Message
                      </label>
                      <span className="font-mono text-[10px] text-[var(--text-subtle)]">
                        {form.message.length} chars
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project, team, timeline, or engineering role..."
                      className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] transition focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/40 focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[var(--danger)]">{errors.message}</p>
                    )}
                  </div>

                  {/* Live Dispatch Preview Strip */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/60 px-3.5 py-2.5 text-xs">
                    <div className="flex min-w-0 items-center gap-2 text-[var(--text-muted)]">
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--amber)]" />
                      <span className="truncate font-mono text-[11px]">
                        Subject: ✨ Portfolio Contact: {form.name.trim() || 'Your Name'} -{' '}
                        {form.subject.trim() || 'Your Topic'}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-[var(--text-subtle)]">
                      {form.priority}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <MagneticButton>
                      <Button
                        type="submit"
                        disabled={status.type === 'loading'}
                        size="lg"
                        className="w-full sm:w-auto"
                      >
                        {status.type === 'loading' ? (
                          'Sending...'
                        ) : (
                          <>
                            Send message
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </MagneticButton>
                    <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                      Reply-To set automatically to your email
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    {status.type === 'success' && (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.22, ease: MOTION_EASE }}
                        role="status"
                        className="rounded-xl border border-[var(--success)]/40 bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--success)]"
                      >
                        {status.message}
                      </motion.div>
                    )}
                    {status.type === 'error' && (
                      <motion.div
                        key="error"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.22, ease: MOTION_EASE }}
                        role="alert"
                        className="rounded-xl border border-[var(--danger)]/40 bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--danger)]"
                      >
                        {status.message}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </Section>

      {/* Portfolio Highlights Strip */}
      <Section
        number="02"
        eyebrow="Portfolio Snapshot"
        title="Explore More"
        subtitle="Quick links to my shipped projects, internship record, certifications, and coding activity."
      >
        <Reveal>
          <motion.div
            variants={listStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {SNAPSHOT_LINKS.map((item) => {
              const TagIcon = item.icon;
              return (
                <motion.div
                  key={item.to}
                  variants={listItem}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2, ease: MOTION_EASE }}
                >
                  <Link
                    to={item.to}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-100"
                    />
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-mono text-xs text-[var(--amber)] inline-flex items-center gap-1">
                          {TagIcon && <TagIcon className="h-3.5 w-3.5" />}
                          {item.tag}
                        </p>
                        <span className="font-mono text-[10px] text-[var(--text-subtle)]">
                          {item.index}
                        </span>
                      </div>
                      <p className="mt-3 font-sans text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-muted)] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)]">
                      {item.cta}{' '}
                      {item.externalArrow ? (
                        <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      ) : (
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      )}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </Reveal>
      </Section>
    </div>
  );
};

export default ContactPage;
