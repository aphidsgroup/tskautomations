import React, { useState, useRef, useEffect } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Sparkles, X } from "lucide-react";
import heroBackground from "/systemintegration/systemintegration_banner.png";

interface SolutionCard {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  keyFeatures: string[];
  fullDescription: string;
}

const infrastructureSolutions: SolutionCard[] = [
  {
    title: "Intelligent Infrastructure",
    subtitle: "Design",
    description:
      "Build a future-ready IT foundation. We design scalable, high-performance infrastructures that align with your business needs.",
    image: "infrastructure design",
    keyFeatures: [
      "Custom network and server topology design",
      "Scalable architecture for future expansion",
      "High-availability and fault-tolerant setups",
      "Capacity planning and performance optimization",
      "Seamless integration with existing systems",
    ],
    fullDescription:
      "Our Intelligent Infrastructure Design service creates robust, scalable IT foundations tailored to your specific business requirements. We focus on building high-performance architectures that can grow with your organization while maintaining optimal performance and reliability.",
  },
  {
    title: "Network Architecture",
    subtitle: "& Implementation",
    description:
      "Connect your enterprise securely and efficiently. We create secure and resilient network environments from edge to core.",
    image: "network architecture",
    keyFeatures: [
      "LAN/WAN/SD-WAN design and deployment",
      "Secure Wi-Fi and VLAN configurations",
      "Network segmentation and optimization",
      "Redundancy and failover configurations",
      "Network monitoring and performance tuning",
    ],
    fullDescription:
      "We design and implement comprehensive network solutions that provide secure, reliable connectivity across your entire enterprise. Our approach ensures optimal performance, security, and scalability for your network infrastructure.",
  },
  {
    title: "Data Center &",
    subtitle: "Virtualization Solutions",
    description:
      "Modernize your IT backbone. We optimize both physical and virtual data centers for agility and scalability.",
    image: "data center",
    keyFeatures: [
      "Data center consolidation and virtualization (VMware, Hyper-V, etc.)",
      "Server, storage, and backup optimization",
      "Disaster recovery and high-availability setup",
      "Energy-efficient and cost-effective infrastructure",
      "Centralized management for virtual environments",
    ],
    fullDescription:
      "Transform your data center into a modern, efficient, and scalable infrastructure. Our virtualization solutions help you maximize resource utilization while reducing costs and improving operational efficiency.",
  },
];

const cloudSolutions: SolutionCard[] = [
  {
    title: "Cloud Integration",
    subtitle: "& Migration",
    description:
      "Move smarter, not just to the cloud. We ensure a seamless transition to secure and optimized cloud environments.",
    image: "cloud integration",
    keyFeatures: [
      "Public, private, and hybrid cloud deployment",
      "Migration with minimal downtime",
      "Cloud performance and cost optimization",
      "Integration with on-premise systems (hybrid setups)",
      "Cloud security and compliance management",
    ],
    fullDescription:
      "Our cloud migration services ensure a smooth transition to the cloud with minimal disruption to your business operations. We optimize your cloud environment for performance, security, and cost-efficiency.",
  },
  {
    title: "Automation & IoT",
    subtitle: "Integration",
    description:
      "Transform operations through smart connectivity. We bring intelligence and automation to your operations with IoT-driven systems.",
    image: "iot integration",
    keyFeatures: [
      "Industrial IoT device integration and management",
      "Process automation and sensor-based control",
      "Real-time monitoring dashboards",
      "Edge computing implementation",
      "Predictive maintenance using analytics and AI",
    ],
    fullDescription:
      "Leverage the power of IoT and automation to transform your business operations. Our solutions enable real-time monitoring, predictive maintenance, and intelligent process automation for enhanced efficiency.",
  },
];

