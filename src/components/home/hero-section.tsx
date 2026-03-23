import Image from "next/image";

const HeroSection = () => {
  return (
    <div className="relative left-0 right-0 h-screen w-full overflow-hidden md:h-[80vh]">
      <Image
        src="/banner.png"
        alt="Hero Banner"
        fill
        priority
        className="object-cover object-center "
        style={{
          objectFit: "cover",
          objectPosition: "center center",
        }}
      />

      {/* Optional: lớp overlay tối để chữ nổi bật hơn */}
      <div className="absolute inset-0 bg-black/30 md:bg-black/40" />

      {/* Nội dung text nếu có */}
      <div className="absolute inset-0 flex items-center">
        <div className="w-full px-6 md:px-12 lg:px-20">
          <div className="w-fit text-left">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-none tracking-tight">
              Welcome
            </h1>
            {/* <p className="text-lg md:text-2xl lg:text-3xl text-white font-bold opacity-90 mb-8 md:mb-12">
              Enjoy
            </p> */}
            {/* Nút SHOP NOW */}
            <button className="inline-block">
              <span
                className="bg-white text-black font-bold 
                         text-xl md:text-2xl lg:text-3xl
                         px-10 py-4 md:px-14 md:py-5 
                         rounded-full shadow-2xl 
                         hover:scale-105 transition-all duration-300"
              >
                SHOP NOW
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
