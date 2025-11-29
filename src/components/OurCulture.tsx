import { ImageWithFallback } from "./figma/ImageWithFallback";

const cultureImages = {
  left: [
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400",
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400",
  ],
  right: [
    "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400",
    "https://images.unsplash.com/photo-1528605105345-5344ea20e269?w=400",
    "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400",
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400",
  ],
  center: "https://images.unsplash.com/photo-1690192123455-6337e6db4179?w=800",
};

export function OurCulture() {
  return (
    <section className="bg-white py-8 sm:py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-[300px_1fr_300px] gap-6 md:gap-8 items-center">
          {/* Left Images - Hidden on mobile, visible on lg+ */}
          <div className="hidden lg:grid grid-cols-2 gap-3">
            {cultureImages.left.map((image, index) => (
              <div
                key={`left-${index}`}
                className="rounded-2xl overflow-hidden aspect-square"
              >
                <ImageWithFallback
                  src={image}
                  alt={`Culture image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Center Content */}
          <div className="flex flex-col items-center justify-center gap-6 md:gap-8 w-full">
            {/* Heading Section */}
            <div className="text-center w-full">
              <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">
                Our <span className="text-[#00D084]">Culture</span>
              </h2>
              <p className="text-gray-600 text-sm sm:text-base max-w-md mx-auto px-4 sm:px-0">
                Much like our wireless automation, our people are connected with
                unseen wires of bonding, trust, integrity, and empathy.
              </p>
            </div>

            {/* Mobile Top Images - Only visible on mobile */}
            <div className="grid grid-cols-2 gap-3 sm:hidden w-full max-w-md mx-auto">
              {cultureImages.left.slice(0, 2).map((image, index) => (
                <div
                  key={`mobile-top-${index}`}
                  className="rounded-2xl overflow-hidden aspect-square"
                >
                  <ImageWithFallback
                    src={image}
                    alt={`Culture image ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Center Large Image with Text Overlay */}
            <div className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden aspect-video max-w-4xl mx-auto">
              <ImageWithFallback
                src={cultureImages.center}
                alt="Team celebration"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h3 className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center px-4">
                  WE CELEBRATED
                </h3>
              </div>
            </div>

            {/* Mobile Bottom Images - Only visible on mobile */}
            <div className="grid grid-cols-2 gap-3 sm:hidden w-full max-w-md mx-auto">
              {cultureImages.right.slice(0, 2).map((image, index) => (
                <div
                  key={`mobile-bottom-${index}`}
                  className="rounded-2xl overflow-hidden aspect-square"
                >
                  <ImageWithFallback
                    src={image}
                    alt={`Culture image ${index + 5}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Images - Hidden on mobile, visible on lg+ */}
          <div className="hidden lg:grid grid-cols-2 gap-3">
            {cultureImages.right.map((image, index) => (
              <div
                key={`right-${index}`}
                className="rounded-2xl overflow-hidden aspect-square"
              >
                <ImageWithFallback
                  src={image}
                  alt={`Culture image ${index + 5}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Tablet Images - Visible on sm and md screens */}
          <div className="hidden sm:flex lg:hidden w-full col-span-2 justify-center gap-4 mt-6">
            <div className="grid grid-cols-2 gap-3 max-w-xs">
              {cultureImages.left.slice(0, 2).map((image, index) => (
                <div
                  key={`tablet-left-${index}`}
                  className="rounded-2xl overflow-hidden aspect-square"
                >
                  <ImageWithFallback
                    src={image}
                    alt={`Culture image ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 max-w-xs">
              {cultureImages.right.slice(0, 2).map((image, index) => (
                <div
                  key={`tablet-right-${index}`}
                  className="rounded-2xl overflow-hidden aspect-square"
                >
                  <ImageWithFallback
                    src={image}
                    alt={`Culture image ${index + 5}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
