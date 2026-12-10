import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it } from "node:test";
import { buildLlmsFullTxt, buildLlmsTxt, llmsTxtContentType } from "./llms-txt.ts";
import { contact, hours, ownership, productionDomain } from "./site.ts";

const forbidden = /\bMike\b|\bMichael\b|Medi-Cal|CareCredit|\$\d/;

function read(path: string) {
  return readFileSync(join(process.cwd(), path), "utf8");
}

describe("llms.txt", () => {
  it("publishes a concise practice brief with key page links", () => {
    const text = buildLlmsTxt();
    assert.match(text, new RegExp(`^# ${contact.practiceName}\\n`));
    assert.match(text, /> Sacramento Dental Medicine is privately owned and locally run by Dr\. Narodovich/);
    assert.ok(text.includes(ownership.doctor));
    assert.ok(text.includes(`${contact.addressLine1}, ${contact.addressLine2}`));
    assert.ok(text.includes(contact.phoneDisplay));
    assert.ok(text.includes(contact.email));
    for (const { day, time } of hours) {
      assert.ok(text.includes(`${day} ${time}`), day);
    }
    assert.match(text, /## Services/);
    assert.match(text, /## New patients/);
    assert.match(text, /## Schedule/);
    assert.match(text, /## Doctors/);
    assert.match(text, /## Wisdom teeth/);
    assert.match(text, /## Emergency/);
    assert.match(text, /## Contact/);
    for (const path of [
      "/our-services",
      "/new-patients",
      "/schedule",
      "/meet-dr-narodovich",
      "/meet-dr-sheppard",
      "/wisdom-teeth",
      "/dental-emergencies",
      "/llms-full.txt",
    ]) {
      assert.ok(text.includes(`${productionDomain}${path}`), path);
      assert.equal(text.includes(`${productionDomain}${path}/`), false, `trailing slash on ${path}`);
    }
    assert.match(text, /\[Dr\. Narodovich\]/);
    assert.ok(text.includes(`${productionDomain}/wisdom-teeth`));
    assert.doesNotMatch(text, /wisdom-teeth-removal-sacramento/);
    assert.doesNotMatch(text, forbidden);
  });

  it("serves /llms.txt and /llms-full.txt as static text/plain", () => {
    const indexRoute = read("src/app/llms.txt/route.ts");
    const fullRoute = read("src/app/llms-full.txt/route.ts");
    assert.match(indexRoute, /export const dynamic = "force-static"/);
    assert.match(fullRoute, /export const dynamic = "force-static"/);
    assert.match(indexRoute, /buildLlmsTxt/);
    assert.match(fullRoute, /buildLlmsFullTxt/);
    assert.equal(llmsTxtContentType, "text/plain; charset=utf-8");
    assert.match(indexRoute, /llmsTxtContentType/);
    assert.match(fullRoute, /llmsTxtContentType/);
    const robots = read("src/app/robots.ts");
    assert.match(robots, /userAgent: "\*", allow: "\/"/);
    assert.doesNotMatch(robots, /disallow: "\/llms/);
  });

  it("keeps the longer reference on verified facts only", () => {
    const text = buildLlmsFullTxt();
    assert.match(text, new RegExp(`^# ${contact.practiceName} — Practice reference\\n`));
    assert.ok(text.includes(ownership.doctor));
    assert.ok(text.includes(ownership.doctorsIntro));
    assert.ok(text.includes(`${productionDomain}/llms.txt`));
    assert.ok(text.includes("CBCT 3D imaging"));
    assert.ok(text.includes("The Wand STA"));
    assert.ok(text.includes(`${productionDomain}/wisdom-teeth`));
    assert.doesNotMatch(text, /wisdom-teeth-removal-sacramento/);
    assert.doesNotMatch(text, forbidden);
  });
});
