"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { DesktopNav } from "./nav/DesktopNav";
import { MobileNav } from "./nav/MobileNav";

type HeaderProps = { phone?: string };

export function Header({ phone = siteConfig.phone }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    const desktop = window.matchMedia("(min-width: 64rem)");
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    desktop.addEventListener("change", closeMobile);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      desktop.removeEventListener("change", closeMobile);
    };
  }, [closeMobile]);

  return (
    <>
      <a
        href="#main-content"
        onClick={closeMobile}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-6 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-paper focus:text-ink focus:border focus:border-line focus:shadow-md focus:outline-2 focus:outline-brand text-xs font-semibold"
      >
        Skip to content
      </a>

      <header className={cn("site-header", isScrolled && "is-scrolled")}>
        <Link
          href="/"
          className="wordmark"
          aria-label={`${siteConfig.name} Home`}
          onClick={closeMobile}
        >
          <Image src="/visuals/mark.svg" alt="" width={40} height={40} unoptimized />
          {siteConfig.name}
        </Link>

        <DesktopNav navItems={siteConfig.navLinks} />

        <div className="header-actions">
          {phone && (
            <a
              href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
              className="header-phone"
              aria-label={`Call us at ${phone}`}
            >
              <Phone size={16} aria-hidden="true" />
              <span>{phone}</span>
            </a>
          )}
          <Link href="/contact" onClick={closeMobile} className="action action-inverse header-quote">
            Get a Quote <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <button
            ref={toggle}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-navigation" : undefined}
            aria-label="Toggle Navigation Menu"
            className="menu-toggle"
          >
            <span /><span />
          </button>
        </div>
      </header>

      <MobileNav
        navItems={siteConfig.navLinks}
        isOpen={mobileOpen}
        onClose={closeMobile}
        trigger={toggle}
        phone={phone}
      />
    </>
  );
}
