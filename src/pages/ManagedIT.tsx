import { useState, useEffect, useRef } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Sparkles,
  X,
  Server,
  Cloud,
  Shield,
  Wifi,
  Monitor,
  HardDrive,
  Database,
  LifeBuoy,
  Settings,
  Users,
  FileCheck,
} from "lucide-react";

interface ServiceCard {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  icon: any;
  keyFeatures: string[];
  fullDescription: string;
}

import bannerImg from "/managedit/managedit_banner.png";

const infrastructureServices: ServiceCard[] = [
  {
    title: "Proactive IT Infrastructure Management",
    subtitle: "",
    description:
      "Keep your business running at peak performance with 24×7 monitoring and predictive maintenance.",
    image:
      "https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhYmFzZSUyMHNlcnZlciUyMHJvb218ZW58MXx8fHwxNzYyNTAwMjk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Server,
    keyFeatures: [
      "24×7 monitoring of servers, networks, and endpoints",
      "Predictive issue detection and alert automation",
      "Resource utilization and performance optimization",
      "Preventive maintenance and SLA compliance",
      "Comprehensive infrastructure reporting",
    ],
    fullDescription:
      "Our proactive IT infrastructure management ensures your business operates at peak performance with 24/7 monitoring, predictive issue detection, and comprehensive optimization of all IT resources.",
  },
  {
    title: "Network Operations Center (NOC) Services",
    subtitle: "",
    description:
      "Visibility, control, and performance at scale with centralized network monitoring.",
    image:
      "https://images.unsplash.com/photo-1713857297379-6fc26e70f581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwbW9uaXRvcmluZyUyMHNjcmVlbnxlbnwxfHx8fDE3NjI0ODk1NjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Wifi,
    keyFeatures: [
      "Centralized network monitoring and analytics",
      "Real-time bandwidth and uptime tracking",
      "Fault isolation, diagnosis, and escalation",
      "Proactive incident response and resolution",
      "Continuous network health optimization",
    ],
    fullDescription:
      "Gain complete visibility and control over your network with our NOC services, providing real-time monitoring, proactive incident management, and continuous optimization of network performance.",
  },
  {
    title: "SD-WAN Deployment & Management",
    subtitle: "",
    description:
      "Smarter, faster, and more secure network connectivity across distributed locations.",
    image:
      "https://images.unsplash.com/photo-1667984390553-7f439e6ae401?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYyNDQyNzk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Settings,
    keyFeatures: [
      "Multi-branch and remote office connectivity optimization",
      "Centralized control and real-time network visibility",
      "Application-aware traffic prioritization",
      "Seamless cloud and SaaS integration",
      "Built-in encryption and threat prevention",
      "Reduced MPLS dependency and lower operational costs",
    ],
    fullDescription:
      "Transform your network connectivity with our SD-WAN solutions that deliver intelligent routing, enhanced performance, and robust security across all your distributed locations.",
  },
  {
    title: "Patch Management & System Updates",
    subtitle: "",
    description:
      "Stay secure and compliant with automated patching and vulnerability management.",
    image:
      "https://images.unsplash.com/photo-1759984782117-4f333f6efe50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYmFja3VwJTIwc3RvcmFnZXxlbnwxfHx8fDE3NjI1MDAyOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: HardDrive,
    keyFeatures: [
      "Automated patching for OS and applications",
      "Vulnerability detection and prioritization",
      "Compliance with ISO, ITIL, and internal policies",
      "Secure, phased update rollouts",
      "Version reporting and system audits",
    ],
    fullDescription:
      "Keep your systems secure and compliant with automated patch management, vulnerability detection, and controlled update deployments across your entire IT environment.",
  },
];