const enterpriseSolutions: SolutionCard[] = [
  {
    title: "Unified Communications",
    subtitle: "& Collaboration",
    description:
      "Empower your teams to connect anywhere. We deploy integrated communication tools for seamless collaboration.",
    image: "unified communications",
    keyFeatures: [
      "VoIP and video conferencing solutions",
      "Secure messaging and collaboration platforms (Teams, Zoom, etc.)",
      "Unified communication across devices and locations",
      "Integration with enterprise directories and CRMs",
      "High availability and encrypted data transfer",
    ],
    fullDescription:
      "Enhance team collaboration with our unified communications solutions. We implement secure, reliable communication platforms that enable seamless collaboration across all your teams and locations.",
  },
  {
    title: "Hardware & Software",
    subtitle: "Integration",
    description:
      "Seamless synergy between your systems. We make sure your hardware and applications work flawlessly together.",
    image: "hardware software",
    keyFeatures: [
      "Integration of servers, storage, and enterprise applications",
      "Multi-platform and vendor interoperability",
      "API and middleware configuration for connectivity",
      "System performance optimization",
      "Simplified IT management and reduced complexity",
    ],
    fullDescription:
      "Ensure perfect harmony between your hardware and software systems. Our integration services eliminate compatibility issues and optimize system performance across your entire IT ecosystem.",
  },
];

const securitySolutions: SolutionCard[] = [
  {
    title: "Security-Driven",
    subtitle: "System Design",
    description:
      "Integration with protection at its core. Security is built into every infrastructure layer we design.",
    image: "security design",
    keyFeatures: [
      "Embedded firewalls, endpoint protection, and encryption",
      "Access control and identity management integration",
      "Compliance with ISO, NIST, and data protection standards",
      "Continuous vulnerability monitoring",
      "Zero Trust architecture adoption",
    ],
    fullDescription:
      "Security is fundamental to every system we design. We build comprehensive security measures directly into your infrastructure, ensuring protection at every layer and compliance with industry standards.",
  },
  {
    title: "Maintenance & Lifecycle",
    subtitle: "Support",
    description:
      "Continuous reliability, minimal downtime. We keep your systems performing at peak efficiency 24×7.",
    image: "maintenance support",
    keyFeatures: [
      "Proactive system monitoring and patch management",
      "Hardware and software updates",
      "Remote and onsite technical support",
      "Performance audits and reporting",
      "Lifecycle management and upgrade planning",
    ],
    fullDescription:
      "Keep your systems running at optimal performance with our comprehensive maintenance and lifecycle support services. We provide proactive monitoring, timely updates, and expert support to minimize downtime and maximize efficiency.",
  },
];

interface ModalProps {
  solution: SolutionCard;
  isOpen: boolean;
  onClose: () => void;
}

