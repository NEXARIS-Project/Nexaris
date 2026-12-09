import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { TelegramNotificationsService } from "./telegram-notifications.service.js";

const service = new TelegramNotificationsService();
const originalToken = process.env.TELEGRAM_BOT_TOKEN;
const originalChatId = process.env.TELEGRAM_CHAT_ID;
const originalFetch = globalThis.fetch;

afterEach(() => {
  if (originalToken === undefined) delete process.env.TELEGRAM_BOT_TOKEN;
  else process.env.TELEGRAM_BOT_TOKEN = originalToken;
  if (originalChatId === undefined) delete process.env.TELEGRAM_CHAT_ID;
  else process.env.TELEGRAM_CHAT_ID = originalChatId;
  globalThis.fetch = originalFetch;
});

test("skips delivery when Telegram credentials are not configured", async () => {
  delete process.env.TELEGRAM_BOT_TOKEN;
  delete process.env.TELEGRAM_CHAT_ID;
  let calls = 0;
  globalThis.fetch = (async () => {
    calls++;
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }) as typeof fetch;

  await service.sendNewEnquiry({
    id: "test-id",
    name: "Alex",
    email: "alex@example.test",
    phone: "+57 300 123 4567",
    projectType: "WEBSITE",
    description: "A sufficiently detailed project request for testing.",
    createdAt: new Date("2026-12-03T12:00:00.000Z"),
  });
  assert.equal(calls, 0);
});

test("sends a private-group message with escaped customer input", async () => {
  process.env.TELEGRAM_BOT_TOKEN = "test-token";
  process.env.TELEGRAM_CHAT_ID = "-1001234567890";
  let requestUrl = "";
  let requestBody: Record<string, unknown> = {};
  globalThis.fetch = (async (input, init) => {
    requestUrl = String(input);
    requestBody = JSON.parse(String(init?.body)) as Record<string, unknown>;
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }) as typeof fetch;

  await service.sendNewEnquiry({
    id: "test-id",
    name: "Alex <script>",
    email: "alex@example.test",
    phone: "+1 415 555 0132",
    projectType: "WEBSITE",
    budget: "2K_5K",
    description: "We need a site & a booking flow.",
    createdAt: new Date("2026-12-03T12:00:00.000Z"),
  });

  assert.equal(
    requestUrl,
    "https://api.telegram.org/bottest-token/sendMessage",
  );
  assert.equal(requestBody.chat_id, "-1001234567890");
  assert.equal(requestBody.parse_mode, "HTML");
  assert.match(String(requestBody.text), /Alex &lt;script&gt;/u);
  assert.match(String(requestBody.text), /\+1 415 555 0132/u);
  assert.match(String(requestBody.text), /Sitio web o landing page/u);
  assert.match(String(requestBody.text), /USD 2\.000 – 5\.000/u);
  assert.match(String(requestBody.text), /site &amp; a booking flow/u);
  assert.match(String(requestBody.text), /QUÉ ESTÁ BUSCANDO/u);
  assert.match(String(requestBody.text), /precio manualmente/u);
  assert.match(String(requestBody.text), /3 de diciembre de 2026/u);
  assert.doesNotMatch(String(requestBody.text), /<script>/u);
});
