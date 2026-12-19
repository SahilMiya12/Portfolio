import { useCallback, useEffect, useState } from 'react';
import PROBLEM_SOLVING_FALLBACK from '../data/problemSolving.json';

const CACHE_TTL_MS = 1000 * 60 * 5; // 5 minutes

/**
 * Fetches live LeetCode stats via /api/problem-solving with 5-minute localStorage caching.
 */
export const useLeetCodeStats = (username) => {
  const cacheKey = `lc_stats_v2_${username}`;
  const [reloadToken, setReloadToken] = useState(0);

  const [state, setState] = useState(() => {
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        return {
          loading: false,
          error: null,
          data: parsed.data,
          lastUpdated: parsed.lastUpdated || PROBLEM_SOLVING_FALLBACK.lastUpdated,
        };
      }
    } catch {
      // Ignore storage errors
    }
    return {
      loading: Boolean(username && !username.startsWith('[')),
      error: null,
      data: null,
      lastUpdated: PROBLEM_SOLVING_FALLBACK.lastUpdated,
    };
  });

  const retry = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    setReloadToken((n) => n + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (!username || username.startsWith('[')) {
        setState((prev) => ({ ...prev, loading: false, error: 'Unavailable' }));
        return;
      }

      // Skip network if fresh cache exists and this wasn't a manual retry
      if (reloadToken === 0) {
        try {
          const cached = localStorage.getItem(cacheKey);
          if (cached) {
            const parsed = JSON.parse(cached);
            if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.data) {
              return;
            }
          }
        } catch {
          // Proceed to fetch
        }
      }

      try {
        const refreshParam = reloadToken > 0 ? '&refresh=1' : '';
        const res = await fetch(
          `/api/problem-solving?leetcode=${encodeURIComponent(username)}${refreshParam}`
        );
        if (!res.ok) throw new Error('Proxy unavailable');
        const ct = res.headers.get('content-type') || '';
        if (!ct.includes('application/json')) throw new Error('Invalid response');
        const json = await res.json();
        if (!json.leetcode) throw new Error('User not found');

        const fetchedAt = json.fetchedAt?.slice(0, 10) || new Date().toISOString().slice(0, 10);

        try {
          localStorage.setItem(
            cacheKey,
            JSON.stringify({ timestamp: Date.now(), data: json.leetcode, lastUpdated: fetchedAt })
          );
        } catch {
          // Ignore quota errors
        }

        if (!cancelled) {
          setState({
            loading: false,
            error: null,
            data: json.leetcode,
            lastUpdated: fetchedAt,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setState((prev) => ({
            ...prev,
            loading: false,
            error: prev.data ? null : err.message || 'Unavailable',
          }));
        }
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [username, cacheKey, reloadToken]);

  return { ...state, retry };
};
