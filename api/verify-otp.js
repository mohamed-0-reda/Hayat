const { rateLimited, clientIp, toE164, twilioEnv, twilioPost, json, readBody } = require('./_otp');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { error: 'method_not_allowed' });
  const { phone, code } = await readBody(req);
  const to = toE164(phone);
  if (!to || !/^\d{4,10}$/.test(String(code || ''))) return json(res, 400, { error: 'invalid_input' });
  if (rateLimited('verify:' + to, 5, 10 * 60e3) || rateLimited('vip:' + clientIp(req), 20, 10 * 60e3))
    return json(res, 429, { error: 'rate_limited' });
  const env = twilioEnv();
  if (!env) return json(res, 200, { ok: false, demo: true }); // frontend checks demo code locally
  const r = await twilioPost(env, 'VerificationCheck', { To: to, Code: String(code) });
  if (!r.ok) return json(res, 502, { error: 'verify_failed', code: r.data?.code || null });
  return json(res, 200, { ok: r.data.status === 'approved', demo: false, status: r.data.status });
};
