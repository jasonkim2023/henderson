import { MessageCircle } from "lucide-react";

interface KakaoButtonProps {
  variant?: "inline" | "floating";
}

export function KakaoButton({ variant = "inline" }: KakaoButtonProps) {
  const kakaoUrl = "https://pf.kakao.com/_xxxxxG/chat";

  if (variant === "floating") {
    return (
      <a
        href={kakaoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#FEE500] text-gray-900 shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200"
        aria-label="카카오톡 상담"
      >
        <MessageCircle size={28} />
      </a>
    );
  }

  return (
    <a
      href={kakaoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 bg-[#FEE500] text-gray-900 px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
    >
      <MessageCircle size={20} />
      카카오톡 상담
    </a>
  );
}
