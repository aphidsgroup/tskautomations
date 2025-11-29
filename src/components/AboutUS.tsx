import { ImageWithFallback } from "./figma/ImageWithFallback";
import { VisionMission } from "./VisionMission";
import { OurStory } from "./OurStory";
import { CoreValues } from "./CoreValues";
import { OurCulture } from "./OurCulture";
import { MeetOurFounders } from "./MeetOurFounders";
import bannerImage from "/aboutus.jpg";

export function AboutUs() {
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={bannerImage}
            alt="About Us"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl">
            About <span className="text-[#00D084]">Us</span>
          </h1>
        </div>
      </section>

      {/* Page Content */}
      <VisionMission />
      <OurStory />
      <CoreValues />
      <MeetOurFounders />
      <OurCulture />
    </div>
  );
}
