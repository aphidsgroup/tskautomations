import { Lightbulb, Mountain } from "lucide-react";

export function VisionMission() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Heading */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative p-2 rounded-full bg-gray-800 border border-gray-700 group-hover:border-teal-400 transition-colors duration-300">
                <img
                  src="./logo_2.png"
                  alt="TSK Automations"
                  className="w-9 h-9 object-contain"
                />
              </div>
            </div>
            <h2 className="text-5xl">
              <span className="text-[#00D084]">Innovating</span>
              <br />
              Today to
              <br />
              Empower
              <br />
              Tomorrow's
              <br />
              Smart Living
            </h2>
          </div>

          {/* Right Side - Vision & Mission Cards */}
          <div className="space-y-6">
            {/* Our Vision */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h3 className="text-2xl mb-3">Our Vision</h3>
              <p className="text-gray-600">
                The purpose is to make the life of people Smarter & Better.
              </p>
            </div>

            {/* Our Mission */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4">
                <Mountain className="w-6 h-6" />
              </div>
              <h3 className="text-2xl mb-3">Our Mission</h3>
              <p className="text-gray-600">
                The mission is to be the leading player in the IoT-based
                Electrical industry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
