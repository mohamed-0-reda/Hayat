const { rateLimited, clientIp, toE164, twilioEnv, twilioPost, json, readBody } = require('./_otp');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { error: 'method_not_allowed' });
  const { phone } = await readBody(req);
  const to = toE164(phone);
  if (!to) return json(res, 400, { error: 'invalid_phone' });
  // Max 3 sends / 10 min per number, 10 / 10 min per IP (Twilio also rate-limits).
  if (rateLimited('send:' + to, 3, 10 * 60e3) || rateLimited('ip:' + clientIp(req), 10, 10 * 60e3))
    return json(res, 429, { error: 'rate_limited' });
  const env = twilioEnv();
  if (!env) return json(res, 200, { ok: true, demo: true }); // keys not configured yet
  const r = await twilioPost(env, 'Verifications', { To: to, Channel: 'sms', Locale: 'ar' });
  if (!r.ok) return json(res, r.status === 429 ? 429 : 502, { error: 'send_failed', code: r.data?.code || null });
  return json(res, 200, { ok: true, demo: false, status: r.data.status });
};
