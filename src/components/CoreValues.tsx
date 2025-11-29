import { Target, Focus, Lightbulb, Users, Trophy } from "lucide-react";
import { useContact } from "./context/ContactContext";

export function CoreValues() {
  const { openContact } = useContact();
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Core Values Section */}
        <div className="grid lg:grid-cols-[1fr_2fr] gap-0 bg-black rounded-3xl overflow-hidden">
          {/* Left Side - Title */}
          <div className="bg-black text-white p-12 flex flex-col justify-between">
            <div>
              <h2 className="text-4xl mb-4">
                Our Core
                <br />
                <span className="text-[#00D084]">Values</span>
              </h2>
              <p className="text-gray-300 mb-8">
                Guided by purpose and powered by innovation, our values define
                how we think, build, and lead.
              </p>
            </div>
            <button
              onClick={openContact}
              className="px-8 py-3 bg-white text-black rounded-full hover:bg-gray-100 transition-colors w-fit"
            >
              Contact Us
            </button>
          </div>

          {/* Right Side - Values Grid */}
          <div className="bg-black text-white border-l-2 border-white/80">
            <div className="grid grid-cols-3">
              {/* Row 1 */}
              <ValueCard
                icon={<Target className="w-8 h-8" />}
                title="Integrity"
              />
              <ValueCard
                icon={<Focus className="w-8 h-8" />}
                title="Customer Centric"
              />
              <ValueCard
                icon={<Lightbulb className="w-8 h-8" />}
                title="Inventive Mindset"
              />

              {/* Row 2 - Centered */}
              <div className="col-start-1 col-span-3 grid grid-cols-2 border-t border-white/30">
                <ValueCard
                  icon={<Users className="w-8 h-8" />}
                  title="Empowerment"
                />
                <ValueCard
                  icon={<Trophy className="w-8 h-8" />}
                  title="Collective Victory"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
}

function ValueCard({ icon, title }: ValueCardProps) {
  return (
    <div className="p-8 flex flex-col items-center text-center border-r border-white/30 last:border-r-0">
      <div className="w-16 h-16 rounded-full border-2 border-white/20 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg">{title}</h3>
    </div>
  );
}
