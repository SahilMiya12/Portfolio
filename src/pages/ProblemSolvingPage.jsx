import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Code2,
  ExternalLink,
  GitBranch,
  RefreshCw,
  Star,
} from 'lucide-react';
import { PROFILE } from '../data/about';
import { PROBLEM_SOLVING_FALLBACK } from '../data/problemSolving';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useGitHubActivity } from '../hooks/useGitHubActivity';
import { useLeetCodeStats } from '../hooks/useLeetCodeStats';
import { useAnimationSettings } from '../hooks/useAnimationSettings';
import { MOTION_EASE, VIEWPORT_CONFIG } from '../lib/motion';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import CountUpOnce from '../components/ui/CountUpOnce';
import AnimatedTabs from '../components/ui/AnimatedTabs';
import Reveal from '../components/ui/Reveal';
import KineticTicker from '../components/ui/KineticTicker';
import { Skeleton } from '../components/ui/Skeleton';
import GitHubHeatmap from '../components/shared/GitHubHeatmap';
import StatCard from '../components/shared/StatCard';

const SECTION_TABS = [
  { id: 'leetcode', label: 'LeetCode' },
  { id: 'github', label: 'GitHub' },
  { id: 'topics', label: 'Topics' },
  { id: 'other-platforms', label: 'Other Platforms' },
];

const DIFFICULTY_TONE = {
  Easy: 'default',
  Medium: 'amber',
  Hard: 'accent',
};

const LEVEL_COLORS = [
  'var(--heatmap-0)',
  'var(--heatmap-1)',
  'var(--heatmap-2)',
  'var(--heatmap-3)',
  'var(--heatmap-4)',
];

