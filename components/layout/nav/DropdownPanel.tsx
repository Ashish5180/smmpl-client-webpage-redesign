import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { coverFit, productCover } from "@/components/products/productCover";
import type { NavItem } from "@/lib/site";
import { getNavIcon } from "./NavIcons";

type DropdownPanelProps = {
  item: NavItem;
  onClose: () => void;
};

export function DropdownPanel({ item, onClose }: DropdownPanelProps) {
  const pathname = usePathname();
  return (
    <div className="nav-panel-body">
      {item.children?.map((child) => {
        const Icon = getNavIcon(child.icon);
        const url = child.href === "/products/chrome-plating"
          ? "/hero/chrome-plating.svg"
          : `${child.href}.svg`;
        const cover = productCover({ url, alt: "" });

        return (
          <Link
            key={child.href}
            href={child.href}
            aria-current={pathname === child.href ? "page" : undefined}
            onClick={onClose}
          >
            <span className="nav-thumbnail" aria-hidden="true">
              {cover.url === url ? <Icon className="h-5 w-5" /> : (
                <Image src={cover.url} alt="" fill sizes="64px" className={coverFit(cover.url)} />
              )}
            </span>
            {child.label}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        );
      })}
      <Link href={item.href} onClick={onClose} className="nav-view-all">
        All {item.label} <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  );
}