const cloudServices: ServiceCard[] = [
  {
    title: "Cloud Management & Optimization",
    subtitle: "",
    description:
      "Simplify, secure, and scale your cloud across AWS, Azure, and Microsoft 365.",
    image:
      "https://images.unsplash.com/photo-1690627931320-16ac56eb2588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMG5ldHdvcmt8ZW58MXx8fHwxNzYyNDUwNTAyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Cloud,
    keyFeatures: [
      "AWS, Azure, and Microsoft 365 management",
      "Cloud resource monitoring and cost control",
      "Hybrid cloud integration and performance tuning",
      "Cloud security and compliance enforcement",
      "Auto-scaling and load balancing configuration",
    ],
    fullDescription:
      "Optimize your cloud infrastructure with comprehensive management services that ensure security, performance, and cost-efficiency across all your cloud platforms.",
  },
  {
    title: "Data Backup & Disaster Recovery",
    subtitle: "",
    description:
      "Prepare for anything, recover from everything with enterprise-grade backup solutions.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc2MjQ3NzA5NHww&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Database,
    keyFeatures: [
      "Automated encrypted backups (local & cloud)",
      "Instant recovery and replication options",
      "Ransomware protection and immutable storage",
      "Failover systems and continuity testing",
      "Disaster recovery planning and documentation",
    ],
    fullDescription:
      "Ensure business continuity with robust backup and disaster recovery solutions that protect your data and enable rapid recovery from any disruption.",
  },
  {
    title: "Business Continuity & IT Strategy",
    subtitle: "",
    description:
      "Align technology with business growth through strategic planning and consulting.",
    image:
      "https://images.unsplash.com/photo-1674981208693-de5a9c4c4f44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBidWlsZGluZyUyMG1vZGVybnxlbnwxfHx8fDE3NjIzOTk5MjR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Users,
    keyFeatures: [
      "IT strategy roadmap development",
      "Risk mitigation and scalability planning",
      "Cloud-to-edge resiliency frameworks",
      "Future-ready infrastructure modernization",
      "Executive consulting and performance KPIs",
    ],
    fullDescription:
      "Develop comprehensive IT strategies and business continuity plans that align technology with your business objectives and ensure long-term growth and resilience.",
  },
];

const endpointServices: ServiceCard[] = [
  {
    title: "Endpoint & Device Management",
    subtitle: "",
    description:
      "Secure every device, everywhere with centralized control and monitoring.",
    image:
      "https://images.unsplash.com/photo-1759216853052-883040267c8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3VjaCUyMHBhbmVsJTIwY29udHJvbHxlbnwxfHx8fDE3NjI1MDE0MzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Monitor,
    keyFeatures: [
      "Centralized endpoint control and policies",
      "MDM integration for mobile security",
      "Endpoint encryption and compliance enforcement",
      "Remote monitoring and automated updates",
      "Asset health dashboards and alerts",
    ],
    fullDescription:
      "Secure and manage all your endpoints with centralized control, mobile device management, and comprehensive monitoring across your entire device ecosystem.",
  },
  {
    title: "Remote Monitoring & Helpdesk Support",
    subtitle: "",
    description:
      "Support that's always a click away with 24×7 availability and SLA-based service.",
    image:
      "https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB3b3Jrc3BhY2UlMjBtb2Rlcm58ZW58MXx8fHwxNzYyNDc5OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: LifeBuoy,
    keyFeatures: [
      "Tiered helpdesk (L1–L3) with 24×7 availability",
      "Remote troubleshooting and live support",
      "SLA-based ticket management and analytics",
      "End-user guidance and knowledge base access",
      "Performance tracking and satisfaction reports",
    ],
    fullDescription:
      "Provide exceptional user support with our 24/7 helpdesk services, remote troubleshooting, and comprehensive ticket management system.",
  },
  {
    title: "IT Asset & Vendor Management",
    subtitle: "",
    description:
      "Streamline your tech investments with lifecycle tracking and cost optimization.",
    image:
      "https://images.unsplash.com/photo-1761936648980-31bc4180bf19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGFjY2VzcyUyMGNvbnRyb2x8ZW58MXx8fHwxNzYyNDg2MDc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: FileCheck,
    keyFeatures: [
      "Asset lifecycle tracking and utilization insights",
      "Software license management and renewals",
      "Vendor contract coordination and cost optimization",
      "Procurement planning and compliance verification",
      "ROI and asset depreciation reporting",
    ],
    fullDescription:
      "Optimize your technology investments with comprehensive asset and vendor management, including lifecycle tracking, license management, and cost optimization.",
  },
];

const securityServices: ServiceCard[] = [
  {
    title: "Integrated Security Practices",
    subtitle: "",
    description:
      "Security isn't an afterthought — it's built into every managed operation.",
    image:
      "https://images.unsplash.com/photo-1640552421163-5a8e34827550?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXJjdWl0JTIwYm9hcmQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MjQ1MDcyMHww&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Shield,
    keyFeatures: [
      "Zero-trust network design and enforcement",
      "Continuous threat detection and vulnerability scanning",
      "Endpoint and network threat intelligence integration",
      "Compliance with ISO 27001, NIST, and GDPR standards",
      "Real-time incident correlation with SOC",
    ],
    fullDescription:
      "Embed security into every aspect of your operations with our integrated security practices, including zero-trust architecture, continuous threat detection, and comprehensive compliance management.",
  },
];

