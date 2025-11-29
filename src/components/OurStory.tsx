import { ImageWithFallback } from "./figma/ImageWithFallback";
import storyImage from "/ourstory.png";

export function OurStory() {
  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl p-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Side - Story Intro & Image */}
            <div>
              <h2 className="text-4xl mb-6">
                Our <span className="text-[#00D084]">Story</span>
              </h2>
              <p className="text-gray-600 mb-8">
                From humble beginnings to automating 20000+ homes across India
                in a few years, our journey has truly skyrocketed.
              </p>

              <div className="relative">
                <ImageWithFallback
                  src={storyImage}
                  alt="Our Journey"
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Right Side - Timeline */}
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-300"></div>

              {/* 2022 */}
              <div className="mb-12 pl-8 relative">
                <div className="absolute left-0 top-2 w-2 h-2 bg-black rounded-full -translate-x-[3.5px]"></div>
                <div className="text-2xl mb-4">2022</div>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full shrink-0"></span>
                    <span>
                      Moved to our new factory and expanded our manufacturing
                      space significantly
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full shrink-0"></span>
                    <span>
                      Established full control over production quality and
                      delivery timelines
                    </span>
                  </li>
                </ul>
              </div>

              {/* 2021 */}
              <div className="mb-12 pl-8 relative">
                <div className="absolute left-0 top-2 w-2 h-2 bg-black rounded-full -translate-x-[3.5px]"></div>
                <div className="text-2xl mb-4">2021</div>
                <div className="mb-3">Focused on deep penetration in India</div>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full shrink-0"></span>
                    <span>
                      Made our products compatible with wired & AV controllers
                      like Control4, Crestron and Elan
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full shrink-0"></span>
                    <span>
                      Added more than 150+ Channel partners across India
                    </span>
                  </li>
                </ul>
              </div>

              {/* 2020 */}
              <div className="pl-8 relative">
                <div className="absolute left-0 top-2 w-2 h-2 bg-black rounded-full -translate-x-[3.5px]"></div>
                <div className="text-2xl mb-4">2020</div>
                <div className="mb-3">
                  Formed Smart Node Automations Pvt. Ltd.
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full shrink-0"></span>
                    <span>Increased our home automation product portfolio</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full shrink-0"></span>
                    <span>Added 100+ channel partners</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-black rounded-full shrink-0"></span>
                    <span>Faced Covid time, created smart hand</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
