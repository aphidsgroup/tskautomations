import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Linkedin } from "lucide-react";

export function MeetOurFounders() {
  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl mb-4">
            Meet our <span className="text-[#00D084]">Founders</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Driven by purpose and powered by passion, meet the visionaries
            shaping the future of smart living.
          </p>
        </div>

        {/* Founders Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Dhruv Patel */}
          <div className="bg-white rounded-3xl p-8 flex flex-col md:flex-row gap-6">
            {/* Photo */}
            <div className="shrink-0">
              <div className="w-48 h-64 rounded-2xl overflow-hidden border-2 border-gray-200">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758691737644-ef8be18256c3?w=400"
                  alt="Dhruv Patel"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6 3L3 6V18L6 21H9L6 18V6L9 3H6Z"
                        fill="#00D084"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl">Dhruv Patel</h3>
                  <p className="text-gray-600 text-sm">
                    Co-Founder, Products & Operations
                  </p>
                </div>
              </div>

              <p className="text-gray-600 mb-6 flex-1">
                Dhruv leads Smart Node's product vision and operations, blending
                innovation with execution. He believes in empowering young
                talent and building a culture of ownership.
              </p>

              <button className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors self-start">
                <Linkedin className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Parth Shah */}
          <div className="bg-white rounded-3xl p-8 flex flex-col md:flex-row gap-6">
            {/* Photo */}
            <div className="shrink-0">
              <div className="w-48 h-64 rounded-2xl overflow-hidden border-2 border-gray-200">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1737574821698-862e77f044c1?w=400"
                  alt="Parth Shah"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6 3L3 6V18L6 21H9L6 18V6L9 3H6Z"
                        fill="#00D084"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl">Parth Shah</h3>
                  <p className="text-gray-600 text-sm">
                    Co-Founder, Sales & Marketing
                  </p>
                </div>
              </div>

              <p className="text-gray-600 mb-6 flex-1">
                When it comes to hitting milestones regularly, no one knows this
                game better than Parth. His dictionary starts and ends with the
                word growth.
              </p>

              <button className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors self-start">
                <Linkedin className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
