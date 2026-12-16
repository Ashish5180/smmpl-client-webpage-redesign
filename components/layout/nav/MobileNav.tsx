"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronDown, Phone } from "lucide-react";
import { type NavItem } from "@/lib/site";
import { cn } from "@/lib/utils";
import { DropdownPanel } from "./DropdownPanel";

interface MobileNavProps {
  navItems: NavItem[];
  isOpen: boolean;
  onClose: () => void;
  phone: string;
  trigger: React.RefObject<HTMLButtonElement | null>;
}

export function MobileNav({ navItems, isOpen, onClose, phone, trigger }: MobileNavProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const prevPathnameRef = React.useRef(pathname);
  const [expandedAccordions, setExpandedAccordions] = useState<Record<string, boolean>>({});

  // Automatically close mobile menu ONLY when route actually changes
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  // Lock body scroll while open
  useEffect(() => {
    if (isOpen) {
      const originalStyle = document.body.style.overflow;
      const content = document.querySelectorAll<HTMLElement>(".site > main:not([inert]), .site > footer:not([inert])");
      content.forEach((element) => { element.inert = true; });
      document.body.style.overflow = "hidden";
      return () => {
        content.forEach((element) => { element.inert = false; });
        document.body.style.overflow = originalStyle;
      };
    }
  }, [isOpen]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
        trigger.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, trigger]);

  const toggleAccordion = (label: string) => {
    setExpandedAccordions((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-xs z-40 lg:hidden"
            aria-hidden="true"
          />

          {/* Sheet below the masthead */}
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -8, scale: shouldReduceMotion ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8, scale: shouldReduceMotion ? 1 : 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mobile-menu fixed z-[45] lg:hidden overflow-y-auto bg-paper space-y-4"
          >
            <div className="space-y-1">
              {navItems.map((item, index) => {
                const hasChildren = item.children && item.children.length > 0;
                const isActiveRoute =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));

                if (hasChildren) {
                  const isExpanded = !!expandedAccordions[item.label];
                  return (
                    <div key={item.label} className="border-b border-black/[0.04] last:border-b-0 pb-1">
                      <button
                        type="button"
                        onClick={() => toggleAccordion(item.label)}
                        aria-expanded={isExpanded}
                        aria-controls={"mobile-links-" + index}
                        className="w-full flex items-center justify-between py-3 px-2 rounded-lg text-lg font-semibold text-ink hover:text-brand transition-colors text-left"
                      >
                        <span className="font-heading">{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 text-muted transition-transform duration-200",
                            isExpanded && "rotate-180 text-brand"
                          )}
                        />
                      </button>

                      <motion.div
                        id={"mobile-links-" + index}
                        initial={false}
                        animate={{
                          height: isExpanded ? "auto" : 0,
                          opacity: isExpanded ? 1 : 0,
                        }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.2, ease: "easeInOut" }
                        }
                        inert={!isExpanded}
                        className="overflow-hidden"
                      >
                        <DropdownPanel item={item} onClose={onClose} />
                      </motion.div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={isActiveRoute ? "page" : undefined}
                    onClick={onClose}
                    className={cn(
                      "block py-3 px-2 font-heading text-lg font-semibold text-ink hover:text-brand transition-colors border-b border-black/[0.04] last:border-b-0",
                      isActiveRoute && "text-brand"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Actions: Get a Quote button and Phone Link */}
            <div className="pt-2 space-y-3">
              <Link
                href="/contact"
                onClick={onClose}
                className="action w-full"
              >
                Get a Quote
              </Link>

              {phone && (
                <a
                  href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                  className="flex items-center justify-center gap-2 py-2 text-sm font-semibold text-ink/80 hover:text-ink transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand" />
                  <span>{phone}</span>
                </a>
              )}
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
