import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { areaPathByServedCity, nearbyAreas, serviceAreaPages } from "./areas.ts";
import { patientGuides } from "./guides.ts";
import { postOpGuides } from "./post-op.ts";
import { relatedReading } from "./related-reading.ts";
import { serviceEnrichments } from "./service-enrichments.ts";
import { servicePages } from "./service-pages.ts";
import { contact } from "./site.ts";
import { symptomPages } from "./symptoms.ts";

describe("related reading", () => {
  it("links every symptom, recovery, and guide page from at least one treatment page", () => {
    const linked = new Set(
      servicePages.flatMap(({ slug }) => [
        ...relatedReading(slug).map(({ href }) => href),
        serviceEnrichments[slug]?.guideLink?.href,
      ]),
    );
    for (const path of [
      ...symptomPages.map(({ slug }) => `/symptoms/${slug}`),
      ...postOpGuides.map(({ slug }) => `/post-op/${slug}`),
      ...patientGuides.map(({ slug }) => `/guides/${slug}`),
    ]) {
      assert.ok(linked.has(path), `no treatment page links to ${path}`);
    }
  });

  it("does not repeat a link the page already shows", () => {
    for (const { slug } of servicePages) {
      const hrefs = relatedReading(slug).map(({ href }) => href);
      assert.equal(new Set(hrefs).size, hrefs.length, slug);
      assert.ok(!hrefs.includes(serviceEnrichments[slug]?.guideLink?.href ?? ""), slug);
    }
  });
});

describe("community page links", () => {
  it("points served cities and neighbors at real community pages", () => {
    const slugs = new Set(serviceAreaPages.map(({ slug }) => slug));
    for (const [city, path] of Object.entries(areaPathByServedCity)) {
      assert.ok(contact.serviceArea.includes(city), city);
      assert.ok(slugs.has(path.replace("/areas-we-serve/", "")), path);
    }
    const linked = new Set<string>();
    for (const { slug } of serviceAreaPages) {
      const neighbors = nearbyAreas(slug);
      assert.ok(neighbors.length >= 2, slug);
      for (const neighbor of neighbors) {
        assert.notEqual(neighbor.slug, slug);
        linked.add(neighbor.slug);
      }
    }
    assert.deepEqual(linked, slugs);
  });
});
