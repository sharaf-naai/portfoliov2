// Run with Node 24+ from the project root. No network or credentials required.
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
registerHooks({
  resolve(name, context, next) {
    return next(name.startsWith("@/lib/") ? new URL("../"+name.slice(2)+".ts", import.meta.url).href : name, context);
  },
});
const { POST } = await import("../app/api/inquiry/route.ts");
const { studio } = await import("../lib/content.ts");
const data = { name: "Test", email: "test@example.org", project: "A website" };
const send = (body = data) => POST(new Request("http://localhost/api/inquiry", {
  method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
}));
delete process.env.RESEND_API_KEY;
delete process.env.VERCEL;
let result;
const requests = [];
globalThis.fetch = async (url, options) => {
  requests.push({ url, ...options });
  return result;
};
for (const bad of [{name:" "},{name: 1},{email:"a@b"},{email:"x@y.z\nBcc:other@example.org"},{project:" "},{website:"spam"}]) {
  assert.equal((await send({...data,...bad})).status, 422);
}
assert.equal((await send({project:"x".repeat(33000)})).status, 413);
assert.equal((await send()).status, 503);
assert.equal(requests.length,0);
process.env.RESEND_API_KEY = "test-only";
process.env.INQUIRY_FROM = "test@example.org";
for (result of [Response.json({}, {status: 403}), Response.json({}), Response.json({id:""})]) {
  assert.equal((await send()).status,502);
}
result = Response.json({id:"test-id"});
assert.deepEqual(await (await send()).json(), {accepted:true});
const mail = JSON.parse(requests.at(-1).body);
assert.equal(mail.reply_to, data.email);
assert.deepEqual(mail.to, [studio.email]);
assert.equal(new Set(requests.map(r=>r.headers["Idempotency-Key"])).size,1);
for (let i=0;i<30;i++) await send({});
assert.equal((await send()).status,429);
