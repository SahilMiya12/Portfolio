import { useCallback, useEffect, useState } from 'react';

const CACHE_TTL_MS = 1000 * 60 * 5; // 5 minutes

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const computeStats = (contributions) => {
  if (!Array.isArray(contributions) || contributions.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      mostActiveMonth: 'N/A',
      mostActiveDay: 'N/A',
      last30Days: [],
    };
  }

  let longest = 0;
  let running = 0;
  const monthTotals = new Array(12).fill(0);
  const weekdayTotals = new Array(7).fill(0);

  for (const day of contributions) {
    const count = day.count || 0;
    if (count > 0) {
      running += 1;
      if (running > longest) longest = running;
      const d = new Date(`${day.date}T00:00:00Z`);
      monthTotals[d.getUTCMonth()] += count;
      weekdayTotals[d.getUTCDay()] += count;
    } else {
      running = 0;
    }
  }

  const todayStr = new Date().toISOString().slice(0, 10);
  const pastDays = contributions.filter((d) => d.date <= todayStr);
  let current = 0;
  for (let i = pastDays.length - 1; i >= 0; i -= 1) {
    if (pastDays[i].count > 0) {
      current += 1;
    } else if (i === pastDays.length - 1) {
      continue;
    } else {
      break;
    }
  }

  const maxMonthIdx = monthTotals.indexOf(Math.max(...monthTotals));
  const maxDayIdx = weekdayTotals.indexOf(Math.max(...weekdayTotals));

  return {
    currentStreak: current,
    longestStreak: longest,
    mostActiveMonth: monthTotals[maxMonthIdx] > 0 ? MONTH_NAMES[maxMonthIdx] : 'N/A',
    mostActiveDay: weekdayTotals[maxDayIdx] > 0 ? DAY_NAMES[maxDayIdx] : 'N/A',
    last30Days: pastDays.slice(-30),
  };
};

const buildEmptyYear = (year) => {
  const days = [];
  const start = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year, 11, 31));
  for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    days.push({ date: d.toISOString().slice(0, 10), count: 0, level: 0 });
  }
  return days;
};

/**
 * Fetches GitHub contribution calendar, last-30-days commits, repos, languages, and recent activity
 * with 1-hour stale-while-revalidate caching and graceful fallback.
 */
export const useGitHubActivity = (username, year) => {
  const cacheKey = `gh_activity_v3_${username}_${year}`;
  const [reloadToken, setReloadToken] = useState(0);
  const [state, setState] = useState(() => {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        return {
          data: parsed.data,
          loading: false,
          error: null,
          isStale: Date.now() - parsed.timestamp > CACHE_TTL_MS,
        };
      }
    } catch {
      // Ignore storage errors
    }
    return { data: null, loading: true, error: null, isStale: true };
  });

  const retry = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    setReloadToken((n) => n + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const fetchActivity = async () => {
      try {
        let payload = null;

        try {
          const proxyRes = await fetch(
            `/api/github?username=${encodeURIComponent(username)}&year=${year}`
          );
          if (proxyRes.ok) {
            const ct = proxyRes.headers.get('content-type') || '';
            if (ct.includes('application/json')) {
              payload = await proxyRes.json();
            }
          }
        } catch {
          // Local Vite dev falls through to public APIs
        }

        if (!payload) {
          const [contribRes, reposRes, eventsRes] = await Promise.all([
            fetch(
              `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=${year}`
            ),
            fetch(
              `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=10`
            ),
            fetch(
              `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=8`
            ),
          ]);

          if (!contribRes.ok) {
            throw new Error(`GitHub API returned ${contribRes.status}`);
          }

          const json = await contribRes.json();
          const contributions = json.contributions || [];
          const total =
            json?.total?.[year] ?? contributions.reduce((sum, d) => sum + (d.count || 0), 0);

          let repos = [];
          let topLanguages = [];
          if (reposRes.ok) {
            const rawRepos = await reposRes.json();
            const nonForks = (Array.isArray(rawRepos) ? rawRepos : []).filter((r) => !r.fork);
            repos = nonForks.slice(0, 4).map((r) => ({
              name: r.name,
              description: r.description,
              language: r.language,
              stars: r.stargazers_count,
              url: r.html_url,
            }));
            const langCounts = {};
            for (const r of nonForks) {
              if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
            }
            const langTotal = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
            topLanguages = Object.entries(langCounts)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 5)
              .map(([name, count]) => ({
                name,
                count,
                percent: Math.round((count / langTotal) * 100),
              }));
          }

          let recentActivity = [];
          if (eventsRes.ok) {
            const rawEvents = await eventsRes.json();
            recentActivity = (Array.isArray(rawEvents) ? rawEvents : [])
              .filter(
                (e) =>
                  e.type === 'PushEvent' ||
                  e.type === 'CreateEvent' ||
                  e.type === 'PullRequestEvent'
              )
              .slice(0, 4)
              .map((e) => ({
                id: e.id,
                type: e.type.replace('Event', ''),
                repo: e.repo?.name?.replace(`${username}/`, '') || e.repo?.name,
                message:
                  e.payload?.commits?.[0]?.message?.split('\n')[0] ||
                  `${e.type.replace('Event', '')} on ${e.repo?.name}`,
                date: e.created_at?.slice(0, 10),
              }));
          }

          payload = {
            username,
            year,
            total,
            contributions,
            repos,
            topLanguages,
            recentActivity,
            source: 'public-api',
          };
        }

        const derived = computeStats(payload.contributions);
        const enriched = { ...payload, ...derived };

        try {
          localStorage.setItem(
            cacheKey,
            JSON.stringify({ timestamp: Date.now(), data: enriched })
          );
        } catch {
          // Ignore quota errors
        }

        if (!cancelled) {
          setState({ data: enriched, loading: false, error: null, isStale: false });
        }
      } catch (err) {
        if (!cancelled) {
          const fallbackContribs = buildEmptyYear(year);
          setState((prev) => ({
            data: prev.data || {
              username,
              year,
              total: 0,
              ...computeStats(fallbackContribs),
              contributions: fallbackContribs,
              repos: [],
              topLanguages: [],
              recentActivity: [],
              source: 'fallback',
            },
            loading: false,
            error: err.message || 'Unable to load GitHub activity',
            isStale: true,
          }));
        }
      }
    };

    fetchActivity();
    return () => {
      cancelled = true;
    };
  }, [username, year, cacheKey, reloadToken]);

  return { ...state, retry };
};
