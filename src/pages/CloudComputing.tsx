import { useState, useEffect, useRef } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Sparkles,
  X,
  Cloud,
  Zap,
  Shield,
  Activity,
  Cpu,
  Globe,
  BarChart3,
} from "lucide-react";

import bannerImg from "/cloudcomputing/cloudcomputing_banner.png";

interface ServiceCard {
  title: string;
  description: string;
  image: string;
  icon: any;
  category?: string;
  keyFeatures: string[];
  fullDescription: string;
}

const cloudStrategyServices: ServiceCard[] = [
  {
    title: "Cloud Strategy & Consulting",
    description: "Transform your business with the right cloud approach.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800",
    icon: Cloud,
    keyFeatures: [
      "Cloud readiness assessment",
      "Architecture blueprint & modernization roadmap",
      "Workload analysis & cloud suitability mapping",
      "TCO/ROI analysis for cloud adoption",
      "Vendor/platform selection guidance (AWS/Azure/GCP)",
    ],
    fullDescription:
      "Our cloud strategy and consulting services help you transform your business with the right cloud approach, including readiness assessments, architecture blueprints, and comprehensive modernization roadmaps.",
  },
  {
    title: "Cloud Cost Optimization & Governance",
    description: "Spend smarter, not more with automated optimization.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
    icon: BarChart3,
    keyFeatures: [
      "Waste identification (idle resources, overprovisioning)",
      "Automated scaling & rightsizing",
      "Cost monitoring dashboards & alerts",
      "Budget controls & governance policies",
      "Cross-cloud spending optimization",
    ],
    fullDescription:
      "Optimize your cloud spending with intelligent cost management and governance solutions that identify waste, automate scaling, and provide comprehensive budget controls.",
  },
];

const migrationServices: ServiceCard[] = [
  {
    title: "Cloud Migration Services",
    description: "Move to the cloud with confidence and minimal downtime.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400",
    icon: Activity,
    keyFeatures: [
      "Application, data, and workload migration",
      "Rehost, replatform, and refactor strategies",
      "Near-zero downtime cutovers",
      "Pre/post migration validation",
      "Cloud security alignment during migration",
    ],
    fullDescription:
      "Migrate to the cloud with confidence using our comprehensive migration services that ensure minimal downtime and complete security alignment throughout the process.",
  },
  {
    title: "SaaS, PaaS & IaaS Enablement",
    description: "Harness the full potential of cloud service models.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400",
    icon: Cpu,
    keyFeatures: [
      "SaaS adoption strategy (M365, Google Workspace, etc.)",
      "PaaS-based application deployment",
      "IaaS provisioning for compute & storage",
      "API integration & service orchestration",
      "Scalability & lifecycle management",
    ],
    fullDescription:
      "Leverage the full potential of cloud service models with our enablement services for SaaS, PaaS, and IaaS, including strategic adoption and comprehensive lifecycle management.",
  },
];

const multiCloudServices: ServiceCard[] = [
  {
    title: "Multi-Cloud & Hybrid Cloud Solutions",
    description: "Flexibility without compromise across multiple platforms.",
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800",
    icon: Globe,
    keyFeatures: [
      "Integration of AWS, Azure, GCP & private clouds",
      "Unified management of hybrid environments",
      "Secure cross-cloud data flow",
      "Cloud-to-on-prem network optimization",
      "High availability across multiple platforms",
    ],
    fullDescription:
      "Achieve flexibility without compromise with our multi-cloud and hybrid cloud solutions that integrate multiple platforms while ensuring security and high availability.",
  },
  {
    title: "Cloud Infrastructure Management",
    description: "Reliable, scalable, and always optimized cloud environments.",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400",
    icon: Zap,
    keyFeatures: [
      "24×7 monitoring of cloud compute, storage, and network",
      "Performance tuning & resource optimization",
      "SLA-driven alerting and incident response",
      "Configuration & policy management",
      "Compliance checks & audit readiness",
    ],
    fullDescription:
      "Ensure reliable and scalable cloud operations with our comprehensive infrastructure management services, including 24/7 monitoring, performance tuning, and compliance management.",
  },
];

