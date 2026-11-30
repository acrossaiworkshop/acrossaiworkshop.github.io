const scenarios = new Set(["meeting", "power", "culture", "expertise", "opinions"]);
const choices = new Set(["original", "first", "second"]);
const voterFormat = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

function tally(db, scenario, voter) {
  return db.prepare(`
    SELECT COUNT(CASE WHEN choice = 'original' THEN 1 END) AS original,
           COUNT(CASE WHEN choice = 'first' THEN 1 END) AS first,
           COUNT(CASE WHEN choice = 'second' THEN 1 END) AS second,
           MAX(CASE WHEN voter = ? THEN choice END) AS choice
    FROM votes WHERE scenario = ?
  `).bind(voter, scenario);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");
    const headers = {
      "Cache-Control": "no-store",
      "Vary": "Origin",
      "X-Content-Type-Options": "nosniff",
    };
    if (origin && origin === env.SITE_ORIGIN) headers["Access-Control-Allow-Origin"] = origin;

    const json = (body, status = 200) => Response.json(body, { status, headers });

    if (url.pathname !== "/votes") return json({ error: "Not found" }, 404);
    if (origin && origin !== env.SITE_ORIGIN) return json({ error: "Origin not allowed" }, 403);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          ...headers,
          "Access-Control-Allow-Methods": "GET, PUT",
          "Access-Control-Allow-Headers": "Content-Type, X-Lab-Voter",
        },
      });
    }
    if (request.method !== "GET" && request.method !== "PUT") {
      return json({ error: "Method not allowed" }, 405);
    }

    const scenario = url.searchParams.get("scenario");
    const voter = request.headers.get("X-Lab-Voter");
    if (!scenarios.has(scenario) || (voter && !voterFormat.test(voter))) {
      return json({ error: "Invalid scenario or browser ID" }, 400);
    }

    try {
      const read = tally(env.DB, scenario, voter);
      let result;
      if (request.method === "GET") {
        result = await read.first();
      } else {
        if (!origin || !voter) return json({ error: "Missing origin or browser ID" }, 400);
        const data = await request.json().catch(() => null);
        if (!choices.has(data?.choice)) return json({ error: "Invalid choice" }, 400);

        const write = env.DB.prepare(`
          INSERT INTO votes (scenario, voter, choice) VALUES (?, ?, ?)
          ON CONFLICT (scenario, voter) DO UPDATE SET choice = excluded.choice
        `).bind(scenario, voter, data.choice);
        const [, snapshot] = await env.DB.batch([write, read]);
        [result] = snapshot.results;
      }
      const { choice, ...counts } = result;
      return json({ counts, choice });
    } catch {
      return json({ error: "Voting is temporarily unavailable" }, 503);
    }
  },
};
