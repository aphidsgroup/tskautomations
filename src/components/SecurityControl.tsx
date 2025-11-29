import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowRight } from "lucide-react";

const doorControllerImg =
  "https://images.unsplash.com/photo-1697382608786-bcf4c113b86e?w=800";
const gateControllerImg =
  "https://images.unsplash.com/photo-1761479140530-35cafe7a1d7c?w=800";

export function SecurityControl() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-center text-4xl mb-16">
          <span className="text-[#00D084]">Security</span> Control
        </h2>

        {/* Grid Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Products Grid */}
          <div className="grid grid-cols-2 gap-6">
            {/* Door Controller */}
            <div className="flex flex-col items-center">
              <div className="w-full aspect-square rounded-full bg-gray-100 overflow-hidden mb-6 flex items-center justify-center">
                <ImageWithFallback
                  src={doorControllerImg}
                  alt="Door Controller"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">Door Controller</span>
                <button className="w-6 h-6 rounded-full bg-black flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Gate Controller */}
            <div className="flex flex-col items-center">
              <div className="w-full aspect-square rounded-full bg-gray-100 overflow-hidden mb-6 flex items-center justify-center">
                <ImageWithFallback
                  src={gateControllerImg}
                  alt="Gate Controller"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">Gate Controller</span>
                <button className="w-6 h-6 rounded-full bg-black flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-3xl mb-4">
              Smart Access,
              <br />
              Secured Spaces
            </h3>
            <p className="text-gray-600 mb-6">
              Combining reliability with innovation, our smart controllers for
              doors and gates manage access smoothly while adding an extra layer
              of security for your facility or home.
            </p>
            <button className="px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors">
              View More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
