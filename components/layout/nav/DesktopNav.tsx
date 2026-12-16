"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { NavItem } from "@/lib/site";
import { DropdownPanel } from "./DropdownPanel";

export function DesktopNav({ navItems }: { navItems: NavItem[] }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const nav = useRef<HTMLElement>(null);
  const openedByHover = useRef(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const active = navItems.find(({ href }) =>
    pathname === href || (href !== "/" && pathname.startsWith(href + "/"))
  );
  const indicated = hovered ?? expanded ?? focused ?? active?.href;

  const close = () => {
    openedByHover.current = false;
    setExpanded(null);
    setHovered(null);
  };

  useEffect(() => {
    if (!expanded) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) close();
    };
    const dismissHover = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !nav.current?.contains(document.activeElement)) close();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", dismissHover);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", dismissHover);
      desktop.removeEventListener("change", close);
    };
  }, [expanded]);

  function handleKey(event: ReactKeyboardEvent<HTMLDivElement>, index: number) {
    const group = event.currentTarget;
    const trigger = group.querySelector<HTMLButtonElement>("button");
    const links = [...group.querySelectorAll<HTMLAnchorElement>(".nav-panel a")];
    const { key } = event;
    if (key === "Escape" && expanded) {
      event.preventDefault();
      close();
      trigger?.focus();
    } else if (key === "ArrowRight" || key === "ArrowLeft") {
      event.preventDefault();
      const next = (index + (key === "ArrowRight" ? 1 : -1) + navItems.length) % navItems.length;
      close();
      nav.current?.querySelectorAll<HTMLElement>(".nav-item")[next]?.focus();
    } else if (trigger && links.length && (key === "ArrowDown" || key === "ArrowUp" ||
      (event.target === trigger && (key === "Enter" || key === " ")))) {
      event.preventDefault();
      const current = links.findIndex((link) => link === event.target);
      const next = key === "ArrowUp"
        ? (current <= 0 ? links.length - 1 : current - 1)
        : (current + 1) % links.length;
      openedByHover.current = false;
      setExpanded(navItems[index].href);
      requestAnimationFrame(() => links[next].focus());
    }
  }

  return (
    <nav
      ref={nav}
      aria-label="Primary"
      className="desktop-nav"
      onPointerLeave={(event) => { if (event.pointerType === "mouse") close(); }}
      onBlur={(event) => {
        setFocused(null);
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      {navItems.map((item, index) => {
        const dropdown = Boolean(item.children?.length);
        const isOpen = item.href === expanded;
        const panelId = item.href === "/products" ? "nav-dropdown-panel" : `nav-panel-${index}`;
        const indicator = indicated === item.href && (
          <motion.span
            className="nav-marker"
            aria-hidden="true"
            layoutId={reduced ? undefined : "nav-marker"}
            transition={{ type: "spring", stiffness: 450, damping: 36 }}
          />
        );

        return (
          <div
            key={item.href}
            className="nav-group"
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              openedByHover.current = dropdown;
              setHovered(item.href);
              setExpanded(dropdown ? item.href : null);
            }}
            onFocus={() => {
              setFocused(item.href);
              if (!isOpen) setExpanded(null);
            }}
            onKeyDown={(event) => handleKey(event, index)}
          >
            {dropdown ? (
              <>
                <button
                  type="button"
                  className="nav-item"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => {
                    // Moving the mouse onto Products opens it before a click arrives.
                    setExpanded(isOpen && !openedByHover.current ? null : item.href);
                    openedByHover.current = false;
                  }}
                >
                  {item.label} <ChevronDown size={14} aria-hidden="true" />
                  {indicator}
                </button>
                <div id={panelId} className="nav-panel" role="region" aria-label={item.label} inert={!isOpen}>
                  <DropdownPanel item={item} onClose={close} />
                </div>
              </>
            ) : (
              <Link
                href={item.href}
                className="nav-item"
                aria-current={active === item ? "page" : undefined}
                onClick={close}
              >
                {item.label}
                {indicator}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