const ProblemSolvingPage = () => {
  useDocumentMeta({
    title: 'Problem Solving | Sahil',
    description:
      'LeetCode (Sahil_miya12) and GitHub (SahilMiya12) progress, DSA topic breakdown, and coding platform profiles.',
    path: '/problem-solving',
  });

  const { animationsEnabled, isReduced } = useAnimationSettings();
  const currentYear = new Date().getFullYear();
  const github = useGitHubActivity(PROFILE.social.githubUsername, currentYear);
  const lcUser = PROFILE.social.leetcodeUsername;
  const lcState = useLeetCodeStats(lcUser);
  const retryLeetCode = lcState.retry;

  const [activeTab, setActiveTab] = useState('leetcode');
  const [hoveredLcDay, setHoveredLcDay] = useState(null);
  const [hoveredBar, setHoveredBar] = useState(null);
  const [hoveredTopic, setHoveredTopic] = useState(null);

  // Scroll-spy for sticky in-page tab bar
  useEffect(() => {
    const ids = SECTION_TABS.map((t) => t.id);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (els.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveTab(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleTabChange = (id) => {
    setActiveTab(id);
    window.history.replaceState(null, '', `#${id}`);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Parse LeetCode submissionCalendar into 52-week violet heatmap
  const lcWeeks = useMemo(() => {
    if (!lcState.data?.submissionCalendar) return [];
    let map;
    try {
      map =
        typeof lcState.data.submissionCalendar === 'string'
          ? JSON.parse(lcState.data.submissionCalendar)
          : lcState.data.submissionCalendar;
    } catch {
      map = {};
    }

    const dayCounts = {};
    for (const [ts, cnt] of Object.entries(map || {})) {
      const dateStr = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
      dayCounts[dateStr] = (dayCounts[dateStr] || 0) + Number(cnt || 0);
    }

    // Ensure any recent accepted submission (e.g., today's) is reflected immediately even if calendar lags
    for (const sub of lcState.data.recentSubmissions || []) {
      if (sub.date && !dayCounts[sub.date]) {
        dayCounts[sub.date] = 1;
      }
    }

    const days = [];
    const today = new Date();
    for (let i = 364; i >= 0; i -= 1) {
      const d = new Date(today);
      d.setUTCDate(today.getUTCDate() - i);
      const dateStr = d.toISOString().slice(0, 10);
      const count = dayCounts[dateStr] || 0;
      const level = count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4;
      days.push({ date: dateStr, count, level });
    }

    const firstDow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    const padded = [...Array.from({ length: firstDow }, () => null), ...days];
    const cols = [];
    for (let i = 0; i < padded.length; i += 7) {
      cols.push(padded.slice(i, i + 7));
    }
    return cols;
  }, [lcState.data]);

  const lc = lcState.data;
  const lcMonths = useMemo(() => {
    if (lcWeeks.length === 0) return [];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const labels = [];
    let lastMonth = -1;
    lcWeeks.forEach((week, idx) => {
      const firstDay = week.find(Boolean);
      if (!firstDay) return;
      const m = new Date(`${firstDay.date}T00:00:00Z`).getUTCMonth();
      if (m !== lastMonth) {
        labels.push({ weekIndex: idx, label: monthNames[m] });
        lastMonth = m;
      }
    });
    // Avoid label crowding on the very first partial week
    if (labels.length > 12) labels.shift();
    return labels;
  }, [lcWeeks]);
  const otherPlatforms = PROBLEM_SOLVING_FALLBACK.platforms.filter((p) => p.id !== 'leetcode');
  const last30 = github.data?.last30Days || [];
  const maxDailyCommits = Math.max(...last30.map((d) => d.count || 0), 1);

  return (
    <div>
      {/* 1. INTRO */}
      <Section
        ruled={false}
        immediate
        number="01"
        titleAs="h1"
        eyebrow={
          <span className="inline-flex items-center gap-1.5">
            <Code2 className="h-3.5 w-3.5" />
            Problem Solving
          </span>
        }
        title="LeetCode & GitHub Practice"
        subtitle="Consistent daily practice in data structures, algorithms, and full-stack software commits."
      >
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <RefreshCw className="h-3.5 w-3.5 text-[var(--accent)]" />
            Last updated: <strong className="text-[var(--text)]">{lcState.lastUpdated}</strong>
          </span>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.social.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
            >
              LeetCode (@{lcUser}) <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
            >
              GitHub (@{PROFILE.social.githubUsername}) <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </Section>

      {/* STICKY IN-PAGE TAB BAR */}
      <div className="sticky top-14 z-30 border-y border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8 overflow-x-auto">
          <AnimatedTabs
            items={SECTION_TABS}
            activeId={activeTab}
            onChange={handleTabChange}
            layoutId="ps-sticky-tabs"
            ariaLabel="Jump to Problem Solving section"
          />
        </div>
      </div>

      {/* 2. LEETCODE (LARGEST SECTION) */}
      <Section
        id="leetcode"
        ruled={false}
        number="02"
        eyebrow="Primary Platform"
        title="LeetCode"
        action={
          <a
            href={PROFILE.social.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
          >
            @{lcUser} <ExternalLink className="h-3.5 w-3.5" />
          </a>
        }
      >
        {lcState.loading ? (
          <div className="grid gap-4 md:grid-cols-3">
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
          </div>
        ) : !lc ? (
          <Card className="p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-2)]">
                LeetCode Stats Unavailable
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Live data for @{lcUser} is temporarily unavailable.
              </p>
            </div>
            <button
              type="button"
              onClick={retryLeetCode}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-2 font-mono text-xs text-[var(--text)] hover:border-[var(--accent)] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </button>
          </Card>
        ) : (
          <Reveal>
            <div className="space-y-6">
              {/* Top LeetCode Metrics */}
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="p-5">
                  <p className="font-mono text-xs text-[var(--text-subtle)]">Total Solved</p>
                  <p className="mt-2 font-display text-4xl text-[var(--text)]">
                    <CountUpOnce target={lc.totalSolved} />
                  </p>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {lc.ranking ? `Rank #${lc.ranking.toLocaleString()}` : 'Global rank unavailable'}
                  </p>
                </Card>

                <Card className="p-5">
                  <p className="font-mono text-xs text-[var(--text-subtle)]">Difficulty Split</p>
                  <div className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
                    <motion.div
                      initial={animationsEnabled ? { scaleX: 0 } : false}
                      whileInView={{ scaleX: 1 }}
                      viewport={VIEWPORT_CONFIG}
                      transition={{ duration: 0.5, ease: MOTION_EASE }}
                      className="origin-left"
                      style={{
                        width: `${Math.round((lc.easy / Math.max(lc.totalSolved, 1)) * 100)}%`,
                        backgroundColor: 'var(--text-muted)',
                      }}
                    />
                    <motion.div
                      initial={animationsEnabled ? { scaleX: 0 } : false}
                      whileInView={{ scaleX: 1 }}
                      viewport={VIEWPORT_CONFIG}
                      transition={{ duration: 0.5, delay: 0.08, ease: MOTION_EASE }}
                      className="origin-left"
                      style={{
                        width: `${Math.round((lc.medium / Math.max(lc.totalSolved, 1)) * 100)}%`,
                        backgroundColor: 'var(--accent-2)',
                      }}
                    />
                    <motion.div
                      initial={animationsEnabled ? { scaleX: 0 } : false}
                      whileInView={{ scaleX: 1 }}
                      viewport={VIEWPORT_CONFIG}
                      transition={{ duration: 0.5, delay: 0.16, ease: MOTION_EASE }}
                      className="origin-left"
                      style={{
                        width: `${Math.round((lc.hard / Math.max(lc.totalSolved, 1)) * 100)}%`,
                        backgroundColor: 'var(--accent)',
                      }}
                    />
                  </div>
                  <div className="mt-3 flex justify-between font-mono text-xs text-[var(--text-muted)]">
                    <span>E: {lc.easy}</span>
                    <span className="text-[var(--accent-2)]">M: {lc.medium}</span>
                    <span className="text-[var(--accent)]">H: {lc.hard}</span>
                  </div>
                </Card>

                <Card className="p-5">
                  <p className="font-mono text-xs text-[var(--text-subtle)]">Contest Rating</p>
                  <p className="mt-2 font-display text-4xl text-[var(--text)]">
                    {lc.contestRating ?? '-'}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {lc.contestsAttended ? `${lc.contestsAttended} attended` : 'No rated contests yet'}
                    {lc.topPercentage ? ` · Top ${lc.topPercentage.toFixed(1)}%` : ''}
                  </p>
                </Card>

                <Card className="p-5">
                  <p className="font-mono text-xs text-[var(--text-subtle)]">Streak & Active Days</p>
                  <p className="mt-2 font-display text-4xl text-[var(--accent-2)]">
                    {lc.streak !== null ? `${lc.streak}d` : '-'}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {lc.totalActiveDays !== null ? `${lc.totalActiveDays} active days` : 'Calendar loaded'}
                  </p>
                </Card>
              </div>

              {lc.badges?.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-subtle)]">
                    <Award className="h-3.5 w-3.5 text-[var(--accent-2)]" /> Badges:
                  </span>
                  {lc.badges.map((b) => (
                    <Badge key={b} tone="amber">
                      {b}
                    </Badge>
                  ))}
                </div>
              )}

              {/* LeetCode Full-Year Submission Calendar Heatmap */}
              {lcWeeks.length > 0 && (
                <Card className="p-4 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-sans text-sm font-semibold text-[var(--text)]">
                      LeetCode Submission Calendar (Past Year)
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {hoveredLcDay
                        ? `${hoveredLcDay.count} submissions on ${hoveredLcDay.date}`
                        : 'Hover any cell for daily submissions'}
                    </span>
                  </div>
                  <div className="mt-4 w-full min-w-0 overflow-x-auto overscroll-x-contain pb-2">
                    <div className="flex min-w-[600px] w-full items-start gap-2">
                      <div
                        aria-hidden="true"
                        className="grid grid-rows-7 gap-[3px] pt-[1px] font-mono text-[10px] text-[var(--text-subtle)] pr-1 shrink-0"
                      >
                        <span className="h-3 leading-3 opacity-0">Sun</span>
                        <span className="h-3 leading-3">Mon</span>
                        <span className="h-3 leading-3 opacity-0">Tue</span>
                        <span className="h-3 leading-3">Wed</span>
                        <span className="h-3 leading-3 opacity-0">Thu</span>
                        <span className="h-3 leading-3">Fri</span>
                        <span className="h-3 leading-3 opacity-0">Sat</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div
                          className="grid w-full gap-[3px]"
                          style={{
                            gridTemplateColumns: `repeat(${Math.max(lcWeeks.length, 1)}, minmax(0, 1fr))`,
                          }}
                          role="grid"
                          aria-label="LeetCode calendar"
                        >
                          {lcWeeks.map((week, wIdx) => (
                            <div key={wIdx} className="grid grid-rows-7 gap-[3px]" role="row">
                              {week.map((day, dIdx) => {
                                if (!day) {
                                  return (
                                    <span key={dIdx} className="aspect-square w-full rounded-[2px] opacity-0" />
                                  );
                                }
                                const delay = animationsEnabled
                                  ? Math.min((wIdx + dIdx) * (isReduced ? 0.002 : 0.004), 0.35)
                                  : 0;
                                return (
                                  <motion.button
                                    key={day.date}
                                    type="button"
                                    role="gridcell"
                                    aria-label={`${day.count} submissions on ${day.date}`}
                                    initial={animationsEnabled ? { opacity: 0, scale: 0.7 } : false}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.2, delay }}
                                    onMouseEnter={() => setHoveredLcDay(day)}
                                    onFocus={() => setHoveredLcDay(day)}
                                    onMouseLeave={() => setHoveredLcDay(null)}
                                    style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                                    className="aspect-square w-full rounded-[2px] transition-opacity duration-150 hover:opacity-80 cursor-pointer"
                                  />
                                );
                              })}
                            </div>
                          ))}
                        </div>

                        {lcMonths.length > 0 && (
                          <div className="mt-2 flex justify-between font-mono text-[10px] text-[var(--text-subtle)]">
                            {lcMonths.map((m) => (
                              <span key={`${m.label}-${m.weekIndex}`}>{m.label}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-end gap-1.5 font-mono text-[11px] text-[var(--text-subtle)]">
                    <span>Less</span>
                    {LEVEL_COLORS.map((color, idx) => (
                      <span
                        key={idx}
                        style={{ backgroundColor: color }}
                        className="h-2.5 w-2.5 rounded-[2px] border border-[var(--border)]"
                      />
                    ))}
                    <span>More</span>
                  </div>
                </Card>
              )}

              {/* Topic Strength + Recent Solved */}
              {(lc.topics?.length > 0 || lc.recentSubmissions?.length > 0) && (
                <div className="grid gap-6 lg:grid-cols-12">
                  {lc.topics?.length > 0 && (
                    <Card className="lg:col-span-5 p-6">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-sans text-base font-semibold text-[var(--text)]">
                          LeetCode Topic Strength
                        </h3>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--amber)]">
                          Top {lc.topics.length} Tags
                        </span>
                      </div>
                      <div className="mt-4 space-y-2.5">
                        {lc.topics.map((t, idx) => {
                          const maxT = Math.max(...lc.topics.map((x) => x.count), 1);
                          const pct = Math.round((t.count / maxT) * 100);
                          return (
                            <motion.div
                              key={t.topic}
                              whileHover={{ x: 3 }}
                              transition={{ duration: 0.16, ease: MOTION_EASE }}
                              className="group rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/50 p-3 transition-colors hover:border-[var(--accent)]"
                            >
                              <div className="flex items-center justify-between gap-2 text-xs">
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="font-mono text-[10px] text-[var(--amber)]">
                                    {String(idx + 1).padStart(2, '0')}
                                  </span>
                                  <span className="font-medium text-[var(--text)] truncate group-hover:text-[var(--accent)] transition-colors">
                                    {t.topic}
                                  </span>
                                </div>
                                <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                                  {t.count} solved · {pct}%
                                </span>
                              </div>
                              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                                <motion.div
                                  initial={animationsEnabled ? { scaleX: 0 } : false}
                                  whileInView={{ scaleX: 1 }}
                                  viewport={VIEWPORT_CONFIG}
                                  transition={{
                                    duration: 0.5,
                                    delay: idx * 0.04,
                                    ease: MOTION_EASE,
                                  }}
                                  style={{ width: `${pct}%` }}
                                  className="h-full origin-left rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--amber)]"
                                />
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </Card>
                  )}

                  {lc.recentSubmissions?.length > 0 && (
                    <Card className={lc.topics?.length > 0 ? 'lg:col-span-7 p-6' : 'lg:col-span-12 p-6'}>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-sans text-base font-semibold text-[var(--text)]">
                          Recent Solved Problems
                        </h3>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--success)]">
                          Accepted
                        </span>
                      </div>
                      <div className="mt-4 space-y-2.5">
                        {lc.recentSubmissions.map((sub, idx) => (
                          <motion.a
                            key={sub.url}
                            href={sub.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ x: 3 }}
                            transition={{ duration: 0.16, ease: MOTION_EASE }}
                            className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/50 p-3 transition-colors hover:border-[var(--accent)]"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="font-mono text-[10px] text-[var(--amber)] shrink-0">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)] truncate transition-colors">
                                {sub.title}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1.5 shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                              {sub.date}
                              <ExternalLink className="h-2.5 w-2.5 text-[var(--accent)]" />
                            </span>
                          </motion.a>
                        ))}
                      </div>
                    </Card>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        )}
      </Section>

      {/* 3. GITHUB (SECOND LARGEST SECTION) */}
      <Section
        id="github"
        number="03"
        eyebrow="Engineering Output"
        title="GitHub Activity"
        action={
          <a
            href={PROFILE.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
          >
            @{PROFILE.social.githubUsername} <ExternalLink className="h-3.5 w-3.5" />
          </a>
        }
      >
        <Reveal>
          <div className="space-y-8">
            <GitHubHeatmap username={PROFILE.social.githubUsername} compact={false} />

            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="lg:col-span-7 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-sans text-base font-semibold text-[var(--text)]">
                      Last 30 Days · Daily Commits
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                      {hoveredBar
                        ? `${hoveredBar.count} commits on ${hoveredBar.date}`
                        : 'Hover any bar for daily count'}
                    </p>
                  </div>
                  <div className="font-mono text-xs text-[var(--text-subtle)]">
                    <span>Peak month: {github.data?.mostActiveMonth || '-'}</span>
                    <span className="mx-1.5">·</span>
                    <span>Peak day: {github.data?.mostActiveDay || '-'}</span>
                  </div>
                </div>

                <div
                  className="mt-4 flex h-16 items-end gap-1"
                  role="img"
                  aria-label="Last 30 days commits bar chart"
                >
                  {last30.map((day, idx) => {
                    const pct =
                      day.count > 0
                        ? Math.max(Math.round((day.count / maxDailyCommits) * 100), 12)
                        : 6;
                    const isToday = idx === last30.length - 1;
                    return (
                      <motion.button
                        key={day.date}
                        type="button"
                        initial={animationsEnabled ? { scaleY: 0 } : false}
                        whileInView={{ scaleY: 1 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.35, delay: idx * 0.01, ease: MOTION_EASE }}
                        onMouseEnter={() => setHoveredBar(day)}
                        onFocus={() => setHoveredBar(day)}
                        onMouseLeave={() => setHoveredBar(null)}
                        aria-label={`${day.count} commits on ${day.date}`}
                        style={{
                          height: `${pct}%`,
                          backgroundColor: isToday
                            ? 'var(--accent-2)'
                            : day.count > 0
                              ? 'var(--accent)'
                              : 'var(--surface-2)',
                        }}
                        className="flex-1 origin-bottom rounded-t-[2px] transition-opacity duration-150 hover:opacity-80 cursor-pointer"
                      />
                    );
                  })}
                </div>
                <div className="mt-2 flex justify-between font-mono text-[10px] text-[var(--text-subtle)]">
                  <span>{last30[0]?.date || ''}</span>
                  <span>{last30[last30.length - 1]?.date || ''}</span>
                </div>
              </Card>

              <Card className="lg:col-span-5 p-6">
                <h3 className="font-sans text-base font-semibold text-[var(--text)]">
                  Top Languages
                </h3>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">Across public repositories</p>
                {github.data?.topLanguages?.length > 0 ? (
                  <div className="mt-5 space-y-3">
                    {github.data.topLanguages.map((lang) => (
                      <div key={lang.name} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-[var(--text)]">{lang.name}</span>
                          <span className="font-mono text-[var(--text-muted)]">{lang.percent}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-2)]">
                          <motion.div
                            initial={animationsEnabled ? { scaleX: 0 } : false}
                            whileInView={{ scaleX: 1 }}
                            viewport={VIEWPORT_CONFIG}
                            transition={{ duration: 0.45, ease: MOTION_EASE }}
                            style={{ width: `${lang.percent}%`, backgroundColor: 'var(--accent)' }}
                            className="h-full origin-left rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-6 font-mono text-xs text-[var(--text-subtle)]">
                    Language breakdown unavailable
                  </p>
                )}
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="lg:col-span-7 p-6">
                <h3 className="font-sans text-base font-semibold text-[var(--text)]">
                  Featured Repositories
                </h3>
                {github.data?.repos?.length > 0 ? (
                  <div className="mt-4 divide-y divide-[var(--border)]">
                    {github.data.repos.map((repo) => (
                      <div
                        key={repo.name}
                        className="py-3.5 space-y-1 transition-transform duration-150 hover:translate-x-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <a
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]"
                          >
                            <GitBranch className="h-3.5 w-3.5 text-[var(--accent)]" />
                            {repo.name}
                          </a>
                          <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                            {repo.language && <span>{repo.language}</span>}
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3 text-[var(--accent-2)]" />
                              {repo.stars}
                            </span>
                          </div>
                        </div>
                        {repo.description && (
                          <p className="text-xs text-[var(--text-muted)] line-clamp-2">
                            {repo.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 font-mono text-xs text-[var(--text-subtle)]">
                    Repository list unavailable
                  </p>
                )}
              </Card>

              <Card className="lg:col-span-5 p-6">
                <h3 className="font-sans text-base font-semibold text-[var(--text)]">
                  Recent Activity
                </h3>
                {github.data?.recentActivity?.length > 0 ? (
                  <div className="mt-4 divide-y divide-[var(--border)]">
                    {github.data.recentActivity.map((act) => (
                      <div key={act.id} className="py-3 space-y-0.5">
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--accent-2)]">
                          <span>
                            {act.type} · {act.repo}
                          </span>
                          <span className="text-[var(--text-subtle)]">{act.date}</span>
                        </div>
                        <p className="text-xs text-[var(--text-muted)] truncate">{act.message}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 font-mono text-xs text-[var(--text-subtle)]">
                    No recent public events
                  </p>
                )}
              </Card>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* 4. TOPIC OVERVIEW & FEATURED PROBLEMS */}
      <Section id="topics" number="04" eyebrow="DSA Overview" title="Topics & Featured Problems">
        <KineticTicker
          className="mb-7"
          direction="left"
          duration={26}
          dotColor="var(--accent)"
          items={[
            'Dynamic Programming',
            'Sliding Window',
            'Two Pointers',
            'Graphs & BFS / DFS',
            'Binary Search',
            'Trees & Tries',
            'Greedy Algorithms',
            'Backtracking',
            'Heap & Priority Queue',
            'Bit Manipulation',
          ]}
        />
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12">
            <Card className="lg:col-span-5 p-6">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-sans text-base font-semibold text-[var(--text)]">Topic Focus</h3>
                <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                  {lc?.topics?.length ? 'Live LeetCode' : 'Roadmap'}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Core data structures and algorithmic patterns.
              </p>

              <div className="mt-4 space-y-2.5">
                {(lc?.topics?.length ? lc.topics : PROBLEM_SOLVING_FALLBACK.topics).map((item, idx) => {
                  const list = lc?.topics?.length ? lc.topics : PROBLEM_SOLVING_FALLBACK.topics;
                  const maxVal = Math.max(
                    ...list.map((x) => (typeof x.count === 'number' ? x.count : x.target || 1)),
                    1
                  );
                  const val = typeof item.count === 'number' ? item.count : null;
                  const pct = val !== null ? Math.round((val / maxVal) * 100) : 0;
                  const isHovered = hoveredTopic === item.topic;

                  return (
                    <motion.div
                      key={item.topic}
                      onMouseEnter={() => setHoveredTopic(item.topic)}
                      onMouseLeave={() => setHoveredTopic(null)}
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.16, ease: MOTION_EASE }}
                      className={`rounded-xl border p-3 transition-colors ${
                        isHovered
                          ? 'border-[var(--accent)] bg-[var(--surface-2)]'
                          : 'border-[var(--border)] bg-[var(--surface-2)]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-[10px] text-[var(--amber)]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`font-medium truncate transition-colors ${
                              isHovered ? 'text-[var(--accent)]' : 'text-[var(--text)]'
                            }`}
                          >
                            {item.topic}
                          </span>
                        </div>
                        <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                          {val !== null ? `${val} solved · ${pct}%` : `Target ${item.target}`}
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                        <motion.div
                          initial={animationsEnabled ? { scaleX: 0 } : false}
                          whileInView={{ scaleX: 1 }}
                          viewport={VIEWPORT_CONFIG}
                          transition={{
                            duration: 0.5,
                            delay: idx * 0.04,
                            ease: MOTION_EASE,
                          }}
                          style={{ width: `${pct}%` }}
                          className="h-full origin-left rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--amber)]"
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </Card>

            <Card className="lg:col-span-7 p-6">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-sans text-base font-semibold text-[var(--text)]">
                  {lc?.recentSubmissions?.length ? 'Recent & Featured Problems' : 'Featured Problems'}
                </h3>
                <a
                  href={PROFILE.social.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[var(--accent)] hover:underline"
                >
                  All submissions →
                </a>
              </div>
              <div className="mt-4 space-y-2.5">
                {(lc?.recentSubmissions?.length
                  ? lc.recentSubmissions.map((s, idx) => ({
                      id: `lc-sub-${idx}`,
                      title: s.title,
                      platform: 'LeetCode',
                      difficulty: null,
                      topic: `Accepted · ${s.date}`,
                      url: s.url,
                    }))
                  : PROBLEM_SOLVING_FALLBACK.featuredProblems
                ).map((prob, idx) => (
                  <motion.a
                    key={prob.id}
                    href={prob.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.16, ease: MOTION_EASE }}
                    className="group flex flex-col gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/50 p-3.5 sm:flex-row sm:items-center sm:justify-between transition-colors hover:border-[var(--accent)]"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] text-[var(--amber)] shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)] truncate transition-colors">
                          {prob.title}
                        </span>
                        {prob.difficulty && (
                          <Badge tone={DIFFICULTY_TONE[prob.difficulty] || 'default'}>
                            {prob.difficulty}
                          </Badge>
                        )}
                      </div>
                      <p className="mt-1 pl-6 font-mono text-[11px] text-[var(--text-muted)]">
                        {prob.platform} · {prob.topic}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 self-start sm:self-center shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent)]">
                      Open <ExternalLink className="h-3 w-3" />
                    </span>
                  </motion.a>
                ))}
              </div>
            </Card>
          </div>
        </Reveal>
      </Section>

      {/* 5. OTHER PLATFORMS */}
      <Section
        id="other-platforms"
        number="05"
        eyebrow="Other Platforms"
        title="Additional Profiles"
      >
        <Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {otherPlatforms.map((platform) => (
              <StatCard
                key={platform.id}
                title={platform.name}
                username={platform.username}
                solved={platform.solved}
                rating={platform.rating}
                streak={platform.streak}
                badge={platform.badge}
                href={platform.profileUrl}
              />
            ))}
          </div>
        </Reveal>
      </Section>
    </div>
  );
};

export default ProblemSolvingPage;