interface ModalProps {
  service: ServiceCard;
  isOpen: boolean;
  onClose: () => void;
}

function Modal({ service, isOpen, onClose }: ModalProps) {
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

  const Icon = service.icon;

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
              src={service.image}
              alt={service.title}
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
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <Icon className="w-5 h-5 text-blue-400" />
                </div>
              </div>
              <h3 className="text-3xl font-bold">{service.title}</h3>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="mb-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">
                Overview
              </h4>
              <p className="text-gray-700 leading-relaxed">
                {service.fullDescription}
              </p>
            </div>

            <div className="mb-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">
                Key Features
              </h4>
              <ul className="grid md:grid-cols-2 gap-3">
                {service.keyFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 shrink-0"></div>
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

export function ManagedIT() {
  const [selectedService, setSelectedService] = useState<ServiceCard | null>(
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
      {selectedService && (
        <Modal
          service={selectedService}
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={bannerImg}
            alt="Managed IT Services"
            className="w-full h-full object-fill"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl">
            Managed <span className="text-blue-400">IT Services</span>
          </h1>
          <p className="text-white/50 pt-3 max-w-2xl mx-auto">
            Enterprise-Grade Solutions for Modern Businesses
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-2 mb-4 text-blue-400">
              <Sparkles className="w-5 h-5" />
              <span>Comprehensive IT Management</span>
            </div>
            <h2 className="text-4xl mb-6">
              End-to-End Managed <br />
              <span className="text-blue-400">IT Solutions</span>
            </h2>
          </div>
          <div className="flex items-center">
            <p className="text-gray-600">
              From proactive infrastructure management to security-first
              governance, we provide comprehensive IT services that keep your
              business running smoothly, securely, and efficiently 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid - Segmented by Category */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Infrastructure & Operations Management */}
          <div id="infrastructure-operations-management" className="mb-16">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-slate-900 mb-4">
                Infrastructure & Operations Management
              </h3>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Keeping IT environments stable, optimized, and intelligently
                connected
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
              {infrastructureServices.map((service, index) => (
                <ServiceCard
                  key={index}
                  service={service}
                  onViewMore={() => setSelectedService(service)}
                />
              ))}
            </div>
          </div>

          {/* Cloud, Data & Continuity Solutions */}
          <div id="cloud-data-continuity-solutions" className="mb-16">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-slate-900 mb-4">
                Cloud, Data & Continuity Solutions
              </h3>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Secure, optimized, and resilient digital ecosystems
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cloudServices.map((service, index) => (
                <ServiceCard
                  key={index}
                  service={service}
                  onViewMore={() => setSelectedService(service)}
                />
              ))}
            </div>
          </div>

          {/* Endpoint, User & Asset Management */}
          <div id="endpoint-user-asset-management" className="mb-16">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-slate-900 mb-4">
                Endpoint, User & Asset Management
              </h3>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Empower users and secure every device across the enterprise
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {endpointServices.map((service, index) => (
                <ServiceCard
                  key={index}
                  service={service}
                  onViewMore={() => setSelectedService(service)}
                />
              ))}
            </div>
          </div>

          {/* Security-First IT Governance */}
          <div id="security-first-it-governance" className="mb-16">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-slate-900 mb-4">
                Security-First IT Governance
              </h3>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Embedding security and compliance in every managed operation
              </p>
            </div>
            <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-6 max-w-2xl mx-auto">
              {securityServices.map((service, index) => (
                <ServiceCard
                  key={index}
                  service={service}
                  onViewMore={() => setSelectedService(service)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface ServiceCardProps {
  service: ServiceCard;
  onViewMore: () => void;
}

function ServiceCard({ service, onViewMore }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <div className="relative rounded-3xl overflow-hidden h-[350px] group ">
      <ImageWithFallback
        src={service.image}
        alt={service.title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-transparent"></div>

      <div className="relative h-full flex flex-col justify-between p-6">
        <div className="self-end">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
            <Icon className="w-6 h-6 text-blue-400" />
          </div>
        </div>

        <div>
          <h3 className="text-white text-xl font-semibold mb-2">
            {service.title}
          </h3>
          <p className="text-white/80 text-sm mb-4">{service.description}</p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewMore();
            }}
            className="text-blue-400 text-sm cursor-pointer hover:text-blue-300 transition-colors"
          >
            Learn More →
          </button>
        </div>
      </div>
    </div>
  );
}
