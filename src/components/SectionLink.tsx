"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/**
 * Site link that also handles Home sections ("/#doctors").
 *
 * On Home itself a section link must be a plain hash anchor: when the URL has a
 * query string (any ad or UTM click), the Next router treats "/#doctors" as a
 * new URL for the same page, updates the address bar and never scrolls.
 */
export function SectionLink({
  href,
  ...props
}: Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const pathname = usePathname();
  if (pathname === "/" && href.startsWith("/#")) {
    return <a href={href.slice(1)} {...props} />;
  }
  return <Link href={href} {...props} />;
}
