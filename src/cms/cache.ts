// Only anonymous REST responses are eligible. Never store admin queries.
const prefix = "portfolio-public-v1:";
export function clearPublicCache() {
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(prefix)) localStorage.removeItem(key);
    }
  } catch {
    /* Browser storage may be disabled. */
  }
}

export async function readPublic(
  endpoint: string,
  apiKey: string,
  signal: AbortSignal,
  bypass = false,
) {
  const cacheKey = prefix + endpoint;
  if (!bypass) {
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
      if (cached?.expires > Date.now() && Array.isArray(cached.rows))
        return cached.rows;
    } catch {
      /* Continue with the network request. */
    }
  }
  const response = await fetch(endpoint, {
    headers: { apikey: apiKey },
    signal,
  });
  if (!response.ok) throw Error(String(response.status));
  const rows = await response.json();
  if (!Array.isArray(rows)) throw Error("Invalid portfolio response");
  if (!bypass && !signal.aborted) {
    try {
      localStorage.setItem(
        cacheKey,
        JSON.stringify({ expires: Date.now() + 300000, rows }),
      );
    } catch {
      /* Cache is optional. */
    }
  }
  return rows;
}
