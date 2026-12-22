// Shared helpers for Hayat OTP serverless functions. Secrets live ONLY in
// Vercel env vars (server-side); nothing here is shipped to the browser.
const hits = new Map(); // best-effort in-memory rate limit (per warm instance)
function rateLimited(key, max, windowMs) {
  const now = Date.now();
  const arr = (hits.get(key) || []).filter(t => now - t < windowMs);
  if (arr.length >= max) { hits.set(key, arr); return true; }
  arr.push(now); hits.set(key, arr);
  if (hits.size > 5000) hits.clear();
  return false;
}
function clientIp(req) {
  return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';
}
// Egyptian mobile 01xxxxxxxxx -> E.164 +20xxxxxxxxxx ; also accept +20 / 20 forms.
function toE164(phone) {
  const d = String(phone || '').replace(/[^\d+]/g, '');
  if (/^01\d{9}$/.test(d)) return '+20' + d.slice(1);
  if (/^\+201\d{9}$/.test(d)) return d;
  if (/^201\d{9}$/.test(d)) return '+' + d;
  return null;
}
function twilioEnv() {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const service = process.env.TWILIO_VERIFY_SERVICE_SID;
  return sid && token && service ? { sid, token, service } : null;
}
async function twilioPost(env, path, params) {
  const res = await fetch(`https://verify.twilio.com/v2/Services/${env.service}/${path}`, {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${env.sid}:${env.token}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams(params).toString(),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}
function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}
async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  let raw = '';
  for await (const chunk of req) raw += chunk;
  try { return JSON.parse(raw || '{}'); } catch { return {}; }
}
module.exports = { rateLimited, clientIp, toE164, twilioEnv, twilioPost, json, readBody };
