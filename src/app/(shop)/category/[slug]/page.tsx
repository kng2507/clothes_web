"use client";

import { categoriesItems } from "@/components/constant/categories";
import { categoryFilters } from "@/components/constant/categoryData";
import { colorData } from "@/components/constant/color";
import { clothesProductsAll } from "@/components/constant/products_all";
import { clothesProductsMen } from "@/components/constant/products_men";
import ProductListing from "@/components/product/productListing";
import { useParams } from "next/navigation";

// import AllClothes from "@/men/men";

export default function CateogryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const currentCategory = categoriesItems.find((item) => item.slug === slug);

  if (!currentCategory) {
    return <div>Category not found</div>;
  }

  const filteredProducts = clothesProductsAll.filter(
    (product) => product.idCategory === currentCategory.id
  );

  if (filteredProducts.length === 0) {
    return <div className="pt-20 text-center">Coming soon...</div>;
  }
  return (
    <>
      <main className="pt-20">
        {/* Nội dung trang chính */}
        <section>
          <ProductListing
            pageTitle={currentCategory.title}
            products={filteredProducts}
            categories={categoryFilters}
            colors={colorData}
            //   sizes={sizeData}
          />
        </section>
      </main>
    </>
  );
}
