import React, { useEffect } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import bannerImg from "/levelup/levelup_banner.png";
// Replace this with your actual icon component import if needed

const serviceDetails = [
  {
    id: "it-essentials",
    category: "Foundations with AI Edge",
    icon: "💡",
    title: "IT Essentials 360°",
    description:
      "One course, all the core skills. Comprehensive foundations to start your IT journey, powered by AI for modern business.",
    features: [
      "Networking Essentials",
      "Next Generation Firewalls",
      "Cyber Security",
      "Cloud Computing",
      "Data Essentials & Analytics",
      "Communication Training",
      "Soft Skills Training",
      "Real-time project experience",
      "Enterprise Practice Lab",
    ],
  },
  {
    id: "career-programs",
    category: "Career Programs from Students to Professionals",
    icon: "🎓",
    title: "Career Programs for Students to Professionals",
    description:
      "Future-ready programs to master Networking, Security, Cloud, DevOps, and Communication skills, with lab cases and career roles.",
    features: [
      "Networking CCNA",
      "NextGen Firewalls",
      "Cyber Security",
      "Cloud Computing",
      "DevOps",
      "Communication & Soft Skills",
    ],
  },
];

const LevelUp: React.FC = () => {
  useEffect(() => {
    if (!window.location.hash.length) {
      window.scrollTo({ top: 0 });
    }
  }, []);

  return (
    <div className="min-h-screen  text-gray-800">
      {/* Banner/Header */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={bannerImg}
            alt="Cloud Computing"
            className="w-full h-full object-fill"
          />
        </div>
      </section>

      {/* Services Section - Detailed Cards Style */}
      <section className="py-8 sm:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {serviceDetails.map((service) => (
              <div
                key={service.id}
                className="flex-1 bg-yellow-300 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-lg flex flex-col justify-center min-h-[300px] sm:min-h-[400px] md:min-h-[550px]"
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl mb-4 sm:mb-6">
                  {service.title}
                </h2>
                <p className="text-gray-600 text-base sm:text-lg mb-4 sm:mb-6">
                  {service.description}
                </p>
                {/* Key Features */}
                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  <ul className="space-y-2 sm:space-y-3">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start font-bold gap-2 w-fit sm:gap-3 text-xs sm:text-sm text-gray-700 transition-transform duration-200 cursor-pointer origin-left hover:scale-130"
                      >
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 shrink-0"></div>
                        <span className="flex-1">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LevelUp;
