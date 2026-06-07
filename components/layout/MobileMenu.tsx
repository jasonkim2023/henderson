"use client";

import Link from "next/link";

interface MobileMenuProps {
  items: { label: string; href: string }[];
  onClose: () => void;
}

export function MobileMenu({ items, onClose }: MobileMenuProps) {
  return (
    <div className="fixed inset-0 top-16 z-30 bg-primary md:hidden">
      <nav className="flex flex-col gap-1 p-4">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="block px-4 py-3 text-primary-foreground hover:bg-primary-foreground/10 rounded-lg transition-colors font-medium"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
