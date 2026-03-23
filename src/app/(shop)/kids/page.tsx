// app/men/page.tsx
import ProductListing from "@/components/product/productListing";
import { categoryFilters } from "@/components/constant/categoryData";
import { colorData } from "@/components/constant/color";
import { sizeData } from "@/components/constant/size";
import { clothesProductsKid } from "@/components/constant/products_kid";

export default function Men() {
  return (
    <ProductListing
      pageTitle="Kids's clothes"
      products={clothesProductsKid}
      categories={categoryFilters}
      colors={colorData}
      //   sizes={sizeData}
    />
  );
}
