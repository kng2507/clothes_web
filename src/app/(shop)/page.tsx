import Headers from "@/components/header/header";
import HeroSection from "@/components/home/hero-section";
import Head from "next/head";
import Category from "@/components/home/category";
import Mission from "@/components/home/mission";

export default function HomePage() {
  return (
    <>
      <main className="pt-20">
        {/* Nội dung trang chính */}
        <section>
          <HeroSection />
          <Category />
          <Mission />
        </section>
      </main>
    </>
  );
}
