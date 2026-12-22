import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/index.js";

async function get(path) {
  return worker.fetch(new Request("https://nexaurenstory.com" + path));
}

test("Wrangler deploys the existing Nexauren module Worker", () => {
  const config = JSON.parse(readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8"));
  assert.equal(config.name, "nexauren");
  assert.equal(config.main, "src/index.js");
  assert.match(config.compatibility_date, /^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(config.routes, [{ pattern: "nexaurenstory.com", custom_domain: true }]);
});

test("English homepage serves the Nexauren hub", async () => {
  const response = await get("/");
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("location"), null, "the apex must serve the Hub directly, not redirect to Tools");
  assert.match(response.headers.get("content-type"), /text\/html/);
  assert.match(await response.text(), /AN INDEPENDENT DIGITAL ECOSYSTEM/);
});

test("Portuguese homepage is available", async () => {
  const response = await get("/pt/");
  assert.equal(response.status, 200);
  assert.match(await response.text(), /UM ECOSSISTEMA DIGITAL INDEPENDENTE/);
});

test("institutional and legal routes are available", async () => {
  for (const path of ["/about/", "/ecosystem/", "/apps/", "/roadmap/", "/faq/", "/contact/", "/privacy/", "/terms/", "/cookies/", "/pt/privacidade/", "/pt/termos/"]) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
  }
});

test("robots, sitemap and favicon are served", async () => {
  const robots = await get("/robots.txt");
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Sitemap:/);

  const sitemap = await get("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  assert.match(await sitemap.text(), /<urlset/);

  const icon = await get("/favicon.svg");
  assert.equal(icon.status, 200);
  assert.match(icon.headers.get("content-type"), /image\/svg\+xml/);
});

test("unknown paths return a branded 404", async () => {
  const response = await get("/this-page-does-not-exist/");
  assert.equal(response.status, 404);
  assert.match(await response.text(), /could not be found/);
});

test("unsupported methods return 405", async () => {
  const response = await worker.fetch(new Request("https://nexaurenstory.com/", { method: "POST" }));
  assert.equal(response.status, 405);
});

test("the app directory lists the four published Android apps", async () => {
  const response = await get("/apps/");
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const link of [
    "https://apkpure.com/qr-studio-qr-code-barcode/com.nexauren.qr_studio",
    "https://apkpure.com/archiver-file-manager/com.nexauren.archiver",
    "https://apkpure.com/music-player/com.nexauren.musicplayer2",
    "https://apkpure.com/p/com.nexauren.imagetools"
  ]) assert.ok(html.includes(link), link);
});

test("the hub navigation links to the connected Nexauren sites", async () => {
  const response = await get("/");
  const html = await response.text();
  for (const link of [
    "https://tools.nexaurenstory.com/",
    "https://business.nexaurenstory.com/",
    "https://artist.nexaurenstory.com/",
    "https://marketplace.nexaurenstory.com/",
    "https://pt.nexaurenstory.com/",
    "https://en.nexaurenstory.com/"
  ]) assert.ok(html.includes(link), link);
});
