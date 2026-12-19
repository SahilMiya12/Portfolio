/**
 * Vercel Serverless Function: /api/github
 * Returns full-year contribution calendar, last-30-days daily commits,
 * most active month/day, top languages, repositories, and recent activity.
 * Never exposes GITHUB_TOKEN to the client.
 */
export default async function handler(req, res) {
  const username = (req.query?.username || process.env.GITHUB_USERNAME || 'SahilMiya12').replace(
    /[^a-zA-Z0-9-]/g,
    ''
  );
  const year = Number(req.query?.year) || new Date().getFullYear();

  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');

  const headers = { 'User-Agent': 'sahil-portfolio' };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    let total = 0;
    let contributions = [];
    let source = 'public-api';
    let includesPrivate = false;

    if (token) {
      const from = `${year}-01-01T00:00:00Z`;
      const to = `${year}-12-31T23:59:59Z`;
      const query = `
        query($login: String!, $from: DateTime!, $to: DateTime!) {
          user(login: $login) {
            contributionsCollection(from: $from, to: $to) {
              restrictedContributionsCount
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    date
                    contributionCount
                    contributionLevel
                  }
                }
              }
            }
          }
        }
      `;

      const ghRes = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables: { login: username, from, to } }),
      });

      if (ghRes.ok) {
        const json = await ghRes.json();
        const collection = json?.data?.user?.contributionsCollection;
        const calendar = collection?.contributionCalendar;
        if (calendar) {
          const levelMap = {
            NONE: 0,
            FIRST_QUARTILE: 1,
            SECOND_QUARTILE: 2,
            THIRD_QUARTILE: 3,
            FOURTH_QUARTILE: 4,
          };
          contributions = calendar.weeks.flatMap((week) =>
            week.contributionDays.map((day) => ({
              date: day.date,
              count: day.contributionCount,
              level: levelMap[day.contributionLevel] ?? 0,
            }))
          );
          total = calendar.totalContributions;
          includesPrivate = true;
          source = 'github-graphql';
        }
      }
    }

    if (contributions.length === 0) {
      const publicRes = await fetch(
        `https://github-contributions-api.jogruber.de/v4/${username}?y=${year}`
      );
      if (publicRes.ok) {
        const publicJson = await publicRes.json();
        contributions = publicJson.contributions || [];
        total =
          publicJson?.total?.[year] ??
          contributions.reduce((sum, d) => sum + (d.count || 0), 0);
      }
    }

    // Fetch repos & recent events in parallel (include private events when GITHUB_TOKEN is set)
    const eventsEndpoint = token
      ? `https://api.github.com/users/${username}/events?per_page=15`
      : `https://api.github.com/users/${username}/events/public?per_page=15`;

    const [reposRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`, { headers }),
      fetch(eventsEndpoint, { headers }),
    ]);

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
        if (r.language) {
          langCounts[r.language] = (langCounts[r.language] || 0) + 1;
        }
      }
      const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
      topLanguages = Object.entries(langCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, count]) => ({
          name,
          count,
          percent: Math.round((count / totalLangRepos) * 100),
        }));
    }

    let recentActivity = [];
    if (eventsRes.ok) {
      const rawEvents = await eventsRes.json();
      recentActivity = (Array.isArray(rawEvents) ? rawEvents : [])
        .filter((e) => e.type === 'PushEvent' || e.type === 'CreateEvent' || e.type === 'PullRequestEvent')
        .slice(0, 5)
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

    return res.status(200).json({
      username,
      year,
      total,
      contributions,
      repos,
      topLanguages,
      recentActivity,
      includesPrivate,
      source,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
