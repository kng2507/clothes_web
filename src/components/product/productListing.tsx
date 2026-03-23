// components/ProductListing/ProductListing.tsx
"use client";

import Image from "next/image";
import { MdTune } from "react-icons/md";
import { BiCart } from "react-icons/bi";

import { useProductListingLogic } from "../hooks/useProductListing";
import { ProductListingProps } from "../types/productTypes";
import { useCartStore } from "../store/cart.store";
import { message } from "antd";

export default function ProductListing({
  pageTitle,
  products,
  categories,
  colors = [],
  sizes = [],
}: ProductListingProps) {
  const {
    filteredProducts,
    activeFilterCount,
    isFilterOpen,
    tempCategories,
    tempColors,
    previewCount,
    openFilter,
    closeFilter,
    applyFilters,
    clearFilters,
    toggleTempCategory,
    toggleTempColor,
    // addToCart,
    goToDetail,
  } = useProductListingLogic(products, categories, colors.length);
  const { addToCart, setOpenCartForm } = useCartStore();

  // Hàm xử lý thêm vào giỏ hàng - ĐƯỢC VIẾT LẠI HOÀN TOÀN
  const handleAddToCart = (item: any) => (e: React.MouseEvent) => {
    e.stopPropagation(); // ← Quan trọng: ngăn click lan lên card → tránh nhảy trang chi tiết

    // Chuẩn bị dữ liệu sản phẩm phù hợp với CartItem interface
    const productToAdd = {
      id: item.id,
      name: item.title1,
      price: parseFloat(
        // Nếu title2 là string kiểu "1.200.000 ₫" hoặc "1200000"
        String(item.title2).replace(/[^0-9.-]+/g, "")
      ),
      // Có thể thêm các field khác nếu muốn hiển thị trong giỏ
      // img: item.img,
      // description: item.description,
    };

    addToCart(productToAdd);
    setOpenCartForm(true); // ← Mở modal giỏ hàng ngay lập tức
  };

  return (
    <>
      {/* ==================== MAIN CONTENT ==================== */}
      <div className="max-w-screen-2xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-8">
          <p className="text-3xl font-bold">
            {pageTitle} ({filteredProducts.length})
          </p>

          <button
            onClick={openFilter}
            className="flex items-center gap-3 text-black px-6 py-4 hover:cursor-pointer"
          >
            <MdTune className="text-xl" />
            Filters
            {activeFilterCount > 0 && (
              <span className="ml-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Grid sản phẩm */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              onClick={goToDetail(item.id)}
              className="group bg-white rounded-2xl overflow-hidden shadow-md cursor-pointer transition-all hover:shadow-2xl hover:scale-[1.02]"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.title1}
                  width={500}
                  height={600}
                  className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <button
                  onClick={handleAddToCart(item)}
                  className="absolute bottom-4 right-4 bg-blue-400 hover:bg-blue-700 text-white px-6 py-3 rounded-full shadow-lg font-medium text-sm transform transition-all duration-1000 translate-y-16 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 flex items-center gap-2 z-10 cursor-pointer"
                >
                  <BiCart className="w-5 h-5" />
                  Add to Cart
                </button>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg text-gray-800 line-clamp-2">
                  {item.title1}
                </h3>
                <p className="text-xl font-bold mt-2">{item.title2}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-500 mb-4">
              No products found matching the selected filters.
            </p>
            <button
              onClick={clearFilters}
              className="text-blue-600 underline text-lg"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* ==================== FILTER DRAWER ==================== */}
      {isFilterOpen && (
        <div className="fixed inset-0 bg-[#262627d9] z-50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full overflow-y-auto shadow-2xl mt-7">
            <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold">Filters</h2>
              <button
                onClick={closeFilter}
                className="text-4xl font-light hover:text-gray-600"
              >
                x
              </button>
            </div>

            <div className="p-6 space-y-10">
              {/* Category */}
              {categories.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Category</h3>
                  <div className="space-y-3">
                    {categories.map((cat, index) => (
                      <label
                        key={index}
                        className="flex items-center gap-3 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={tempCategories[index]}
                          onChange={() => toggleTempCategory(index)}
                          className="w-5 h-5 text-black rounded focus:ring-black"
                        />
                        <span className="text-lg">{cat.title}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Color */}
              {colors.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Color</h3>
                  <div className="grid grid-cols-4 gap-4">
                    {colors.map((color, index) => (
                      <button
                        key={index}
                        onClick={() => toggleTempColor(index)}
                        className={`w-14 h-14 rounded-full ${
                          color.bg
                        } transition-all ${
                          tempColors[index]
                            ? "ring-4 ring-black ring-offset-4 scale-110"
                            : "ring-2 ring-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size */}
              {sizes.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Size</h3>
                  <div className="grid grid-cols-4 gap-3">
                    {sizes.map((s, i) => (
                      <div
                        key={i}
                        className="bg-gray-200 text-center py-3 rounded-lg font-medium"
                      >
                        {s.title2}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="sticky bottom-0 bg-white border-t p-6 flex gap-4">
              <button
                onClick={clearFilters}
                className="flex-1 border-2 border-black py-4 rounded-xl font-bold hover:bg-gray-100 transition"
              >
                Clear all
              </button>
              <button
                onClick={applyFilters}
                className="flex-1 bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition"
              >
                View {previewCount} products
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
