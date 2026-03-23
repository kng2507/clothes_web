"use client";

import { clothesProductsAll } from "@/components/constant/products_all";
import Image from "next/image";
import { useParams } from "next/navigation";
import { CiGift } from "react-icons/ci";
import { FiBox } from "react-icons/fi";
import { LiaCarSideSolid } from "react-icons/lia";

export default function DetailsClothes() {
  const params = useParams();

  // Lấy giỏ hàng từ localStorage
  // const currentCart =
  //   typeof window !== "undefined"
  //     ? JSON.parse(localStorage.getItem("cartItems") || "[]")
  //     : [];
  const productId = Number(params?.id);
  const product = clothesProductsAll.find((item: any) => item.id === productId);

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl text-gray-600">Product not found!</p>
      </div>
    );
  }

  const galleryImages = product.gallery?.length
    ? product.gallery
    : [product.img];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-10 lg:py-20 flex flex-col lg:flex-row gap-10 lg:gap-16">
      {/* === PHẦN HÌNH ẢNH === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 w-full max-w-xl lg:sticky lg:top-24">
        {galleryImages.map((img, index) => (
          <div
            key={index}
            // className="w-full rounded-lg border border-gray-300 hover:scale-105 hover:shadow-xl transition duration-300"
            className="w-full rounded-lg hover:scale-105 hover:shadow-xl transition duration-300 relative aspect-square overflow-hidden border border-gray-300"
          >
            <Image
              src={img}
              alt={`${product.title1} - Hình ${index + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
              className="object-cover "
            />
          </div>
        ))}
        {galleryImages.length < 4 &&
          Array(4 - galleryImages.length)
            .fill(0)
            .map((_, i) => (
              <div
                key={`placeholder-${i}`}
                // className="w-full rounded-lg border border-gray-300 hover:scale-105 hover:shadow-xl transition duration-300"
                className="aspect-square bg-gray-100 rounded-lg border border-gray-300 flex items-center justify-center"
              >
                <span className="text-gray-400 text-sm">No image</span>
              </div>
            ))}
      </div>
      {/* <div className="grid grid-cols-2 gap-4 md:gap-6 max-w-2xl">
        <img
          src={"/detail1.png"}
          alt="Product view 1"
          className="w-full rounded-lg border border-gray-300 hover:scale-105 hover:shadow-xl transition duration-300"
        />
        <img
          src="/detail2.png"
          alt="Product view 2"
          className="w-full rounded-lg border border-gray-300 hover:scale-105 hover:shadow-xl transition duration-300"
        />
        <img
          src="/detail3.png"
          alt="Product view 3"
          className="w-full rounded-lg border border-gray-300 hover:scale-105 hover:shadow-xl transition duration-300"
        />
        <img
          src="/detail4.png"
          alt="Product view 4"
          className="w-full rounded-lg border border-gray-300 hover:scale-105 hover:shadow-xl transition duration-300"
        />
      </div> */}

      {/* === PHẦN MÔ TẢ === */}
      <div className="flex-1 min-w-[350px] max-w-2xl flex flex-col gap-8">
        {/* Tên + Giá */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
          <h1 className="text-3xl lg:text-4xl font-semibold leading-tight">
            {product.title1}
          </h1>
          <p className="text-2xl font-bold">{product.title2}</p>
        </div>

        {/* Màu + Size */}
        <div className="mt-4">
          <div className="flex gap-6 mb-5 text-lg">
            <p className="font-medium">Black</p>
            <p className="font-medium">Blue</p>
          </div>

          <div className="flex gap-3">
            {["36", "38", "40", "42"].map((size) => (
              <button
                key={size}
                className="border border-gray-600 px-5 py-2 rounded-md hover:bg-black hover:text-white transition"
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Nút Add to Bag */}
        <button className="cursor-pointer bg-black text-white hover:bg-gray-800 px-8 py-3 rounded-md text-lg font-semibold w-full transition duration-200">
          ADD TO BAG
        </button>
        <hr className="border-gray-300" />

        {/* Vận chuyển & Dịch vụ */}
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="text-3xl text-gray-800 flex-shrink-0">
              <LiaCarSideSolid />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Free Shipping</h3>
              <p className="text-gray-600">
                On all U.S orders over $100.{" "}
                <span className="underline">Learn more.</span>
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="text-3xl text-gray-800 flex-shrink-0">
              <FiBox />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Easy Returns</h3>
              <p className="text-gray-600">
                Extended returns through January 31.{" "}
                <span className="underline">Returns Details.</span>
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="text-3xl text-gray-800 flex-shrink-0">
              <CiGift />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Send It As A Gift</h3>
              <p className="text-gray-600">
                Add a free personalized note during checkout.
              </p>
            </div>
          </div>
        </div>

        <hr className="border-gray-300" />

        {/* Mô tả sản phẩm */}
        <div className="space-y-4 leading-relaxed">
          <h3 className="text-xl font-semibold">
            Part shirt, part jacket, all style
          </h3>
          <p>Details item......</p>
        </div>

        <hr className="border-gray-300" />

        {/* Fit & Sustainability */}
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-2">Fit</h3>
            <p className="text-gray-600">Question about fit?</p>
          </div>
          <hr className="border-gray-300" />
          <div>
            <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
            <p className="text-gray-600">Recycle</p>
          </div>
        </div>
      </div>
    </div>
  );
}
