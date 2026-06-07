"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-slate-900 to-blue-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* 회사 정보 */}
          <div>
            <h3 className="text-lg font-bold mb-4">HENDERSON</h3>
            <p className="text-sm opacity-90">
              프리미엘 사각 싱크볼 전문 브랜드
            </p>
          </div>

          {/* 빠른 링크 */}
          <div>
            <h4 className="font-semibold mb-4">빠른 링크</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products" className="hover:text-accent transition-colors">
                  제품 보기
                </Link>
              </li>
              <li>
                <Link href="/brand" className="hover:text-accent transition-colors">
                  브랜드 소개
                </Link>
              </li>
              <li>
                <Link href="/install" className="hover:text-accent transition-colors">
                  설치 가이드
                </Link>
              </li>
              <li>
                <Link href="/service" className="hover:text-accent transition-colors">
                  A/S & FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* 문의 */}
          <div>
            <h4 className="font-semibold mb-4">상담 문의</h4>
            <a
              href="https://pf.kakao.com/_xxxxxG/chat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#FEE500] text-gray-900 px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              <MessageCircle size={18} />
              카카오톡 상담
            </a>
          </div>
        </div>

        {/* 사업자 정보 */}
        <div className="border-t border-primary-foreground/20 pt-8 text-xs opacity-75">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="font-semibold mb-1">상호명</p>
              <p>주식회사 에이블</p>
            </div>
            <div>
              <p className="font-semibold mb-1">본사</p>
              <p>경기도 고양시 덕산로 246, 다동</p>
            </div>
          </div>
          <div>
            <p className="font-semibold mb-1">사업자등록번호</p>
            <p>758-86-00160</p>
          </div>
        </div>

        {/* 저작권 */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-xs opacity-60">
          <p>&copy; {currentYear} HENDERSON. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
