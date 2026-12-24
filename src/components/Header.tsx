"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarDays, ChevronDown, ChevronRight, Menu, Phone, X } from "lucide-react";
import { SectionLink } from "@/components/SectionLink";
import { contact, featuredServiceNav, imagery, navItems } from "@/data/site";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [careOpen, setCareOpen] = useState(false);
  const [activeSectionHref, setActiveSectionHref] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const careMenuRef = useRef<HTMLDivElement>(null);
  const careToggleRef = useRef<HTMLButtonElement>(null);
  const careHovered = useRef(false);

  const closeAndRefocus = () => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => toggleRef.current?.focus());
  };

  useEffect(() => {
    let frame = 0;
    const updateHeaderState = () => {
      setScrolled(window.scrollY > 24);
      if (pathname !== "/") {
        setActiveSectionHref(null);
        return;
      }

      const threshold = 150;
      const active = navItems
        .filter((item) => item.href.startsWith("/#"))
        .map((item) => ({
          href: item.href,
          element: document.getElementById(item.href.slice(2)),
        }))
        .filter((item) => item.element)
        .findLast((item) => item.element!.getBoundingClientRect().top <= threshold);
      setActiveSectionHref(active?.href ?? null);
    };
    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateHeaderState);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!careOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // The panel is about to be hidden, so don't leave focus inside it.
      if (careMenuRef.current?.contains(document.activeElement)) careToggleRef.current?.focus();
      setCareOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (careMenuRef.current && !careMenuRef.current.contains(event.target as Node)) {
        setCareOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [careOpen]);

  function isActive(href: string) {
    if (href.startsWith("/#")) return pathname === "/" && href === activeSectionHref;
    if (href === "/guides") return pathname === "/guides" || pathname.startsWith("/guides/");
    return href === pathname;
  }

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        window.requestAnimationFrame(() => toggleRef.current?.focus());
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = menuRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!menuRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const frame = window.requestAnimationFrame(() => {
      const firstFocusable = menuRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      firstFocusable?.focus();
    });

    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (!desktop.matches) return;
      const focusWasInMenu = menuRef.current?.contains(document.activeElement);
      setMenuOpen(false);
      if (focusWasInMenu) {
        window.requestAnimationFrame(() => {
          headerRef.current?.querySelector<HTMLAnchorElement>("a[href]")?.focus();
        });
      }
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen || !headerRef.current) return;
    // Isolate the dialog from both the page and the header controls behind it.
    const previous = new Map<HTMLElement, boolean>();
    const makeInert = (element: HTMLElement) => {
      previous.set(element, element.hasAttribute("inert"));
      element.setAttribute("inert", "");
    };
    if (topBarRef.current) makeInert(topBarRef.current);
    let branch: HTMLElement = headerRef.current;
    while (branch.parentElement) {
      for (const sibling of branch.parentElement.children) {
        if (sibling !== branch && sibling instanceof HTMLElement) makeInert(sibling);
      }
      if (branch.parentElement === document.body) break;
      branch = branch.parentElement;
    }
    return () => {
      for (const [element, inert] of previous) {
        if (!inert) element.removeAttribute("inert");
      }
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) document.documentElement.dataset.menuOpen = "true";
    else delete document.documentElement.dataset.menuOpen;
    return () => {
      delete document.documentElement.dataset.menuOpen;
    };
  }, [menuOpen]);

  useEffect(() => {
    const original = document.body.style.overflow;
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = original;
    return () => {
      document.body.style.overflow = original;
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="site-header" data-scrolled={scrolled}>
      <div ref={topBarRef} className="container-x flex items-center justify-between py-3.5">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3"
          aria-label={`${contact.practiceName} home`}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-tint lg:size-11">
            <Image
              src={imagery.logo}
              alt=""
              width={40}
              height={40}
              className="h-8 w-8 lg:h-9 lg:w-9"
            />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block text-[10px] font-semibold tracking-[0.22em] text-ink-faint lg:text-[11px]">
              ANTELOPE · CA
            </span>
            <span className="hidden font-display text-base font-semibold tracking-tight text-ink sm:block sm:text-lg lg:hidden xl:block">
              Sacramento Dental Medicine
            </span>
            <span className="block font-display text-base font-semibold tracking-tight text-ink sm:hidden lg:block xl:hidden">
              {contact.shortName}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 text-sm font-medium text-ink-soft lg:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            if (item.href === "/our-services") {
              return (
                <div
                  key={item.href}
                  ref={careMenuRef}
                  className="relative flex items-center"
                  // Hover is for mice only. A tap also fires "enter" just before
                  // its click, which would open the menu and instantly close it.
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "mouse") return;
                    careHovered.current = true;
                    setCareOpen(true);
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType !== "mouse") return;
                    careHovered.current = false;
                    setCareOpen(false);
                  }}
                  onBlur={(event) => {
                    const next = event.relatedTarget;
                    if (next && !event.currentTarget.contains(next)) setCareOpen(false);
                  }}
                >
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-l-lg py-2 pl-3 pr-1.5 transition hover:bg-wash hover:text-ink ${
                      active ? "bg-wash text-ink" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                  <button
                    ref={careToggleRef}
                    type="button"
                    onClick={(event) => {
                      // Hover already opened it, so a mouse click keeps it open.
                      const hoverClick = event.detail > 0 && careHovered.current;
                      setCareOpen((open) => hoverClick || !open);
                    }}
                    aria-label="Browse dental services"
                    aria-expanded={careOpen}
                    aria-controls="desktop-care-menu"
                    className={`rounded-r-lg py-2 pl-1 pr-2 transition hover:bg-wash hover:text-ink ${
                      careOpen ? "bg-wash text-ink" : ""
                    }`}
                  >
                    <ChevronDown
                      className={`size-3.5 transition-transform ${careOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id="desktop-care-menu"
                    className={`absolute left-0 top-full z-40 w-[30rem] pt-2 transition ${
                      careOpen ? "visible opacity-100" : "invisible opacity-0"
                    }`}
                  >
                    <div className="rounded-2xl border border-line bg-white p-3 shadow-[0_24px_60px_-30px_rgba(13,27,46,0.45)]">
                      <ul className="grid grid-cols-2 gap-1">
                        {featuredServiceNav.map((service) => (
                          <li key={service.href}>
                            <Link
                              href={service.href}
                              onClick={() => setCareOpen(false)}
                              className={`block rounded-xl px-3 py-2 text-sm transition hover:bg-wash hover:text-ink ${
                                pathname === service.href ? "bg-wash font-semibold text-ink" : "text-ink-soft"
                              }`}
                            >
                              {service.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <SectionLink
                key={item.href}
                href={item.href}
                aria-current={active ? (item.href.startsWith("/#") ? "location" : "page") : undefined}
                className={`rounded-lg px-3 py-2 transition hover:bg-wash hover:text-ink ${
                  active ? "bg-wash text-ink" : ""
                }`}
              >
                {item.label}
              </SectionLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a href={contact.phoneHref} className="btn btn-outline h-10 px-3.5 text-sm">
            <Phone className="size-4" />
            {contact.phoneDisplay}
          </a>
          <Link href={contact.bookingHref} className="btn btn-primary h-10 px-4 text-sm">
            Book online
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className={`ml-3 grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-ink shadow-sm lg:hidden ${menuOpen ? "invisible" : ""}`}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <Menu className="size-5" />
        </button>
      </div>

      {menuOpen ? (
        <div className="lg:hidden">
          <div
            className="fixed inset-x-0 top-[64px] z-[-1] h-[100dvh] bg-ink/30 backdrop-blur-sm"
            onClick={closeAndRefocus}
            aria-hidden="true"
          />
          <div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <button
              type="button"
              onClick={closeAndRefocus}
              aria-label="Close navigation"
              className="absolute right-[clamp(1.25rem,4vw,2.5rem)] top-3.5 grid size-11 place-items-center rounded-xl border border-line bg-white text-ink shadow-sm"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="mobile-menu-panel container-x pb-6 pt-1">
              <nav className="surface-card flex flex-col gap-1 p-3">
                {navItems.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <SectionLink
                      key={item.href}
                      href={item.href}
                      aria-current={active ? (item.href.startsWith("/#") ? "location" : "page") : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium text-ink transition hover:bg-wash ${
                        active ? "bg-wash" : ""
                      }`}
                    >
                      {item.label}
                      <ChevronRight className="size-4 text-ink-faint" />
                    </SectionLink>
                  );
                })}
                <a
                  href={contact.phoneHref}
                  onClick={() => setMenuOpen(false)}
                  className="btn btn-outline mt-2 h-12 w-full"
                >
                  <Phone className="size-4" />
                  {contact.phoneDisplay}
                </a>
                <Link
                  href={contact.bookingHref}
                  onClick={() => setMenuOpen(false)}
                  className="btn btn-primary mt-2 h-12 w-full"
                >
                  <CalendarDays className="size-4" />
                  Book online
                </Link>
              </nav>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
