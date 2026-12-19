/**
 * Vercel Serverless Function: /api/problem-solving
 * Fetches LeetCode GraphQL profile, contest stats, calendar, topic counts, and recent submissions,
 * plus Codeforces info, with 1-hour CDN caching and stale-while-revalidate.
 */
export default async function handler(req, res) {
  const leetcode = (req.query?.leetcode || '').trim();
  const codeforces = (req.query?.codeforces || '').trim();

  const isRefresh = req.query?.refresh === '1';
  res.setHeader(
    'Cache-Control',
    isRefresh ? 'no-store' : 's-maxage=300, stale-while-revalidate=600'
  );

  const result = {
    fetchedAt: new Date().toISOString(),
    leetcode: null,
    codeforces: null,
  };

  try {
    if (leetcode && !leetcode.startsWith('[')) {
      const lcRes = await fetch('https://leetcode.com/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `
            query userFullProfile($username: String!) {
              matchedUser(username: $username) {
                username
                profile { ranking }
                badges { displayName }
                submitStatsGlobal {
                  acSubmissionNum { difficulty count }
                }
                userCalendar {
                  streak
                  totalActiveDays
                  submissionCalendar
                }
                tagProblemCounts {
                  advanced { tagName problemsSolved }
                  intermediate { tagName problemsSolved }
                  fundamental { tagName problemsSolved }
                }
              }
              userContestRanking(username: $username) {
                attendedContestsCount
                rating
                topPercentage
              }
              recentAcSubmissionList(username: $username, limit: 6) {
                title
                titleSlug
                timestamp
              }
            }
          `,
          variables: { username: leetcode },
        }),
      });

      if (lcRes.ok) {
        const lcJson = await lcRes.json();
        const user = lcJson?.data?.matchedUser;
        if (user) {
          const counts = user.submitStatsGlobal?.acSubmissionNum || [];
          const byDiff = (d) => counts.find((r) => r.difficulty === d)?.count ?? 0;

          const allTags = [
            ...(user.tagProblemCounts?.fundamental || []),
            ...(user.tagProblemCounts?.intermediate || []),
            ...(user.tagProblemCounts?.advanced || []),
          ];
          const tagMap = new Map();
          for (const t of allTags) {
            tagMap.set(t.tagName, (tagMap.get(t.tagName) || 0) + t.problemsSolved);
          }
          const topics = Array.from(tagMap.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 8)
            .map(([topic, count]) => ({ topic, count }));

          result.leetcode = {
            username: user.username,
            totalSolved: byDiff('All'),
            easy: byDiff('Easy'),
            medium: byDiff('Medium'),
            hard: byDiff('Hard'),
            ranking: user.profile?.ranking ?? null,
            streak: user.userCalendar?.streak ?? null,
            totalActiveDays: user.userCalendar?.totalActiveDays ?? null,
            submissionCalendar: user.userCalendar?.submissionCalendar || '{}',
            contestRating: lcJson?.data?.userContestRanking?.rating
              ? Math.round(lcJson.data.userContestRanking.rating)
              : null,
            contestsAttended: lcJson?.data?.userContestRanking?.attendedContestsCount ?? null,
            topPercentage: lcJson?.data?.userContestRanking?.topPercentage ?? null,
            badges: (user.badges || []).map((b) => b.displayName),
            topics,
            recentSubmissions: (lcJson?.data?.recentAcSubmissionList || []).map((s) => ({
              title: s.title,
              url: `https://leetcode.com/problems/${s.titleSlug}/`,
              date: new Date(Number(s.timestamp) * 1000).toISOString().slice(0, 10),
            })),
          };
        }
      }
    }

    if (codeforces && !codeforces.startsWith('[')) {
      const cfRes = await fetch(
        `https://codeforces.com/api/user.info?handles=${encodeURIComponent(codeforces)}`
      );
      if (cfRes.ok) {
        const cfJson = await cfRes.json();
        const user = cfJson?.result?.[0];
        if (user) {
          result.codeforces = {
            rating: user.rating ?? null,
            maxRating: user.maxRating ?? null,
            rank: user.rank ?? null,
          };
        }
      }
    }

    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Proxy error', ...result });
  }
}
