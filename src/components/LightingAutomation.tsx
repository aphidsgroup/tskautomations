import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowRight } from "lucide-react";

const lightingBgImg =
  "https://images.unsplash.com/photo-1572714792868-c203eaf84b43?w=800";
const touchPanelImg =
  "https://images.unsplash.com/photo-1695045752285-ba5391984f86?w=600";
const curtainImg =
  "https://images.unsplash.com/photo-1661882217431-b64b303fb1d0?w=600";

export function LightingAutomation() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[350px_1fr] gap-6">
          {/* Left Hero Card */}
          <div className="relative rounded-3xl overflow-hidden h-[500px]">
            <ImageWithFallback
              src={lightingBgImg}
              alt="Lighting Automation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40"></div>
            <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
              <div>
                <h3 className="text-2xl mb-4">
                  Lighting
                  <br />
                  Automation
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-6 bg-white rounded-full flex items-center px-1">
                    <div className="w-4 h-4 bg-black rounded-full"></div>
                  </div>
                  <span className="text-sm">ON</span>
                </div>
                <p className="text-sm mb-2">Lighting Automation</p>
              </div>
              <button className="px-6 py-2 bg-white text-black rounded-full hover:bg-gray-100 transition-colors w-fit">
                View More
              </button>
            </div>
          </div>

          {/* Right Products Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Smart Device */}
            <ProductCard
              image="https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=400"
              title="Smart Device"
            />

            {/* Remote Device */}
            <ProductCard
              image="https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400"
              title="Remote Device"
            />

            {/* DALI */}
            <ProductCard
              image="https://images.unsplash.com/photo-1558346547-4439dd744fa9?w=400"
              title="DALI"
            />

            {/* Curtain Automation */}
            <ProductCard image={curtainImg} title="Curtain Automation" />

            {/* Touch Panel */}
            <ProductCard image={touchPanelImg} title="Touch Panel" />

            {/* RGBW Controller */}
            <ProductCard
              image="https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400"
              title="RGBW Controller"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProductCardProps {
  image: string;
  title: string;
}

function ProductCard({ image, title }: ProductCardProps) {
  return (
    <div className="bg-gray-50 rounded-2xl overflow-hidden flex flex-col min-h-[200px]">
      <div className="flex-1 relative">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover absolute inset-0"
        />
      </div>
      <div className="p-6 flex items-center justify-between bg-gray-50">
        <span className="text-sm">{title}</span>
        <button className="w-6 h-6 rounded-full bg-black flex items-center justify-center flex-shrink-0">
          <ArrowRight className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  );
}
