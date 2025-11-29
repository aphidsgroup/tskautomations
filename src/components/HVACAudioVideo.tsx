import { ImageWithFallback } from "./figma/ImageWithFallback";

const irEmitterImg =
  "https://images.unsplash.com/photo-1658713981078-cc13b54dd40c?w=800";

export function HVACAudioVideo() {
  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-center text-4xl mb-16">
          HVAC / <span className="text-[#00D084]">Audio-Video</span>
        </h2>

        {/* Grid Layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Info Card */}
          <div className="bg-white rounded-2xl p-8">
            <h3 className="text-2xl mb-4">
              Infrared Intelligence for Centralised Control
            </h3>
            <p className="text-gray-600 mb-4">
              Turn your old and outdated devices into smart, connected systems.
              With our IR Emitter and IR Blaster, you can control your TV, AC,
              and more via a phone app or through voice assistant.
            </p>
            <p className="text-gray-600 mb-6">
              Our infrared solutions seamlessly integrate into your smart home,
              enabling wireless control across multiple rooms and devices.
            </p>
            <button className="px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors">
              View More
            </button>
          </div>

          {/* IRE Card */}
          <div className="bg-white rounded-2xl p-8 flex flex-col">
            <h4 className="text-2xl mb-2">IRE</h4>
            <p className="text-gray-600 mb-6">IR Emitter</p>
            <div className="flex-1 flex items-center justify-center mb-6 overflow-hidden rounded-xl">
              <ImageWithFallback
                src={irEmitterImg}
                alt="IR Emitter"
                className="w-full h-full object-cover"
              />
            </div>
            <button className="px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors">
              View More
            </button>
          </div>

          {/* IRB Card */}
          <div className="bg-white rounded-2xl p-8 flex flex-col">
            <h4 className="text-2xl mb-2">IRB</h4>
            <p className="text-gray-600 mb-6">IR Blaster</p>
            <div className="flex-1 flex items-center justify-center mb-6 overflow-hidden rounded-xl">
              <ImageWithFallback
                src={irEmitterImg}
                alt="IR Blaster"
                className="w-full h-full object-cover"
              />
            </div>
            <button className="px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors">
              View More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
