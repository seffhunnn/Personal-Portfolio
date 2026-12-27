import { NextResponse } from "next/server";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubActivityPayload {
  username: string;
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  last28Days: ContributionDay[];
  weeks: ContributionDay[][];
  fetchedAt: string;
}

interface GraphQLDay {
  date: string;
  contributionCount: number;
  weekday: number;
}

interface GraphQLWeek {
  contributionDays: GraphQLDay[];
}

interface GraphQLResponse {
  data?: {
    user?: {
      login: string;
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: GraphQLWeek[];
        };
      };
    } | null;
  };
  errors?: Array<{ message: string; type?: string }>;
}

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour server-side cache
const cache = new Map<string, { data: GitHubActivityPayload; expiresAt: number }>();

const CONTRIBUTIONS_QUERY = `
  query($username: String!) {
    user(login: $username) {
      login
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              weekday
            }
          }
        }
      }
    }
  }
`;

function toLevel(count: number, maxCount: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  const ratio = count / Math.max(maxCount, 1);
  if (ratio <= 0.2) return 1;
  if (ratio <= 0.45) return 2;
  if (ratio <= 0.72) return 3;
  return 4;
}

function computeStreaks(days: ContributionDay[]): {
  currentStreak: number;
  longestStreak: number;
} {
  let longest = 0;
  let running = 0;

  for (const day of days) {
    if (day.count > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }

  // Current streak walks backwards from the latest day.
  // If today has 0 contributions, start checking from yesterday.
  let current = 0;
  let idx = days.length - 1;
  if (idx >= 0 && days[idx].count === 0) {
    idx -= 1;
  }
  while (idx >= 0 && days[idx].count > 0) {
    current += 1;
    idx -= 1;
  }

  return { currentStreak: current, longestStreak: longest };
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN?.trim();
  const username = process.env.GITHUB_USERNAME?.trim();

  if (!token || !username) {
    return NextResponse.json(
      {
        error: "GitHub activity is not configured yet.",
        code: "NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const cacheKey = username.toLowerCase();
  const cached = cache.get(cacheKey);
  if (cached && Date.now() < cached.expiresAt) {
    return NextResponse.json(cached.data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        "X-Cache": "HIT",
      },
    });
  }

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "mohd-saif-portfolio",
      },
      body: JSON.stringify({
        query: CONTRIBUTIONS_QUERY,
        variables: { username },
      }),
      cache: "no-store",
    });

    if (response.status === 401) {
      return NextResponse.json(
        {
          error: "Invalid GitHub token. Please check GITHUB_TOKEN in .env.local.",
          code: "UNAUTHORIZED",
        },
        { status: 401 }
      );
    }

    if (response.status === 403 || response.status === 429) {
      return NextResponse.json(
        {
          error: "GitHub API rate limit reached. Please try again shortly.",
          code: "RATE_LIMITED",
        },
        { status: 429 }
      );
    }

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "Unable to reach the GitHub API right now.",
          code: "UPSTREAM_ERROR",
        },
        { status: 502 }
      );
    }

    const json = (await response.json()) as GraphQLResponse;

    if (json.errors?.length) {
      const notFound = json.errors.some((e) => e.type === "NOT_FOUND");
      return NextResponse.json(
        {
          error: notFound
            ? `GitHub user "${username}" was not found.`
            : "GitHub returned an error while fetching contributions.",
          code: notFound ? "NOT_FOUND" : "GRAPHQL_ERROR",
        },
        { status: notFound ? 404 : 502 }
      );
    }

    const user = json.data?.user;
    if (!user) {
      return NextResponse.json(
        {
          error: `GitHub user "${username}" was not found.`,
          code: "NOT_FOUND",
        },
        { status: 404 }
      );
    }

    const calendar = user.contributionsCollection.contributionCalendar;
    const allRawDays = calendar.weeks.flatMap((w) => w.contributionDays);
    const maxCount = allRawDays.reduce(
      (max, d) => (d.contributionCount > max ? d.contributionCount : max),
      0
    );

    const normalizedAllDays: ContributionDay[] = allRawDays
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((d) => ({
        date: d.date,
        count: d.contributionCount,
        level: toLevel(d.contributionCount, maxCount),
      }));

    const { currentStreak, longestStreak } = computeStreaks(normalizedAllDays);
    const last28Days = normalizedAllDays.slice(-28);

    // Keep the most recent 26 weeks (6 months) so heatmap stays crisp & balanced
    const weeks: ContributionDay[][] = calendar.weeks
      .slice(-26)
      .map((week) =>
        week.contributionDays.map((d) => ({
          date: d.date,
          count: d.contributionCount,
          level: toLevel(d.contributionCount, maxCount),
        }))
      );

    const payload: GitHubActivityPayload = {
      username: user.login,
      totalContributions: calendar.totalContributions,
      currentStreak,
      longestStreak,
      last28Days,
      weeks,
      fetchedAt: new Date().toISOString(),
    };

    cache.set(cacheKey, { data: payload, expiresAt: Date.now() + CACHE_TTL_MS });

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        "X-Cache": "MISS",
      },
    });
  } catch {
    return NextResponse.json(
      {
        error: "Failed to fetch GitHub activity data.",
        code: "NETWORK_ERROR",
      },
      { status: 500 }
    );
  }
}
