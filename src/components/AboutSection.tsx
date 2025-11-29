import { Building2, Users, Globe, Handshake } from "lucide-react";
import { HashLink } from "react-router-hash-link";

export default function AboutSection() {
  const stats = [
    { icon: Building2, value: "100+", label: "Devices Installed" },
    { icon: Users, value: "50K+", label: "App Users" },
    { icon: Globe, value: "200+", label: "Cities" },
    { icon: Handshake, value: "500+", label: "Partners" },
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8">
          <img
            src="./logo_2.png"
            alt=""
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-13 md:h-13 bg-black rounded-full"
          />
          <p className="text-gray-700 text-base sm:text-lg">
            Experience the Simplicity of Home Automation with Smart Node
          </p>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-12 sm:mb-14 md:mb-16 max-w-4xl leading-tight">
          The Fastest, Growing Home
          <br />
          Automation Company in India
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-16 sm:mb-18 md:mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="relative group">
                <div className="text-center p-4 sm:p-6 md:p-8 rounded-2xl bg-linear-to-br from-gray-50 to-white border border-gray-100 hover:border-teal-200 hover:shadow-xl transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-teal-50 mb-3 sm:mb-4 group-hover:bg-teal-100 transition-colors">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-teal-600" />
                  </div>
                  <div className="text-3xl sm:text-4xl md:text-5xl mb-2 bg-linear-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 text-sm sm:text-base">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mb-10 sm:mb-12">
          <div className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">As featured in</div>
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8 flex-wrap">
            <div className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 border border-gray-200 rounded-lg text-gray-400 hover:border-gray-300 transition-colors text-sm sm:text-base">
              SiliconIndia
            </div>
            <div className="px-6 py-3 border border-gray-200 rounded-lg text-gray-400 hover:border-gray-300 transition-colors">
              Startup Talky
            </div>
            <div className="px-6 py-3 border border-gray-200 rounded-lg text-gray-400 hover:border-gray-300 transition-colors">
              YourStory
            </div>
          </div>
        </div>

        <button className="bg-black text-white px-8 sm:px-10 py-3 sm:py-4 rounded-lg hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl text-sm sm:text-base">
          <HashLink smooth to={"/#about-us"}>
            About Us
          </HashLink>
        </button>
      </div>
    </section>
  );
}
