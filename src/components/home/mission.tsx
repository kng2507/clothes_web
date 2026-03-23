import Image from "next/image";

const Mission = () => {
  return (
    <div>
      {/* mission */}
      <div className="relative left-0 right-0 h-50 w-full overflow-hidden md:h-[80vh]">
        <div className="mission-img">
          <Image
            src="/mission.png"
            alt="mission"
            fill
            priority
            className="object-cover object-center"
            style={{
              objectFit: "cover",
              objectPosition: "center center",
            }}
          />
          <div className="absolute inset-0 bg-black/30 md:bg-black/30" />

          <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
            <h1 className="text-xl md:text-3xl lg:text-5xl font-bold text-white mb-4 md:mb-6 leading-none tracking-tight">
              We're on a Mission To Clean Up the Industry
            </h1>
            <p>Read about our progress in our latest Impact Report</p>
            <button
              className="bg-white text-black font-bold 
                         text-xl md:text-2xl lg:text-3xl
                         px-10 py-4 md:px-14 md:py-5 
                         rounded-full shadow-2xl 
                         hover:scale-105 transition-all duration-300"
            >
              LEARN MORE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Mission;