function Modal({ solution, isOpen, onClose }: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div
        ref={modalRef}
        className="bg-white rounded-2xl max-w-4xl max-h-[90vh] overflow-y-auto w-full"
      >
        <div className="relative">
          {/* Header with background image */}
          <div className="relative h-48 rounded-t-2xl overflow-hidden">
            <ImageWithFallback
              src={getImageUrl(solution.image)}
              alt={`${solution.title} ${solution.subtitle}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/40 to-black/20"></div>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white hover:bg-white/20 p-2 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-3xl font-bold">
                {solution.title}
                <br />
                {solution.subtitle}
              </h3>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="mb-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">
                Overview
              </h4>
              <p className="text-gray-700 leading-relaxed">
                {solution.fullDescription}
              </p>
            </div>

            <div className="mb-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">
                Key Features
              </h4>
              <ul className="grid md:grid-cols-2 gap-3">
                {solution.keyFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[#00D084] rounded-full mt-2 shrink-0"></div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getImageUrl(imageKey: string): string {
  const mockImages: { [key: string]: string } = {
    "infrastructure design":
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
    "network architecture":
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800",
    "data center":
      "https://images.unsplash.com/photo-1590650516494-0c8e4a4dd61b?w=800",
    "cloud integration":
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
    "iot integration":
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
    "unified communications":
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800",
    "hardware software":
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800",
    "security design":
      "https://images.unsplash.com/photo-1563015470-476975729478?w=800",
    "maintenance support":
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800",
  };
  return mockImages[imageKey] || "";
}

export function SystemIntegration() {
  const [selectedSolution, setSelectedSolution] = useState<SolutionCard | null>(
    null
  );

  useEffect(() => {
    const hasHash = window.location.hash.length > 0;
    if (!hasHash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <div className="min-h-screen">
      {/* Modal */}
      {selectedSolution && (
        <Modal
          solution={selectedSolution}
          isOpen={!!selectedSolution}
          onClose={() => setSelectedSolution(null)}
        />
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={heroBackground}
            alt="System Integration Services"
            className="w-full h-full object-fill"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl">
            System Integration <span className="text-blue-400">Services</span>
          </h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-2 mb-4 text-blue-400">
              <Sparkles className="w-5 h-5" />
              <span>Comprehensive</span>
            </div>
            <h2 className="text-4xl mb-6">
              End-to-End Integration <br />
              <span className="text-blue-400">Solutions</span>
            </h2>
          </div>
          <div className="flex items-center">
            <p className="text-gray-600">
              From infrastructure design to security implementation, we provide
              seamless integration services that connect your systems, enhance
              productivity, and future-proof your operations with cutting-edge
              technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid - Segmented by Category */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Infrastructure Strategy & Design */}
          <div id="infrastructure-strategy-design" className="space-y-8">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Infrastructure Strategy & Design
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Build scalable, reliable, and future-ready network and server
                architectures
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {infrastructureSolutions.map((solution, index) => (
                <SolutionCard
                  key={index}
                  solution={solution}
                  onViewMore={() => setSelectedSolution(solution)}
                />
              ))}
            </div>
          </div>

          {/* Cloud & Digital Transformation */}
          <div id="cloud-digital-transformation" className="space-y-8">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Cloud & Digital Transformation
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Connect and transform your cloud infrastructure with intelligent
                automation
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {cloudSolutions.map((solution, index) => (
                <SolutionCard
                  key={index}
                  solution={solution}
                  onViewMore={() => setSelectedSolution(solution)}
                />
              ))}
            </div>
          </div>

          {/* Enterprise Connectivity & Collaboration */}
          <div id="enterprise-connectivity-collaboration" className="space-y-8">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Enterprise Connectivity & Collaboration
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Implement secure, integrated platforms for seamless
                communication and collaboration
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {enterpriseSolutions.map((solution, index) => (
                <SolutionCard
                  key={index}
                  solution={solution}
                  onViewMore={() => setSelectedSolution(solution)}
                />
              ))}
            </div>
          </div>

          {/* Security & Lifecycle Management */}
          <div id="security-lifecycle-management" className="space-y-8">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Security & Lifecycle Management
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Architect solutions with built-in cybersecurity and continuous
                support
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {securitySolutions.map((solution, index) => (
                <SolutionCard
                  key={index}
                  solution={solution}
                  onViewMore={() => setSelectedSolution(solution)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface SolutionCardProps {
  solution: SolutionCard;
  onViewMore: () => void;
}

function SolutionCard({ solution, onViewMore }: SolutionCardProps) {
  const [imageUrl, setImageUrl] = React.useState<string>("");
  const [showAllFeatures, setShowAllFeatures] = React.useState(false);

  React.useEffect(() => {
    setImageUrl(getImageUrl(solution.image));
  }, [solution.image]);

  const displayedFeatures = showAllFeatures
    ? solution.keyFeatures
    : solution.keyFeatures.slice(0, 3);

  return (
    <div className="relative h-96 rounded-2xl overflow-hidden group cursor-default hover:scale-[1.02] transition-all duration-500">
      {/* Background Image */}
      <div className="absolute inset-0">
        {imageUrl && (
          <ImageWithFallback
            src={imageUrl}
            alt={`${solution.title} ${solution.subtitle}`}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/50 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end p-6 text-white">
        <h3 className="text-2xl font-bold mb-2">
          {solution.title}
          <br />
          {solution.subtitle}
        </h3>
        <p className="text-sm text-gray-200 mb-4 line-clamp-2">
          {solution.description}
        </p>

        {/* Key Features */}
        <div className="mb-4 space-y-1">
          {displayedFeatures.map((feature, index) => (
            <div key={index} className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-300 rounded-full mt-1.5 shrink-0"></div>
              <span className="text-xs text-gray-200 leading-relaxed">
                {feature}
              </span>
            </div>
          ))}
          {solution.keyFeatures.length > 3 && !showAllFeatures && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowAllFeatures(true);
              }}
              className="text-xs text-blue-400 hover:text-blue-500 transition-colors ml-3"
            >
              +{solution.keyFeatures.length - 3} more features
            </button>
          )}
          {showAllFeatures && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowAllFeatures(false);
              }}
              className="text-xs text-blue-400 hover:text-blue-500 transition-colors ml-3"
            >
              Show less
            </button>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onViewMore();
          }}
          className="self-start cursor-pointer hover:scale-[1.05] px-6 py-2 bg-transparent border-2 border-white rounded-full hover:bg-white hover:text-black transition-all duration-300 text-sm"
        >
          View More
        </button>
      </div>
    </div>
  );
}
