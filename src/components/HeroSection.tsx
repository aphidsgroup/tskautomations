import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function HeroSection() {
  const [currentService, setCurrentService] = useState(0);
  const intervalRef = useRef<number | undefined>(undefined); // explicitly typed for browser

  const services = [
    {
      title: "Cyber Security",
      description:
        "Transform your living space with intelligent automation solutions",
      image: "./cybersecurity/cybersecurity_banner.png",
    },
    {
      title: "System Inegration (SI)",
      description: "Streamline your workplace with smart office solutions",
      image: "./systemintegration/systemintegration_banner.png",
    },
    {
      title: "Managed IT",
      description: "Advanced automation for industrial and manufacturing needs",
      image: "./managedit/managedit_banner.png",
    },
    {
      title: "Cloud Computing",
      description: "Comprehensive security and surveillance solutions",
      image: "./cloudcomputing/cloudcomputing_banner.png",
    },
    {
      title: "Business Automation",
      description: "Comprehensive security and surveillance solutions",
      image: "./businessautomation/businessautomation_banner.png",
    },
    {
      title: "Level Up",
      description: "IT Essentials 360, One course, all the core skills.",
      image: "./levelup/levelup_banner.png",
    },
  ];

  const startInterval = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentService((prev) => (prev + 1) % services.length);
    }, 10000); // 10 seconds
  };

  // Auto-rotate services
  useEffect(() => {
    startInterval();

    return () => clearInterval(intervalRef.current);
  }, [services.length]);

  const nextService = () => {
    setCurrentService((prev) => (prev + 1) % services.length);
    startInterval();
  };

  const prevService = () => {
    setCurrentService((prev) => (prev - 1 + services.length) % services.length);
    startInterval();
  };

  return (
    <section className="relative min-h-[600px] sm:min-h-[700px] md:min-h-screen pt-20 sm:pt-24 overflow-hidden">
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        {services.map((service, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${index === currentService ? "opacity-100" : "opacity-0"
              }`}
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full sm:object-fill object-cover object-center"
            />
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
        ))}
      </div>

      <div className="container mx-auto pt-32 sm:pt-36 md:pt-40 lg:pt-30 px-4 sm:px-6 py-16 sm:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8">
            {/* Services Carousel */}
            <div className="relative bg-black/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 ">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h3 className="text-white text-base sm:text-lg font-semibold">
                  Our Services
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={prevService}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-teal-500/50 transition-all"
                  >
                    <ChevronLeft className="w-4 h-4 text-white" />
                  </button>
                  <button
                    onClick={nextService}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-teal-500/50 transition-all"
                  >
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentService * 100}%)` }}
                >
                  {services.map((service, index) => (
                    <div key={index} className="w-full shrink-0 space-y-4 sm:space-y-6">
                      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-teal-400 to-cyan-300">
                          {service.title}
                        </span>
                      </h1>
                      <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Indicators */}
              <div className="flex justify-center gap-2 mt-4 sm:mt-6">
                {services.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentService(index)}
                    className={`w-2 h-2 rounded-full transition-all ${index === currentService
                        ? "bg-teal-400 w-6"
                        : "bg-white/50 hover:bg-white/70"
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Content - Empty for balance */}
          {/* <div className="relative flex justify-center items-center"> */}
          {/* You can add additional content here if needed */}
          {/* </div> */}
        </div>

        {/* Navigation Arrows */}
        {/* <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:block">
          <button
            onClick={prevService}
            className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center hover:bg-white/20 hover:border-teal-400/70 transition-all backdrop-blur-sm"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
        </div>
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block">
          <button
            onClick={nextService}
            className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center hover:bg-white/20 hover:border-teal-400/70 transition-all backdrop-blur-sm"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div> */}
      </div>

      {/* Bottom Wave */}
      {/* <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z"
            fill="white"
          />
        </svg>
      </div> */}
    </section>
  );
}
