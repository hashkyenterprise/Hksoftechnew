// HK Softech lead form handler (Cloudflare Worker on route hksoftech.com/api/*).
// 1. Validates the contact form, blocks spam (honeypot + Cloudflare Turnstile + per-IP limit).
// 2. Saves every lead in KV (binding LEADS) first, so nothing is lost if email fails.
// 3. Emails the lead to LEAD_TO through the Hostinger Mail API (secret HMAIL_TOKEN, var MAILBOX_ID).
// Secrets: TURNSTILE_SECRET, HMAIL_TOKEN, ADMIN_KEY. Vars: LEAD_TO, MAILBOX_ID.
// The destination address lives only here, never in the site's HTML.

const MAIL_API = 'https://api.mail.hostinger.com/api/v1';
const MAX_PER_HOUR = 5;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

const clean = (v, max) => String(v ?? '').replace(/\r/g, '').trim().slice(0, max);
const EMAIL_RE = /^[^\s@<>()"',;]+@[^\s@<>()"',;]+\.[a-z]{2,}$/i;

async function readForm(request) {
  const type = request.headers.get('content-type') || '';
  if (type.includes('application/json')) return [await request.json(), true];
  const fd = await request.formData();
  return [Object.fromEntries(fd.entries()), false];
}

async function verifyTurnstile(env, token, ip) {
  if (!token) return { ok: false, codes: ['missing-token'] };
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const d = await r.json();
  return { ok: d.success === true, codes: d['error-codes'] || [], hostname: d.hostname || '' };
}

async function sendLeadEmail(env, lead) {
  if (!env.HMAIL_TOKEN || !env.MAILBOX_ID) return { sent: false, reason: 'email not configured' };
  const subject = `${lead.unverified ? '[Unverified] ' : ''}New lead: ${lead.service} - ${lead.company || lead.name}`;
  const text = [
    'New enquiry from hksoftech.com',
    '',
    `Name:     ${lead.name}`,
    `Email:    ${lead.email}`,
    `Company:  ${lead.company || '-'}`,
    `Service:  ${lead.service}`,
    `Page:     ${lead.page || '-'}`,
    `Country:  ${lead.country || '-'}`,
    `Received: ${lead.at} (UTC)`,
    '',
    'Message:',
    lead.message,
    '',
    `Reply to the lead at: ${lead.email}`,
  ].join('\n');
  // The Mail API has no Reply-To field, so the email carries a one-click "Reply to" link instead.
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const replyHref = `mailto:${encodeURIComponent(lead.email)}?subject=${encodeURIComponent('Re: your enquiry to HK Softech')}`;
  const row = (k, v) => `<tr><td style="padding:4px 12px 4px 0;color:#5B6B85">${k}</td><td style="padding:4px 0"><strong>${esc(v || '-')}</strong></td></tr>`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0A1B3D">
<p style="font-size:18px"><strong>New enquiry from hksoftech.com</strong></p>
<table>${row('Name', lead.name)}${row('Email', lead.email)}${row('Company', lead.company)}${row('Service', lead.service)}${row('Page', lead.page)}${row('Country', lead.country)}${row('Received', lead.at + ' UTC')}</table>
<p style="margin-top:16px"><strong>Message</strong></p>
<p style="white-space:pre-wrap;background:#F3F6FB;padding:12px;border-radius:6px">${esc(lead.message)}</p>
<p><a href="${replyHref}" style="display:inline-block;background:#0B5CFF;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none">Reply to ${esc(lead.name)}</a></p>
</div>`;
  const payload = { to: [env.LEAD_TO], displayName: 'HK Softech website', subject, text, html };
  const r = await fetch(`${MAIL_API}/mailboxes/${env.MAILBOX_ID}/send`, {
    method: 'POST',
    headers: { authorization: `Bearer ${env.HMAIL_TOKEN}`, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const detail = (await r.text()).slice(0, 500);
  return { sent: r.ok, status: r.status, detail };
}

async function handleLead(request, env, ctx) {
  const ip = request.headers.get('cf-connecting-ip') || '';
  let data, isJson;
  try { [data, isJson] = await readForm(request); } catch { return json({ ok: false, error: 'Bad request' }, 400); }
  const done = (ok, error, status) =>
    isJson ? json(ok ? { ok: true } : { ok: false, error }, status || (ok ? 200 : 400))
           : Response.redirect(new URL(ok ? '/thank-you/' : '/contact/?error=1', request.url).href, 303);

  // Honeypot: real people never see or fill this field. Pretend success to bots.
  if (clean(data.website, 200)) return done(true);

  const lead = {
    name: clean(data.name, 120),
    email: clean(data.email, 200),
    company: clean(data.company, 160),
    service: clean(data.service, 100) || 'Not sure yet',
    message: clean(data.message, 5000),
    page: clean(data.page, 300),
    country: request.cf?.country || '',
    at: new Date().toISOString(),
  };
  if (!lead.name || !EMAIL_RE.test(lead.email) || lead.message.length < 5)
    return done(false, 'Please add your name, a valid email and a short message.');

  const ts = await verifyTurnstile(env, clean(data['cf-turnstile-response'], 4096), ip);
  if (!ts.ok) {
    // Keep a short log of failed checks (7 days) to diagnose real visitors being blocked.
    ctx.waitUntil(env.LEADS.put(`fail:${lead.at}`, JSON.stringify({ codes: ts.codes, hostname: ts.hostname, ua: (request.headers.get('user-agent') || '').slice(0, 200), country: lead.country }), { expirationTtl: 604800 }));
    // Don't lose a real lead because the check could not run (blocked script, old browser, flaky network).
    // Accept it as "unverified" only if it looks human: form open 4+ seconds and at most 2 links.
    const elapsed = parseInt(clean(data.t, 12), 10) || 0;
    const links = (lead.message.match(/https?:\/\//gi) || []).length;
    if (elapsed < 4000 || links > 2) return done(false, 'The spam check did not pass. Please try again in a moment.', 403);
    lead.unverified = true;
  }

  // Per-IP limit (best effort): at most MAX_PER_HOUR submissions an hour.
  const rlKey = `rl:${ip}:${lead.at.slice(0, 13)}`;
  const count = parseInt((await env.LEADS.get(rlKey)) || '0', 10);
  if (count >= MAX_PER_HOUR) return done(false, 'Too many messages. Please try again later.', 429);
  ctx.waitUntil(env.LEADS.put(rlKey, String(count + 1), { expirationTtl: 3700 }));

  const id = `lead:${lead.at}:${crypto.randomUUID().slice(0, 8)}`;
  await env.LEADS.put(id, JSON.stringify(lead), { metadata: { email: lead.email, service: lead.service } });

  let mail;
  try { mail = await sendLeadEmail(env, lead); } catch (e) { mail = { sent: false, reason: String(e) }; }
  ctx.waitUntil(env.LEADS.put(id, JSON.stringify({ ...lead, mail }), { metadata: { email: lead.email, service: lead.service, sent: !!mail.sent } }));
  return done(true);
}

// Owner-only tools, protected by ADMIN_KEY: list saved leads, send a test lead.
async function handleAdmin(url, env) {
  if (!env.ADMIN_KEY || url.searchParams.get('key') !== env.ADMIN_KEY) return json({ error: 'not found' }, 404);
  const action = url.searchParams.get('action');
  if (action === 'leads') {
    const list = await env.LEADS.list({ prefix: 'lead:' });
    const items = await Promise.all(list.keys.slice(-50).map(async (k) => ({ id: k.name, ...JSON.parse(await env.LEADS.get(k.name)) })));
    return json(items);
  }
  if (action === 'test') {
    const lead = {
      name: 'Website test', email: url.searchParams.get('reply') || env.LEAD_TO, company: 'HK Softech (test)',
      service: 'Test submission', message: 'This is a test lead sent by Claude to check the website contact form works. No action needed.',
      page: '/contact/', country: '-', at: new Date().toISOString(),
    };
    return json(await sendLeadEmail(env, lead));
  }
  if (action === 'mailspec') {
    const spec = await (await fetch('https://api.mail.hostinger.com/openapi/openapi.json')).json();
    const op = spec.paths?.['/api/v1/mailboxes/{mailboxResourceId}/send'];
    const refs = JSON.stringify(op).match(/#\/components\/schemas\/[\w.]+/g) || [];
    const schemas = {};
    const grab = (ref) => { const n = ref.split('/').pop(); if (schemas[n]) return; schemas[n] = spec.components.schemas[n]; (JSON.stringify(schemas[n]).match(/#\/components\/schemas\/[\w.]+/g) || []).forEach(grab); };
    refs.forEach(grab);
    return json({ op, schemas });
  }
  if (action === 'me' && env.HMAIL_TOKEN) {
    const r = await fetch(`${MAIL_API}/me`, { headers: { authorization: `Bearer ${env.HMAIL_TOKEN}` } });
    return new Response(await r.text(), { status: r.status, headers: { 'content-type': 'application/json' } });
  }
  return json({ error: 'unknown action' }, 400);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/lead' && request.method === 'POST') return handleLead(request, env, ctx);
    if (url.pathname === '/api/admin' && request.method === 'GET') return handleAdmin(url, env);
    return json({ error: 'not found' }, 404);
  },
};
