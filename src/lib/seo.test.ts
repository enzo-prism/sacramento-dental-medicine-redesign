import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { serializeJsonLd } from "./json-ld.ts";
import {
  highlightedServiceSlugs,
  serviceJsonLdTypes,
  servicePageBySlug,
  servicePages,
  serviceSearchCopy,
} from "../data/service-pages.ts";
import { contact, doctors, mediCalNotice, officeHours, officePhotos, ownership, seo, structuredData } from "../data/site.ts";
import { serviceAreaPages } from "../data/areas.ts";
import { patientGuides } from "../data/guides.ts";
import { postOpGuides } from "../data/post-op.ts";
import { serviceEnrichments } from "../data/service-enrichments.ts";
import { symptomPages } from "../data/symptoms.ts";
import { interactiveTools } from "../data/tools.ts";
import { wisdomTeethLanding } from "../data/wisdom-teeth-landing.ts";

function faqsToJsonLd(faqs: { question: string; answer: string }[]) {
  return faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  }));
}

describe("search content integrity", () => {
  it("escapes script-breakout content while preserving valid JSON", () => {
    const value = { name: '</script><script>alert("x")</script>', question: "< & >" };
    const serialized = serializeJsonLd(value);
    assert.ok(!serialized.includes("<"));
    assert.deepEqual(JSON.parse(serialized), value);
  });
  it("has unique routes and valid related-care destinations", () => {
    const slugs = new Set(servicePages.map(({ slug }) => slug));
    assert.equal(slugs.size, servicePages.length);
    assert.equal(new Set(servicePages.map(({ title }) => title)).size, servicePages.length);
    assert.equal(new Set(servicePages.map(({ description }) => description)).size, servicePages.length);
    const listings = servicePages.map(serviceSearchCopy);
    assert.equal(new Set(listings.map(({ title }) => title)).size, servicePages.length);
    assert.equal(new Set(listings.map(({ description }) => description)).size, servicePages.length);
    for (const service of servicePages) {
      assert.match(service.slug, /^[a-z]+(?:-[a-z]+)*$/);
      assert.equal(new Set(service.faqs.map(({ question }) => question)).size, service.faqs.length);
      for (const slug of service.relatedSlugs) {
        assert.ok(slugs.has(slug), `${service.slug} links to missing ${slug}`);
        assert.notEqual(slug, service.slug);
      }
      for (const faq of service.faqs) {
        for (const link of faq.links ?? []) {
          assert.ok(faq.answer.includes(link.label), `${faq.question} missing ${link.label}`);
        }
      }
    }
  });
  it("publishes dedicated pages for root canal, wisdom teeth, and PRF grafting", () => {
    const slugs = new Set(servicePages.map(({ slug }) => slug));
    for (const slug of highlightedServiceSlugs) {
      assert.ok(slugs.has(slug), `missing highlighted service page ${slug}`);
      const page = servicePages.find((service) => service.slug === slug);
      assert.ok(page?.intro.includes("exam") || page?.faqs.some((faq) => faq.answer.includes("exam")));
    }
    assert.deepEqual([...highlightedServiceSlugs], [
      "root-canal-therapy",
      "wisdom-teeth",
      "platelet-rich-fibrin",
      "dental-implants",
    ]);
  });

  it("keeps implant and wisdom-teeth titles and tightens their meta descriptions", () => {
    const implants = servicePages.find((service) => service.slug === "dental-implants");
    const wisdom = servicePages.find((service) => service.slug === "wisdom-teeth");
    assert.equal(implants?.title, "Dental Implants in Sacramento & Antelope, CA");
    assert.equal(wisdom?.title, "Wisdom Teeth Removal in Antelope & Sacramento, CA");
    for (const page of [implants, wisdom]) {
      assert.ok(page);
      assert.ok(page.description.length >= 130 && page.description.length <= 155, page.description);
      assert.match(page.description, /\(916\) 727-6453|request a visit/i);
    }
  });

  it("answers timing, cost, and fit cleanly across all service search listings", () => {
    const forbidden = /\u2014|\$|\d+%|(?<!-)\bfree\b|guarantee|24\/7|24-hour|CareCredit|financing|discount|Medi-Cal/i;
    for (const page of servicePages) {
      const listing = serviceSearchCopy(page);
      assert.ok(listing.title.length <= 60, `${page.slug} title > 60: ${listing.title}`);
      assert.ok(
        listing.description.length >= 120 && listing.description.length <= 155,
        `${page.slug} desc length ${listing.description.length}: ${listing.description}`,
      );
      assert.doesNotMatch(`${listing.title} ${listing.description}`, forbidden, page.slug);
      assert.match(listing.description, /Antelope/, page.slug);
    }
    const fourKeySlugs = ["dental-emergencies", "invisalign", "dental-crowns", "sedation-dentistry"];
    for (const slug of fourKeySlugs) {
      const page = servicePageBySlug.get(slug);
      assert.ok(page, slug);
      const listing = serviceSearchCopy(page);
      assert.notEqual(page.title, listing.title);
      assert.notEqual(page.description, listing.description);
    }
    // Every claim traces to repo facts.
    const phone = contact.phoneDisplay;
    const emergency = servicePageBySlug.get("dental-emergencies");
    assert.ok(emergency && serviceSearchCopy(emergency).description.includes(phone));
    assert.ok(emergency?.faqs.some((faq) => /same-day emergency visits when possible/i.test(faq.answer)));
    assert.equal(officeHours[0], null);
    assert.equal(officeHours[6], null);
    for (const day of [1, 2, 3, 4, 5]) assert.ok(officeHours[day]);
    assert.equal(officeHours[3]?.close, 19 * 60);
    assert.equal(officeHours[4]?.close, 19 * 60);
    assert.ok(servicePageBySlug.get("invisalign")?.faqs.some((faq) => /treatment plan and your dental benefits/i.test(faq.answer)));
    assert.ok(servicePageBySlug.get("dental-crowns")?.faqs.some((faq) => /insurance benefits/i.test(faq.answer)));
    assert.ok(servicePageBySlug.get("dental-crowns")?.faqs.some((faq) => /cracked, badly worn, heavily filled/i.test(faq.answer)));
    assert.ok(servicePageBySlug.get("sedation-dentistry")?.faqs.some((faq) => /options are currently available/i.test(faq.answer)));
    assert.equal(mediCalNotice, "We do not accept Medi-Cal.");
  });

  it("adds only new on-site implant and wisdom-teeth FAQs", () => {
    const implants = servicePages.find((service) => service.slug === "dental-implants");
    const wisdom = servicePages.find((service) => service.slug === "wisdom-teeth");
    assert.ok(implants && wisdom);
    const implantQuestions = implants.faqs.map((faq) => faq.question);
    const wisdomQuestions = wisdom.faqs.map((faq) => faq.question);
    assert.equal(implantQuestions.includes("How long does dental implant treatment take?"), false);
    assert.ok(implantQuestions.includes("What if I need bone support for an implant?"));
    assert.ok(implantQuestions.includes("Can I be sedated for dental implant treatment?"));
    assert.ok(wisdomQuestions.includes("What is recovery like after wisdom teeth removal?"));
    assert.equal(wisdomQuestions.includes("Is sedation available for wisdom teeth removal?"), false);
    assert.equal(wisdomQuestions.includes("When is a wisdom tooth urgent?"), false);
    const implantBone = implants.faqs.find((faq) => faq.question.includes("bone support"));
    const implantSedation = implants.faqs.find((faq) => faq.question.includes("sedated"));
    const wisdomRecovery = wisdom.faqs.find((faq) => faq.question.includes("recovery"));
    const wisdomNumb = wisdom.faqs.find((faq) => faq.question.includes("numb"));
    const wisdomUrgent = wisdom.faqs.find((faq) => faq.question.includes("hurts now"));
    assert.deepEqual(implantBone?.links, [{ href: "/platelet-rich-fibrin", label: "PRF & grafting" }]);
    assert.deepEqual(implantSedation?.links, [{ href: "/sedation-dentistry", label: "sedation dentistry" }]);
    assert.deepEqual(wisdomNumb?.links, [{ href: "/sedation-dentistry", label: "sedation dentistry" }]);
    assert.deepEqual(wisdomUrgent?.links, [{ href: "/dental-emergencies", label: "Dental emergencies" }]);
    assert.match(wisdomRecovery?.answer ?? "", /how to care for the area afterward/);
    assert.doesNotMatch(wisdomRecovery?.answer ?? "", /leave with after-care instructions/i);
    assert.ok(implants.relatedSlugs.includes("sedation-dentistry"));
    assert.ok(implants.relatedSlugs.includes("wisdom-teeth"));
    assert.deepEqual(
      implants.nearbyLinks?.map((link) => link.href),
      ["/sedation-dentistry", "/wisdom-teeth", "/meet-dr-narodovich"],
    );
    const prf = servicePages.find((service) => service.slug === "platelet-rich-fibrin");
    assert.equal(prf?.sources, undefined);
    const reviewText = [
      implants.description,
      wisdom.description,
      implantBone?.question,
      implantBone?.answer,
      implantSedation?.question,
      implantSedation?.answer,
      wisdomRecovery?.question,
      wisdomRecovery?.answer,
    ].join(" ");
    assert.doesNotMatch(reviewText, /financing|Periodontics|discount|CareCredit|\$/);
    assert.doesNotMatch(reviewText, /leave with after-care instructions/i);
  });

  it("puts every visible FAQ into JSON-LD and limits serviceType to two pages", () => {
    const implants = servicePages.find((service) => service.slug === "dental-implants");
    const wisdom = servicePages.find((service) => service.slug === "wisdom-teeth");
    assert.ok(implants && wisdom);
    for (const page of servicePages) {
      const jsonLd = faqsToJsonLd(page.faqs);
      assert.equal(jsonLd.length, page.faqs.length);
      for (const [index, faq] of page.faqs.entries()) {
        assert.equal(jsonLd[index]?.name, faq.question);
        assert.equal(jsonLd[index]?.acceptedAnswer.text, faq.answer);
      }
    }
    const landingJsonLd = faqsToJsonLd(wisdomTeethLanding.faqs);
    assert.equal(landingJsonLd.length, wisdomTeethLanding.faqs.length);
    for (const [index, faq] of wisdomTeethLanding.faqs.entries()) {
      assert.equal(landingJsonLd[index]?.name, faq.question);
      assert.equal(landingJsonLd[index]?.acceptedAnswer.text, faq.answer);
    }
    assert.deepEqual(serviceJsonLdTypes, {
      "dental-implants": "Dental implants",
      "wisdom-teeth": "Wisdom teeth",
    });
    const structured = readFileSync(join(process.cwd(), "src/lib/structured-data.ts"), "utf8");
    const servicePage = readFileSync(join(process.cwd(), "src/app/[service]/page.tsx"), "utf8");
    const landingPage = readFileSync(
      join(process.cwd(), "src/app/wisdom-teeth-removal-sacramento/page.tsx"),
      "utf8",
    );
    assert.match(servicePage, /serviceJsonLdTypes\[service\.slug\]/);
    assert.match(servicePage, /from "@\/components\/FaqAnswer"/);
    assert.match(landingPage, /from "@\/components\/FaqAnswer"/);
    assert.doesNotMatch(landingPage, /serviceType/);
    assert.doesNotMatch(structured, /Oral Surgery/);
    assert.deepEqual(structuredData.medicalSpecialty, ["Dentistry", "Cosmetic Dentistry", "Endodontics"]);
  });

  it("stamps sitemap dates for every service page", () => {
    const sitemap = readFileSync(join(process.cwd(), "src/app/sitemap.ts"), "utf8");
    const stamped = [...sitemap.matchAll(/^\s+"([a-z-]+)": "(\d{4}-\d{2}-\d{2})",$/gm)]
      .map(([, slug, date]) => [slug, date]);
    assert.equal(stamped.length, servicePages.length);
    const dates = new Map(stamped.map(([slug, date]) => [slug, date]));
    for (const { slug } of servicePages) {
      const date = dates.get(slug);
      assert.ok(date, `Missing sitemap date for ${slug}`);
      assert.equal(new Date(date).toISOString().slice(0, 10), date, slug);
      assert.ok(date >= "2026-12-07", `Predates the service content update: ${slug}`);
    }
    assert.equal(dates.get("our-services"), "2026-12-09");
    assert.match(sitemap, /from "@\/lib\/site-url"/);
    assert.match(sitemap, /\$\{siteUrl\}\$\{WISDOM_TEETH_LANDING_PATH\}/);
    assert.match(sitemap, /lastModified: "2026-12-10"/);
    assert.doesNotMatch(sitemap, /privacy-practices|preroll-lp|contact-us/);
    assert.deepEqual(
      wisdomTeethLanding.relatedLinks.map((link) => link.href),
      ["/wisdom-teeth", "/tooth-extractions"],
    );
  });

  it("pairs every service page with a real Elverta Road office photo and validates patient guides", () => {
    const photoSet = new Set(officePhotos.map((photo) => photo.src));
    for (const page of servicePages) {
      const src = page.officePhotoSrc ?? serviceEnrichments[page.slug]?.officePhotoSrc;
      assert.ok(src && photoSet.has(src), `missing verified office photo for ${page.slug}`);
    }
    const forbidden = /\u2014|\$|\d+%|(?<!-)\bfree\b|guarantee|24\/7|24-hour|CareCredit|financing|discount|Medi-Cal/i;
    const guideSlugs = new Set(patientGuides.map((g) => g.slug));
    assert.equal(guideSlugs.size, patientGuides.length);
    assert.equal(new Set(patientGuides.map((g) => g.searchTitle)).size, patientGuides.length);
    assert.equal(new Set(patientGuides.map((g) => g.searchDescription)).size, patientGuides.length);
    for (const guide of patientGuides) {
      assert.ok(photoSet.has(guide.officePhotoSrc), `invalid photo on guide ${guide.slug}`);
      assert.ok(guide.searchTitle.length <= 60, `guide title > 60: ${guide.searchTitle}`);
      assert.ok(
        guide.searchDescription.length >= 120 && guide.searchDescription.length <= 155,
        `guide desc length ${guide.searchDescription.length}: ${guide.slug}`,
      );
      assert.doesNotMatch(`${guide.searchTitle} ${guide.searchDescription}`, forbidden, guide.slug);
      assert.ok(guide.faqs.length >= 3, guide.slug);
      for (const rel of guide.relatedGuides) assert.ok(guideSlugs.has(rel), rel);
      for (const faq of guide.faqs) {
        for (const link of faq.links ?? []) {
          assert.ok(faq.answer.includes(link.label), `${guide.slug}: ${faq.question} missing ${link.label}`);
        }
      }
    }
    for (const [label, items] of [
      ["tools", interactiveTools],
      ["post-op", postOpGuides],
      ["symptoms", symptomPages],
      ["areas", serviceAreaPages],
    ] as const) {
      assert.equal(new Set(items.map((item) => item.slug)).size, items.length, label);
      assert.equal(new Set(items.map((item) => item.searchTitle)).size, items.length, label);
      assert.equal(new Set(items.map((item) => item.searchDescription)).size, items.length, label);
      for (const item of items) {
        assert.ok(photoSet.has(item.officePhotoSrc), `${label}/${item.slug} invalid photo`);
        assert.ok(item.searchTitle.length <= 60, `${label}/${item.slug} title > 60: ${item.searchTitle}`);
        assert.ok(
          item.searchDescription.length >= 120 && item.searchDescription.length <= 155,
          `${label}/${item.slug} desc length ${item.searchDescription.length}`,
        );
        assert.ok(item.answerCapsule.length >= 120, `${label}/${item.slug} short answer capsule`);
        assert.ok(item.faqs.length >= 3, `${label}/${item.slug} faqs`);
        for (const faq of item.faqs) {
          for (const link of faq.links ?? []) {
            assert.ok(faq.answer.includes(link.label), `${label}/${item.slug}: missing ${link.label}`);
          }
        }
      }
    }
  });
  it("publishes a noindex Sacramento wisdom-teeth landing with FAQ copy", () => {
    assert.equal(wisdomTeethLanding.slug, "wisdom-teeth-removal-sacramento");
    assert.match(wisdomTeethLanding.h1, /Wisdom teeth removal in Sacramento/);
    assert.ok(wisdomTeethLanding.faqs.length >= 4);
    assert.equal(new Set(wisdomTeethLanding.faqs.map((faq) => faq.question)).size, wisdomTeethLanding.faqs.length);
  });

  it("keeps practice schema truthful and consistent with scheduling hours", () => {
    assert.ok(!("aggregateRating" in structuredData));
    const structuredSource = readFileSync(join(process.cwd(), "src/lib/structured-data.ts"), "utf8");
    assert.match(structuredSource, /"@context":\s*_practiceContext,\s*\.\.\.practiceEntity/);
    assert.ok(structuredData.image.endsWith("/images/office-exterior.webp"));
    assert.ok(doctors.every((doctor) => (doctor.licenseRecords?.length ?? 0) >= 1));
    assert.equal(contact.email, "office@sacramentodentalmedicine.com");
    assert.equal(contact.emailHref, "mailto:office@sacramentodentalmedicine.com");
    assert.equal(structuredData.email, contact.email);
    assert.equal(structuredData.contactPoint["@type"], "ContactPoint");
    assert.equal(structuredData.contactPoint.email, contact.email);
    assert.equal(structuredData.contactPoint.telephone, structuredData.telephone);
    for (const [index, day] of structuredData.openingHoursSpecification.entries()) {
      const minutes = (time: string) => time.split(":").map(Number).reduce((h, m) => h * 60 + m);
      assert.equal(minutes(day.opens), officeHours[index + 1]?.open);
      assert.equal(minutes(day.closes), officeHours[index + 1]?.close);
    }
  });

  it("names private local ownership in home meta, Dentist JSON-LD, and doctor copy", () => {
    assert.ok(
      seo.description.length >= 150 && seo.description.length <= 160,
      `home meta length ${seo.description.length}: ${seo.description}`,
    );
    for (const keyword of ["Antelope", "Sacramento", "implant", "wisdom teeth", "emergency", "Dr. Narodovich"]) {
      assert.match(seo.description, new RegExp(keyword.replace(".", "\\.")));
    }
    assert.match(structuredData.description, /privately owned and locally run by Dr\. Narodovich/i);
    assert.match(structuredData.description, /Antelope/);
    assert.match(structuredData.description, /Sacramento/);
    assert.match(structuredData.description, /implant/i);
    assert.match(structuredData.description, /wisdom teeth/i);
    assert.match(structuredData.description, /emergency/i);
    assert.equal(
      ownership.hero,
      "Privately owned and locally run by Dr. Narodovich. No corporate or private-equity owners, just your neighborhood dental team.",
    );
    assert.equal(
      ownership.doctor,
      "Sacramento Dental Medicine is privately owned and locally run by Dr. Narodovich — no corporate or private-equity owners, just your neighborhood dental team.",
    );
    assert.ok(doctors[0]?.bio.includes(ownership.doctor));
    assert.equal(doctors[0]?.bio.filter((paragraph) => paragraph === ownership.doctor).length, 1);
    assert.ok(!doctors[1]?.bio.includes(ownership.doctor));

    const newCopy = [
      seo.description,
      structuredData.description,
      ownership.hero,
      ownership.doctor,
      ownership.doctorsIntro,
    ].join("\n");
    assert.doesNotMatch(newCopy, /\bMike\b|\bMichael\b|Prism|DSO|Aspen|Heartland|Pacific Dental/i);

    const hero = readFileSync(join(process.cwd(), "src/components/sections/Hero.tsx"), "utf8");
    const doctorsSection = readFileSync(join(process.cwd(), "src/components/sections/Doctors.tsx"), "utf8");
    assert.match(hero, /data-ownership-line/);
    assert.match(hero, /ownership\.hero/);
    assert.match(doctorsSection, /ownership\.doctorsIntro/);
    assert.doesNotMatch(doctorsSection, /corporate conveyor belt/);
  });
});
