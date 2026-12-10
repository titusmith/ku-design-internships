// KU design boards inbox (Cloudflare Worker).
//
// Two ways in, one place out:
//   • Email to submit@kansas.design (and jobs@ / events@) arrives through Cloudflare
//     Email Routing → email() below → the raw message is saved as inbox/<date>/<id>.eml
//   • The "Submit a posting" form on jobs.kansas.design and comps.kansas.design
//     POSTs to https://inbox.kansas.design/submit → saved as inbox/<date>/<id>.json
//
// Files land in the private GitHub repo named in REPO (default titusmith/ku-board-inbox).
// A scheduled Claude run reads them, turns them into Suggested drafts on the right
// board, and moves each file to processed/. Nothing here publishes anything.
//
// Settings (Workers → ku-board-inbox → Settings → Variables and secrets):
//   GITHUB_TOKEN  (secret)  fine-grained token: this one repo, Contents read & write
//   REPO          (text)    optional, owner/name

const ALLOWED_ORIGINS = [
  "https://jobs.kansas.design",
  "https://comps.kansas.design",
  "https://kansas.design",
  "https://www.kansas.design",
  "https://titusmith.github.io",
];
const MAX_EMAIL_BYTES = 20 * 1024 * 1024; // GitHub's contents API is happiest well under its limits
const MAX_FIELD = 8000;

export default {
  async email(message, env, ctx) {
    const id = newId();
    const raw = await new Response(message.raw).arrayBuffer();
    const meta = {
      via: "email",
      received_at: new Date().toISOString(),
      to: message.to,
      from: message.from,
      subject: message.headers.get("subject") || "",
      size: raw.byteLength,
    };
    let bytes = new Uint8Array(raw);
    let ext = "eml";
    if (raw.byteLength > MAX_EMAIL_BYTES) {
      // Too big to store whole (usually huge attachments): keep the headers and a note.
      const head = new TextDecoder().decode(bytes.slice(0, 200000));
      bytes = new TextEncoder().encode(JSON.stringify({ ...meta, truncated: true, note: "Email was over 20 MB, so only the start was kept.", start: head }));
      ext = "json";
    }
    const ok = await save(env, `inbox/${today()}/${id}.${ext}`, bytes, `Email from ${meta.from}: ${meta.subject}`.slice(0, 200));
    if (!ok) {
      // Ask the sending server to retry later rather than silently losing the submission.
      message.setReject("Temporary problem saving your message. Please try again later.");
    }
  },

  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get("origin") || "";
    const cors = corsHeaders(origin);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    if (url.pathname === "/submit" && request.method === "POST") {
      let body;
      try { body = await request.json(); } catch { return json({ ok: false, error: "Couldn't read the form." }, 400, cors); }

      // Honeypot: real people never fill the hidden "website" field.
      if (body.website) return json({ ok: true }, 200, cors);

      const f = {};
      for (const k of ["kind", "title", "org", "link", "deadline", "details", "name", "email", "board", "intro_ok", "connection"]) {
        f[k] = typeof body[k] === "string" ? body[k].trim().slice(0, MAX_FIELD) : "";
      }
      if (!f.link && !f.details) return json({ ok: false, error: "Add a link or some details about the posting." }, 400, cors);
      if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return json({ ok: false, error: "That email address doesn't look right." }, 400, cors);

      // Light throttle: one submission per IP every 20 seconds.
      const ip = request.headers.get("cf-connecting-ip") || "";
      const key = new Request("https://throttle.invalid/" + encodeURIComponent(ip));
      if (ip && (await caches.default.match(key))) return json({ ok: false, error: "Thanks! Give it a few seconds before sending another." }, 429, cors);
      if (ip) ctx.waitUntil(caches.default.put(key, new Response("1", { headers: { "cache-control": "max-age=20" } })));

      const rec = {
        via: "form",
        received_at: new Date().toISOString(),
        page: origin || request.headers.get("referer") || "",
        country: request.cf && request.cf.country,
        ...f,
      };
      const ok = await save(env, `inbox/${today()}/${newId()}.json`, new TextEncoder().encode(JSON.stringify(rec, null, 1)),
        `Form: ${f.org || ""} ${f.title || f.link}`.trim().slice(0, 200));
      return ok ? json({ ok: true }, 200, cors) : json({ ok: false, error: "Something went wrong on our end. Please email submit@kansas.design instead." }, 502, cors);
    }

    return new Response("KU design boards inbox. Send postings to submit@kansas.design.", { headers: { "content-type": "text/plain; charset=utf-8", ...cors } });
  },
};

async function save(env, path, bytes, msg) {
  if (!env.GITHUB_TOKEN) { console.log("GITHUB_TOKEN is not set"); return false; }
  const repo = env.REPO || "titusmith/ku-board-inbox";
  const res = await fetch(`https://api.github.com/repos/${repo}/contents/${path}`, {
    method: "PUT",
    headers: {
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      accept: "application/vnd.github+json",
      "user-agent": "ku-board-inbox-worker",
      "x-github-api-version": "2022-11-28",
    },
    body: JSON.stringify({ message: msg || "New submission", content: b64(bytes) }),
  });
  if (!res.ok) console.log("GitHub save failed", res.status, res.statusText, "server=" + res.headers.get("server"), "gh-req=" + res.headers.get("x-github-request-id"), "ct=" + res.headers.get("content-type"), (await res.text()).slice(0, 300));
  return res.ok;
}

function b64(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
function today() { return new Date().toISOString().slice(0, 10); }
function newId() { return new Date().toISOString().replace(/[-:.TZ]/g, "").slice(0, 14) + "-" + crypto.randomUUID().slice(0, 8); }
function corsHeaders(origin) {
  const ok = ALLOWED_ORIGINS.includes(origin);
  return ok ? { "access-control-allow-origin": origin, "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type", vary: "origin" } : {};
}
function json(obj, status, headers) {
  return new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json", ...headers } });
}
