// src/components/ScrollToTopButton.tsx
"use client";

import { FaArrowUp } from "react-icons/fa";
import { useScrollToTop } from "../hooks/useScrollToTop";

export default function ScrollToTopButton() {
  const { isVisible, scrollToTop } = useScrollToTop(300);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={scrollToTop}
        aria-label="Cuộn lên đầu trang"
        className="bg-black text-white rounded-full w-14 h-14 flex items-center justify-center shadow-2xl hover:bg-gray-800 hover:shadow-blue-500/30 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/50 animate-bounce"
      >
        <FaArrowUp className="w-6 h-6" />
      </button>
    </div>
  );
}
