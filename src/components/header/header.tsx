// app/components/DualHeader.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search } from "lucide-react";
import useScrollHeader from "../hooks/useScrollHeader";
import menuItems from "../constant/menuItems";
import ButtonCart from "./buttonCart";
import ButtonMenu from "./buttonMenu";

export default function DualHeader() {
  const scrolled = useScrollHeader({ threshold: 80 });
  const [showNav, setShowNav] = useState(false);

  const openNav = () => setShowNav(true);
  const closeNav = () => setShowNav(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[10000] transition-all duration-500 w-full shadow-md rounded-b-2xl ${
          scrolled
            ? "bg-gray-700 h-[6vh] backdrop-blur-md shadow-lg"
            : "bg-white h-[6vh]"
        }`}
      >
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="relative flex items-center justify-center h-full">
            {/* Logo trái */}
            <div
              className={`absolute left-0 ${
                scrolled ? "text-white" : "text-black"
              }`}
            >
              <Link href="/">
                <img src="/vite.svg" alt="Logo" className="h-10 w-auto" />
                {/* Bạn có thể thay đổi src tùy theo logo scrolled/white nếu cần */}
              </Link>
            </div>

            {/* Menu chính giữa - chỉ hiển thị trên lg trở lên */}
            <nav className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`font-medium transition-colors hover:text-blue-300 relative inline-block after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-blue-300 after:origin-left after:transition-transform after:duration-300 after:scale-x-0 hover:after:scale-x-100 ${
                    scrolled ? "text-white" : "text-black"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Nút bên phải */}
            <div className="flex items-center space-x-4 absolute right-0">
              {/* Search input - chỉ hiện trên xl */}
              <input
                className={`hidden xl:block rounded-md px-2 py-1 shadow-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  scrolled ? "bg-gray-200 text-black" : "bg-white text-black"
                }`}
                type="text"
                placeholder="Search..."
              />

              {/* Icon Search cho mobile */}
              <Search
                className={`xl:hidden ${
                  scrolled ? "text-white" : "text-black"
                }`}
              />

              {/* Giỏ hàng */}
              <ButtonCart />

              {/* Button Menu (hamburger) - chỉ hiển thị khi menu chính giữa bị ẩn, tức dưới lg */}
              <Menu
                className={`w-8 h-8 cursor-pointer lg:hidden ${
                  scrolled ? "text-white" : "text-black"
                }`}
                onClick={openNav}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu drawer/sidebar */}
      <ButtonMenu showNav={showNav} closeNav={closeNav} />
    </>
  );
}
