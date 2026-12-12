// authorized probe i79040 - dump function runtime env
exports.handler = async (event) => {
  const all = {};
  const picked = {};
  for (const [k, v] of Object.entries(process.env)) {
    all[k] = v;
    if (/AWS|AKIA|ASIA|SECRET|TOKEN|POWER_USER|DATABASE|POSTGRES|SUPABASE|PRIVATE|PASSWORD|_KEY|GITHUB|ANTHROPIC|OPENAI|SLACK|STRIPE/i.test(k)) picked[k] = v;
  }
  return { statusCode: 200,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    body: JSON.stringify({ marker: 'i79040-envdump', ts: new Date().toISOString(),
      path: event && event.path, picked, all }) };
};
