export default async () => {
  const key = process.env.OTCHARTS_API_KEY;

  return new Response(JSON.stringify({
    configured: Boolean(key),
    message: key
      ? "API key detected. API integration still needs verification."
      : "Backend deployed. API key not configured."
  }), {
    headers: { "content-type": "application/json" }
  });
};
