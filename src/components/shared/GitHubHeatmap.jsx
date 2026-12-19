import { useEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'motion/react';
import { Flame, GitCommitHorizontal, Trophy } from 'lucide-react';
import { useGitHubActivity } from '../../hooks/useGitHubActivity';
import { useAnimationSettings } from '../../hooks/useAnimationSettings';
import { Skeleton } from '../ui/Skeleton';
import CountUpOnce from '../ui/CountUpOnce';

const LEVEL_COLORS = [
  'var(--heatmap-0)',
  'var(--heatmap-1)',
  'var(--heatmap-2)',
  'var(--heatmap-3)',
  'var(--heatmap-4)',
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * GitHub contribution heatmap with diagonal stagger reveal, single-hue violet scale,
 * amber current-streak badge, year selector, and latest-weeks auto-scroll on mobile.
 */
const GitHubHeatmap = ({ username, compact = false, showYearSelector = true }) => {
  const currentYear = new Date().getFullYear();
  const years = useMemo(() => [currentYear, currentYear - 1, currentYear - 2], [currentYear]);
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [hoveredDay, setHoveredDay] = useState(null);
  const scrollRef = useRef(null);
  const { animationsEnabled, isReduced } = useAnimationSettings();

  const { data, loading, error } = useGitHubActivity(username, selectedYear);

  const weeks = useMemo(() => {
    const days = data?.contributions || [];
    if (days.length === 0) return [];

    const firstDayOfWeek = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    const padded = [...Array.from({ length: firstDayOfWeek }, () => null), ...days];

    const cols = [];
    for (let i = 0; i < padded.length; i += 7) {
      cols.push(padded.slice(i, i + 7));
    }

    return cols;
  }, [data]);

  // Keep latest weeks in view on small screens
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (el.scrollWidth > el.clientWidth) {
      el.scrollLeft = el.scrollWidth - el.clientWidth;
    }
  }, [weeks]);

  if (loading) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-7 w-32" />
        </div>
        <Skeleton className="h-28 w-full" />
      </div>
    );
  }

  return (
    <div className="flex h-full w-full min-w-0 flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <GitCommitHorizontal className="h-4 w-4 shrink-0 text-[var(--accent)]" />
            <h3 className="font-sans text-sm font-semibold text-[var(--text)] truncate">
              GitHub Contributions · @{username}
            </h3>
          </div>
          <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
            <CountUpOnce target={data?.total ?? 0} /> contributions in {selectedYear}
            {data?.includesPrivate ? ' · includes private' : ''}
            {error ? ' · cached fallback' : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-2)]/35 bg-[var(--accent-2-soft)] px-2.5 py-1 font-mono text-xs text-[var(--accent-2)]">
            <Flame className="h-3.5 w-3.5" />
            <span>Streak: {data?.currentStreak ?? 0}d</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]">
            <Trophy className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Best: {data?.longestStreak ?? 0}d</span>
          </div>

          {showYearSelector && !compact && (
            <div className="flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-2)] p-0.5">
              {years.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`rounded px-2 py-1 font-mono text-xs transition cursor-pointer ${
                    selectedYear === yr
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-medium'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Horizontally scrollable calendar container on mobile, full 52-week stretch on desktop */}
      <div
        ref={scrollRef}
        className="mt-5 w-full min-w-0 overflow-x-auto overscroll-x-contain pb-2"
      >
        <div className="flex min-w-[580px] w-full items-start gap-2">
          {!compact && (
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
          )}

          <div className="flex-1 min-w-0">
            <div
              className="grid w-full gap-[3px]"
              style={{ gridTemplateColumns: `repeat(${Math.max(weeks.length, 1)}, minmax(0, 1fr))` }}
              role="grid"
              aria-label={`GitHub contributions for ${selectedYear}`}
            >
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-rows-7 gap-[3px]" role="row">
                  {week.map((day, dIdx) => {
                    if (!day) {
                      return <span key={dIdx} className="aspect-square w-full rounded-[2px] opacity-0" />;
                    }
                    const level = Math.min(Math.max(day.level ?? 0, 0), 4);
                    const diagonalDelay = animationsEnabled
                      ? Math.min((wIdx + dIdx) * (isReduced ? 0.002 : 0.005), 0.35)
                      : 0;

                    return (
                      <motion.button
                        key={day.date}
                        type="button"
                        role="gridcell"
                        aria-label={`${day.count} contributions on ${day.date}`}
                        initial={animationsEnabled ? { opacity: 0, scale: 0.7 } : false}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: isReduced ? 0.14 : 0.22, delay: diagonalDelay }}
                        onMouseEnter={() => setHoveredDay(day)}
                        onFocus={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        style={{ backgroundColor: LEVEL_COLORS[level] }}
                        className="aspect-square w-full rounded-[2px] transition-opacity duration-150 hover:opacity-80 cursor-pointer"
                      />
                    );
                  })}
                </div>
              ))}
            </div>

            {!compact && (
              <div className="mt-2 flex justify-between font-mono text-[10px] text-[var(--text-subtle)]">
                {MONTHS.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer legend & live tooltip */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <div className="min-h-[1.25rem] font-mono text-xs">
          {hoveredDay ? (
            <span>
              <strong className="text-[var(--text)]">{hoveredDay.count}</strong> contributions on{' '}
              {hoveredDay.date}
            </span>
          ) : (
            <span className="text-[var(--text-subtle)]">Hover or focus any cell for daily count</span>
          )}
        </div>

        <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-subtle)]">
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
      </div>
    </div>
  );
};

GitHubHeatmap.propTypes = {
  username: PropTypes.string.isRequired,
  compact: PropTypes.bool,
  showYearSelector: PropTypes.bool,
};

export default GitHubHeatmap;
