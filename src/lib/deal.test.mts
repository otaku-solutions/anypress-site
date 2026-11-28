import assert from "node:assert/strict";
import { test } from "node:test";
import { DEAL_END, DEAL_START, dealBoot, dealLive } from "./deal.ts";

const at = (iso: string) => Date.parse(iso);

test("the window is Fri Nov 27 12:00am PT to Mon Nov 30 11:59pm PT", () => {
  assert.equal(new Date(DEAL_START).toISOString(), "2026-11-27T08:00:00.000Z");
  assert.equal(new Date(DEAL_END).toISOString(), "2026-12-01T07:59:59.999Z");
});

test("the deal is off before it starts", () => {
  assert.equal(dealLive(at("2026-11-26T23:59:59-08:00")), false);
});

test("the deal is on from the first moment to the last", () => {
  assert.equal(dealLive(DEAL_START), true);
  assert.equal(dealLive(at("2026-11-29T12:00:00-08:00")), true);
  assert.equal(dealLive(at("2026-11-30T23:59:00-08:00")), true);
  assert.equal(dealLive(DEAL_END), true);
});

test("the deal is off from Tue Dec 1 12:00am PT", () => {
  assert.equal(dealLive(at("2026-12-01T00:00:00-08:00")), false);
});

// Run the boot script the way the browser does, against a stand-in <html>, at a chosen time.
function runBoot(now: number): string | undefined {
  const attrs: Record<string, string> = {};
  const document = { documentElement: { setAttribute: (k: string, v: string) => (attrs[k] = v) } };
  const Date = { now: () => now };
  new Function("document", "Date", dealBoot())(document, Date);
  return attrs["data-deal"];
}

test("the boot script marks the page only inside the window", () => {
  assert.equal(runBoot(at("2026-11-26T12:00:00-08:00")), undefined);
  assert.equal(runBoot(at("2026-11-28T09:00:00-08:00")), "on");
  assert.equal(runBoot(at("2026-12-01T00:00:01-08:00")), undefined);
});
