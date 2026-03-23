// app/men/page.tsx
import ProductListing from "@/components/product/productListing";
import { categoryFilters } from "@/components/constant/categoryData";
import { colorData } from "@/components/constant/color";
import { sizeData } from "@/components/constant/size";
import { clothesProductsWomen } from "@/components/constant/products_women";

export default function Women() {
  return (
    <ProductListing
      pageTitle="Women's clothes"
      products={clothesProductsWomen}
      categories={categoryFilters}
      colors={colorData}
      sizes={sizeData}
    />
  );
}
