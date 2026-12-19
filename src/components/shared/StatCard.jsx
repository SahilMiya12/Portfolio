import PropTypes from 'prop-types';
import { ExternalLink } from 'lucide-react';
import Card from '../ui/Card';

/**
 * Clean platform profile row/card that hides unavailable metrics rather than showing fake values.
 */
const StatCard = ({ title, username, solved, rating, streak, badge, href }) => {
  const hasRealUsername = username && !username.startsWith('[');
  const hasSolved = typeof solved === 'number';
  const hasRating = rating && rating !== 'TODO';
  const hasStreak = streak && streak !== 'TODO';

  return (
    <Card hover className="p-5 flex flex-col justify-between gap-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          {badge && (
            <span className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
              {badge}
            </span>
          )}
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} profile`}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="font-sans text-base font-semibold text-[var(--text)]">{title}</h3>
          <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
            {hasRealUsername ? `@${username}` : 'Profile linked'}
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-[var(--border)]">
        {hasSolved ? (
          <div className="font-display text-3xl text-[var(--text)]">
            {solved}{' '}
            <span className="font-sans text-xs text-[var(--text-muted)]">solved</span>
          </div>
        ) : hasRating ? (
          <div className="font-display text-3xl text-[var(--text)]">{rating}</div>
        ) : href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:underline"
          >
            Visit {title} profile <ExternalLink className="h-3 w-3" />
          </a>
        ) : (
          <div className="font-mono text-xs text-[var(--text-subtle)]">Stats unavailable</div>
        )}

        {hasSolved && hasRating && (
          <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">Rating: {rating}</p>
        )}
        {hasStreak && (
          <p className="mt-0.5 font-mono text-xs text-[var(--accent-2)]">Streak: {streak}</p>
        )}
      </div>
    </Card>
  );
};

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  username: PropTypes.string,
  solved: PropTypes.number,
  rating: PropTypes.string,
  streak: PropTypes.string,
  badge: PropTypes.string,
  href: PropTypes.string,
};

export default StatCard;
