// src/hooks/useScrollHeader.ts
import { useState, useEffect } from "react";

interface UseScrollHeaderOptions {
  threshold?: number; // Scroll bao nhiêu px thì đổi (mặc định 80)
  enableOnMobile?: boolean; // Có dùng trên mobile không
}

export default function useScrollHeader({
  threshold = 80,
  enableOnMobile = true,
}: UseScrollHeaderOptions = {}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!enableOnMobile && window.innerWidth < 768) return;

    const handleScroll = () => {
      const shouldBeScrolled = window.scrollY > threshold;
      if (shouldBeScrolled !== scrolled) {
        setScrolled(shouldBeScrolled);
      }
    };

    // Thực thi ngay lần đầu để tránh flash
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled, threshold, enableOnMobile]);

  return scrolled;
}
