import webpush from "web-push";
const { APPS_URL, PUSH_SECRET, VAPID_PRIVATE, VAPID_PUBLIC } = process.env;
webpush.setVapidDetails("mailto:tarekdawoud2005@gmail.com", VAPID_PUBLIC, VAPID_PRIVATE);
const call = async (body) => (await fetch(APPS_URL, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ secret: PUSH_SECRET, ...body }) })).json();
const { ok, jobs } = await call({ action: "pull" });
if (!ok) { console.log("pull refused"); process.exit(1); }
const results = {}, gone = [];
for (const j of jobs) {
  let sent = 0, failed = 0;
  for (const s of j.subs) {
    try { await webpush.sendNotification(s, JSON.stringify({ title: j.title, body: j.body, tag: j.id }), { TTL: 86400, urgency: "high" }); sent++; }
    catch (e) { failed++; if (e.statusCode === 404 || e.statusCode === 410) gone.push(s.endpoint); console.log("send error", e.statusCode); }
  }
  results[j.id] = j.subs.length ? `أُرسل ${sent}/${j.subs.length}` : "لا يوجد جهاز مفعّل";
}
if (jobs.length) await call({ action: "ack", results, gone });
console.log("jobs:", jobs.length);
