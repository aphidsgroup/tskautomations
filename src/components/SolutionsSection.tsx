// import React from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Home, Briefcase, Hospital as HospitalIcon, Hotel } from "lucide-react";

export default function SolutionsSection() {
  const solutions = [
    {
      icon: Home,
      title: "Home Automation",
      description:
        "A mood-driven home where lights, temperature and media sync in harmony to set the perfect ambience.",
      image:
        "https://images.unsplash.com/photo-1608377205619-03a0b4c4e270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwYXV0b21hdGlvbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzYyMzE2MTg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: Briefcase,
      title: "Office Automation",
      description:
        "Work smarter by optimising energy, elevating focus, and centralising control with next generation office automation.",
      image:
        "https://images.unsplash.com/photo-1630283017802-785b7aff9aac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYyMjk5NTYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-blue-500 to-indigo-500",
    },
    {
      icon: HospitalIcon,
      title: "Hospital Automation",
      description:
        "Future-ready automation for healthcare environments that never stop.",
      image:
        "https://images.unsplash.com/photo-1652352568961-143b1ed17746?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGludGVyaW9yJTIwbW9kZXJufGVufDF8fHx8MTc2MjIzMzgwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Hotel,
      title: "Hotel Automation",
      description:
        "Effortless luxury, elevated guest experience through intelligent automation and interactive control.",
      image:
        "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5fGVufDF8fHx8MTc2MjI5NDUxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 mb-16 sm:mb-18 md:mb-20">
          {/* Left Content */}
          <div>
            <div className="flex items-start gap-2 sm:gap-3 mb-4 sm:mb-6">
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                className="mt-1 w-6 h-6 sm:w-7 sm:h-7"
              >
                <path
                  d="M7 3.5L3.5 7V21L7 24.5H10.5L7 21V7L10.5 3.5H7Z"
                  fill="#4FD1C5"
                />
                <path
                  d="M14 7L10.5 10.5V17.5L14 21H17.5L14 17.5V10.5L17.5 7H14Z"
                  fill="#38B2AC"
                />
              </svg>
              <p className="text-gray-700 text-base sm:text-lg">Experience the Future of</p>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
              Control, Comfort, And
              <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-teal-500 to-cyan-500">
                Connectivity
              </span>
            </h2>
          </div>

          {/* Right Content */}
          <div className="flex items-center">
            <p className="text-gray-600 text-base sm:text-lg md:text-xl leading-relaxed">
              No matter the space--home, office, hospital, or hotel--our smart
              automation is designed for every setting bringing convenience,
              control & comfort at your fingertips.
            </p>
          </div>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16 sm:mb-18 md:mb-20">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <div
                key={index}
                className="group relative rounded-3xl overflow-hidden cursor-pointer h-80 sm:h-88 md:h-96 hover:scale-[1.02] transition-all duration-500"
              >
                {/* Background Image */}
                <ImageWithFallback
                  src={solution.image}
                  alt={solution.title}
                  className="w-full h-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-transparent group-hover:from-black/95 transition-all duration-500"></div>

                {/* Content */}
                <div className="absolute inset-0 p-6 sm:p-7 md:p-8 flex flex-col justify-end">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-linear-to-br ${solution.color} mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-500 shadow-lg`}
                  >
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <h3 className="text-2xl sm:text-2xl md:text-3xl text-white mb-2 sm:mb-3 group-hover:translate-y-1 transition-transform duration-300">
                    {solution.title}
                  </h3>
                  <p className="text-gray-200 text-xs sm:text-sm leading-relaxed opacity-90">
                    {solution.description}
                  </p>
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-teal-400 text-sm inline-flex items-center gap-2">
                      Learn More
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Text */}
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed">
            We are proud home automation manufacturers in India, creating
            next-generation Smart Node switches and automation systems designed
            to deliver seamless control and convenience across every space.
          </p>
        </div>
      </div>
    </section>
  );
}
