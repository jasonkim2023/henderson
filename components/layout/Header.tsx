"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { MobileMenu } from "./MobileMenu";

const navItems = [
  { label: "홈", href: "/" },
  { label: "브랜드", href: "/brand" },
  { label: "제품", href: "/products" },
  { label: "설치방법", href: "/install" },
  { label: "서비스", href: "/service" },
  { label: "상담문의", href: "/contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur shadow-sm border-b border-blue-100"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex-shrink-0">
              <span className={`text-xl font-bold transition-colors ${
                isScrolled ? "text-primary" : "text-white drop-shadow"
              }`}>
                HENDERSON
              </span>
            </Link>

            {/* 데스크탑 네비게이션 */}
            <nav className="hidden md:flex gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`hover:text-accent transition-colors text-sm font-medium ${
                    isScrolled
                      ? "text-primary hover:text-blue-600"
                      : "text-white hover:text-blue-100"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* 모바일 메뉴 버튼 */}
            <button
              className={`md:hidden transition-colors ${
                isScrolled ? "text-primary" : "text-white"
              }`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="메뉴 열기"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* 모바일 메뉴 */}
      {isOpen && <MobileMenu items={navItems} onClose={() => setIsOpen(false)} />}
    </>
  );
}
