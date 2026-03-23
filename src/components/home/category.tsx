"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { categoriesItems } from "../constant/categories";
import { featuredData } from "../constant/featured";
import { use } from "react";
import { useRouter } from "next/navigation";

// export default function Category() {
const Category = () => {
  const router = useRouter();

  const handleOnclick = (slug: string) => {
    router.push(`/category/${slug}`);
  };

  return (
    <div className="w-full">
      {/* ─── ITEM 1 ───────────────────────── */}
      <div className="py-24 text-center">
        <h1 className="text-4xl font-semibold">Shop by Category</h1>
      </div>

      {/* ─── ITEM 2 ───────────────────────── */}
      <div className="w-full px-4 py-8 ">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 auto-rows-fr ">
          {categoriesItems.map((item, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center justify-center group cursor-pointer"
              initial={{ opacity: 0, x: -100 }} // bắt đầu từ bên trái
              whileInView={{ opacity: 1, x: 0 }} // trượt vào vị trí
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.2, // mỗi hình chậm hơn hình trước 0.2s → lần lượt trượt
                ease: "easeOut",
              }}
              onClick={() => handleOnclick(item.slug)}
            >
              <div className="relative overflow-hidden rounded-xl shadow-md w-full aspect-square">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={300}
                  height={300}
                  className="
                                        w-full h-full object-cover 
                                        group-hover:scale-110 
                                        transition-transform duration-500"
                />
              </div>
              <p className="mt-3 text-sm sm:text-base font-semibold text-gray-800 text-center line-clamp-2">
                {item.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ─── ITEM 3 (Feature Banners) ───────── */}
      <div className="flex flex-wrap justify-center gap-8 py-24 px-4">
        <div className="grid  sm:grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 auto-rows-fr ">
          {featuredData.map((item, index) => (
            <motion.div
              key={index}
              className="relative max-w-[700px] flex-1 text-center"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.2, // mỗi hình chậm hơn hình trước 0.2s → lần lượt trượt
                ease: "easeOut",
              }}
            >
              <Image
                src={item.img}
                alt={item.title}
                width={700}
                height={600}
                className="w-full h-[600px] object-cover rounded-xl"
              />

              {/* Overlay content */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white">
                <h1 className="text-4xl font-semibold mb-4">{item.title}</h1>
                <motion.button
                  initial={{ opacity: 0, y: 80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 120, damping: 12 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-white text-black text-lg rounded-lg hover:bg-gray-200 transition"
                >
                  {item.button}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Category;
