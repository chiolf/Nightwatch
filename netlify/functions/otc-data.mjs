export default async (request) => {
  const headers = {
    "content-type": "application/json",
    "cache-control": "no-store"
  };

  const send = (data, status = 200) =>
    new Response(JSON.stringify(data), { status, headers });

  if (request.method !== "GET") {
    return send({ error: "Method not allowed." }, 405);
  }

  const key = process.env.OTCHARTS_API_KEY;

  if (!key) {
    return send({ error: "OTCharts API key is not configured." }, 503);
  }

  const url = new URL(request.url);
  const resource = url.searchParams.get("resource");

  let endpoint;
  const params = new URLSearchParams({ venue: "otc" });

  if (resource === "symbols") {
    endpoint = "symbols";
  } else if (resource === "candles") {
    const symbol = url.searchParams.get("symbol") || "";
    const tf = Number(url.searchParams.get("tf") || 5);
    const limit = Number(url.searchParams.get("limit") || 12);

    if (!/^[A-Za-z0-9#._-]+$/.test(symbol)) {
      return send({ error: "Invalid symbol." }, 400);
    }

    if (tf !== 5 || !Number.isInteger(limit) || limit < 1 || limit > 200) {
      return send({ error: "Invalid timeframe or candle limit." }, 400);
    }

    endpoint = "candles";
    params.set("symbol", symbol);
    params.set("tf", String(tf));
    params.set("limit", String(limit));
  } else {
    return send({ error: "Unknown resource." }, 400);
  }

  try {
    const response = await fetch(
      `https://otcharts.com/v1/${endpoint}?${params.toString()}`,
      {
        headers: {
          Authorization: `Bearer ${key}`,
          Accept: "application/json"
        },
        signal: AbortSignal.timeout(15000)
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return send({
        error: data.error || `OTCharts returned HTTP ${response.status}.`,
        upstreamStatus: response.status
      }, response.status);
    }

    return send(data);
  } catch (error) {
    return send({
      error: "Could not reach OTCharts: " + error.message
    }, 502);
  }
};
