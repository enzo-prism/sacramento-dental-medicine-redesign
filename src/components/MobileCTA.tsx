"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarDays, Phone } from "lucide-react";
import { contact } from "@/data/site";

export function MobileCTA({
  bookHref = contact.bookingHref,
  bookLabel = "Book online",
  callFirst = false,
}: {
  bookHref?: string;
  bookLabel?: string;
  callFirst?: boolean;
}) {
  const [stop, setStop] = useState<"none" | "hero" | "section">("none");

  useEffect(() => {
    const nodes = [
      ...document.querySelectorAll("[data-mobile-cta-stop], footer"),
    ];
    if (nodes.length === 0 || typeof IntersectionObserver === "undefined") return;

    const seen = new Map<Element, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          seen.set(entry.target, entry.isIntersecting);
        }
        const visible = [...seen].filter(([, intersects]) => intersects);
        if (visible.some(([node]) => node.getAttribute("data-mobile-cta-stop") !== "hero")) {
          setStop("section");
        } else {
          setStop(visible.length ? "hero" : "none");
        }
      },
      { threshold: 0.12 },
    );
    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (stop === "section") return null;

  return (
    <nav aria-label="Quick actions" data-hero-actions-visible={stop === "hero"} className="mobile-cta lg:hidden">
      <a href={contact.phoneHref} className={callFirst ? "mobile-cta-primary" : "mobile-cta-secondary"}>
        <Phone className="size-4" />
        {callFirst ? "Call first" : "Call"}
      </a>
      <Link href={bookHref} className={callFirst ? "mobile-cta-secondary" : "mobile-cta-primary"}>
        <CalendarDays className="size-4" />
        {callFirst ? "Non-urgent visit" : bookLabel}
      </Link>
    </nav>
  );
}