const securityServices: ServiceCard[] = [
  {
    title: "Cloud Security & Compliance",
    description: "Secure from edge to cloud with comprehensive protection.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600",
    icon: Shield,
    keyFeatures: [
      "Identity & access management (IAM)",
      "Encryption (at rest & in transit)",
      "Cloud threat detection & SIEM integration",
      "Compliance mapping (ISO, NIST, GDPR, PCI)",
      "Continuous configuration & security posture monitoring",
    ],
    fullDescription:
      "Protect your cloud environment from edge to cloud with comprehensive security and compliance solutions, including identity management, encryption, and continuous threat detection.",
  },
  {
    title: "Backup & Disaster Recovery in the Cloud",
    description:
      "Business continuity made effortless with automated solutions.",
    image: "https://images.unsplash.com/photo-1667984390553-7f439e6ae401?w=400",
    icon: Activity,
    keyFeatures: [
      "Automated cloud backups (multi-region)",
      "Rapid restoration & point-in-time recovery",
      "Ransomware-resistant storage",
      "DR runbooks & failover workflows",
      "Hybrid backup integrations",
    ],
    fullDescription:
      "Ensure business continuity with our cloud backup and disaster recovery solutions that provide automated backups, rapid restoration, and ransomware-resistant storage.",
  },
  {
    title: "DevOps & Cloud Automation",
    description: "Accelerate innovation through automation and CI/CD.",
    image: "https://images.unsplash.com/photo-1690627931320-16ac56eb2588?w=400",
    icon: Cpu,
    keyFeatures: [
      "CI/CD pipeline setup & automation",
      "Infrastructure as Code (Terraform/CloudFormation)",
      "Automated deployment & scaling policies",
      "Monitoring & log analytics integration",
      "Container orchestration (Docker/Kubernetes)",
    ],
    fullDescription:
      "Accelerate innovation with our DevOps and cloud automation services, including CI/CD pipeline setup, Infrastructure as Code, and comprehensive container orchestration.",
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

export function CloudComputing() {
  const [selectedService, setSelectedService] = useState<ServiceCard | null>(
    null
  );

  useEffect(() => {
    const hasHash = window.location.hash.length > 0;
    if (!hasHash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const openServiceModal = (service: ServiceCard) => {
    setSelectedService(service);
  };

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
            alt="Cloud Computing"
            className="w-full h-full object-fill"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl">
            Cloud <span className="text-blue-400">Computing</span>
          </h1>
          <p className="text-white/50 pt-3 max-w-2xl mx-auto">
            Enterprise-Grade Cloud Solutions for Modern Businesses
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-2 mb-4 text-blue-400">
              <Sparkles className="w-5 h-5" />
              <span>Comprehensive Cloud Solutions</span>
            </div>
            <h2 className="text-4xl mb-6">
              End-to-End Cloud <br />
              <span className="text-blue-400">Transformation</span>
            </h2>
          </div>
          <div className="flex items-center">
            <p className="text-gray-600">
              From cloud strategy and migration to multi-cloud management and
              security, we provide comprehensive cloud services that drive
              innovation, optimize costs, and ensure business continuity in the
              digital era.
            </p>
          </div>
        </div>
      </section>

      {/* Cloud Strategy & Planning - Split Cards */}
      <section
        id="cloud-strategy-planning-governance"
        className="bg-gray-50 py-16 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Cloud Strategy, Planning & Governance
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Designing the right cloud direction, aligning technology with
              business, and controlling cost/governance
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {cloudStrategyServices.map((service, index) => (
              <ServiceCardWithFeatures
                key={index}
                service={service}
                onViewMore={() => openServiceModal(service)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Cloud Migration & Deployment - Split Cards */}
      <section
        id="cloud-migration-deployment-services"
        className="bg-white py-16 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Cloud Migration & Deployment Services
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Moving workloads to cloud securely, efficiently, and with minimal
              downtime
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {migrationServices.map((service, index) => (
              <ServiceCardWithFeatures
                key={index}
                service={service}
                onViewMore={() => openServiceModal(service)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Multi-Cloud & Infrastructure - Split Cards */}
      <section
        id="multi-cloud-infrastructure"
        className="bg-gray-50 py-16 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Multi-Cloud, Hybrid & Infrastructure Management
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Running, optimizing, and securing cloud environments across
              multiple platforms
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {multiCloudServices.map((service, index) => (
              <ServiceCardWithFeatures
                key={index}
                service={service}
                onViewMore={() => openServiceModal(service)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Security & Automation - All Cards Same Design */}
      <section id="security-automation" className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Cloud Security, Resilience & Automation
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Securing cloud workloads, ensuring continuity, and accelerating
              deployment with automation
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {securityServices.map((service, index) => (
              <ServiceCardWithFeatures
                key={index}
                service={service}
                onViewMore={() => openServiceModal(service)}
              />
            ))}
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

function ServiceCardWithFeatures({ service, onViewMore }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <div className="relative rounded-3xl overflow-hidden h-[350px] group cursor-pointer">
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
          <p className="text-white/80 text-sm mb-3">{service.description}</p>

          {/* Key Features */}
          <div className="space-y-1 mb-4">
            {service.keyFeatures.slice(0, 3).map((feature, index) => (
              <div key={index} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0"></div>
                <span className="text-white/70 text-xs leading-relaxed">
                  {feature}
                </span>
              </div>
            ))}
            {service.keyFeatures.length > 3 && (
              <div className="text-blue-400 text-xs ml-3">
                +{service.keyFeatures.length - 3} more features
              </div>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewMore();
            }}
            className="text-blue-400 text-sm hover:text-blue-300 transition-colors"
          >
            Learn More →
          </button>
        </div>
      </div>
    </div>
  );
}
