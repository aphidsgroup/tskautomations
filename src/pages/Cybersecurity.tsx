import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Shield,
  Network,
  Cloud,
  UserCheck,
  Mail,
  Eye,
  FileCheck,
  Server,
  ArrowRight,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { useEffect, useState } from "react";
import bannerImg from "/cybersecurity/cybersecurity_banner.png";

interface ServiceDetails {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
  benefits: string[];
  image: string;
  category: string;
}

const serviceDetails: ServiceDetails[] = [
  {
    id: "threat-protection",
    title: "Next-Gen Threat Protection",
    icon: <Shield className="w-6 h-6 md:w-8 md:h-8" />,
    description: "AI-Powered Threat Detection and Endpoint Protection",
    features: [
      "AI-Powered Threat Detection",
      "Endpoint Detection & Response (EDR/XDR)",
      "Ransomware Prevention & Mitigation",
      "Malware & Phishing Defense",
    ],
    benefits: [
      "Real-time threat prevention",
      "Advanced behavioral analysis",
      "Automated response capabilities",
    ],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800",
    category: "Threat Defense & Protection",
  },
  {
    id: "email-web-security",
    title: "Email & Web Security",
    icon: <Mail className="w-6 h-6 md:w-8 md:h-8" />,
    description: "Advanced Email and Web Protection",
    features: [
      "Advanced Email Threat Protection",
      "Anti-Spam, Anti-Phishing, and Impersonation Defense",
      "Web Filtering & Secure Browsing",
      "Cloud Email Security Gateways",
    ],
    benefits: [
      "Email threat prevention",
      "Web content filtering",
      "Phishing attack protection",
    ],
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800",
    category: "Threat Defense & Protection",
  },
  {
    id: "network-security",
    title: "Network & Perimeter Security",
    icon: <Network className="w-6 h-6 md:w-8 md:h-8" />,
    description: "Comprehensive Network Protection Solutions",
    features: [
      "Firewall Management (NGFW, UTM)",
      "Secure VPN & Remote Access",
      "Intrusion Detection & Prevention Systems (IDS/IPS)",
      "Zero Trust Network Architecture (ZTNA)",
    ],
    benefits: [
      "Secure network perimeter",
      "Advanced threat prevention",
      "Secure remote access",
    ],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800",
    category: "Network, Cloud & Data Security",
  },
  {
    id: "cloud-security",
    title: "Cloud & Data Security",
    icon: <Cloud className="w-6 h-6 md:w-8 md:h-8" />,
    description: "Cloud Security and Data Protection",
    features: [
      "Cloud Security Posture Management (CSPM)",
      "Data Loss Prevention (DLP)",
      "Secure Cloud Migration",
      "Encryption & Data Privacy Compliance",
    ],
    benefits: [
      "Cloud infrastructure protection",
      "Data leakage prevention",
      "Compliance assurance",
    ],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
    category: "Network, Cloud & Data Security",
  },
  {
    id: "iam",
    title: "Identity & Access Management (IAM)",
    icon: <UserCheck className="w-6 h-6 md:w-8 md:h-8" />,
    description: "Secure Access Management Solutions",
    features: [
      "Multi-Factor Authentication (MFA)",
      "Privileged Access Management (PAM)",
      "Single Sign-On (SSO) Solutions",
      "Identity Governance & Administration",
    ],
    benefits: [
      "Enhanced access security",
      "Streamlined user management",
      "Reduced unauthorized access",
    ],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800",
    category: "Identity, Access & Governance",
  },
  {
    id: "compliance-risk",
    title: "Compliance & Risk Management",
    icon: <FileCheck className="w-6 h-6 md:w-8 md:h-8" />,
    description: "Compliance and Risk Assessment Services",
    features: [
      "Security Audits & Vulnerability Assessments",
      "Penetration Testing (Network, Web, App)",
      "ISO 27001, GDPR, and NIST Compliance Assistance",
      "Governance, Risk & Compliance (GRC) Frameworks",
    ],
    benefits: [
      "Regulatory compliance",
      "Risk identification",
      "Security gap analysis",
    ],
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
    category: "Identity, Access & Governance",
  },
  {
    id: "security-monitoring",
    title: "Security Monitoring & Incident Response",
    icon: <Eye className="w-6 h-6 md:w-8 md:h-8" />,
    description: "24/7 Security Monitoring and Response",
    features: [
      "24×7 Security Operations Center (SOC)",
      "SIEM (Security Information & Event Management)",
      "Incident Detection, Containment & Response",
      "Digital Forensics & Root Cause Analysis",
    ],
    benefits: [
      "Continuous monitoring",
      "Rapid incident response",
      "Expert forensic analysis",
    ],
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800",
    category: "Security Operations & Managed Services",
  },
  {
    id: "managed-security",
    title: "Managed Security Services (MSSP)",
    icon: <Server className="w-6 h-6 md:w-8 md:h-8" />,
    description: "Fully Managed Security Services",
    features: [
      "Proactive Threat Hunting",
      "Continuous Security Monitoring",
      "Managed Firewall & Endpoint Protection",
      "SOC-as-a-Service",
    ],
    benefits: [
      "24/7 security coverage",
      "Expert security management",
      "Reduced operational overhead",
    ],
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800",
    category: "Security Operations & Managed Services",
  },
];

export function Cybersecurity() {
  useEffect(() => {
    const hasHash = window.location.hash.length > 0;
    if (!hasHash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const [selectedService, setSelectedService] = useState<ServiceDetails | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openServiceModal = (serviceId: string) => {
    const service = serviceDetails.find((s) => s.id === serviceId);
    if (service) {
      setSelectedService(service);
      setIsModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[500px] sm:min-h-[600px] md:min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={bannerImg}
            alt="Smart products"
            className="w-full h-full object-fill "
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10 px-4">
          <div className="inline-flex items-center gap-3 mb-4 sm:mb-6">
            <Shield className="w-8 h-8 sm:w-12 sm:h-12 text-blue-400" />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-4 sm:mb-6">
            Cyber<span className="text-blue-400">security</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive Cybersecurity Solutions & AI-Driven SOC Services
          </p>
        </div>
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent"></div>
      </section>

      {/* Services by Category */}
      <div className="py-8 sm:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-12 sm:space-y-20">
          {/* Security Operations & Managed Services - Large Image Card Style */}
          <section
            id="security-operations-managed-services"
            className="space-y-8 sm:space-y-12"
          >
            <div className="text-center space-y-3 sm:space-y-4 px-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                Security Operations & Managed Services
              </h2>
              <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto">
                Continuous monitoring, response, and outsourced cybersecurity
                management
              </p>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {serviceDetails
                .filter(
                  (s) => s.category === "Security Operations & Managed Services"
                )
                .map((service) => (
                  <div
                    key={service.id}
                    className="relative h-[350px] sm:h-[450px] md:h-[500px] lg:h-[600px] rounded-2xl sm:rounded-3xl overflow-hidden group"
                  >
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/50 to-black/30"></div>
                    <div className="absolute inset-0 p-4 sm:p-8 md:p-12 flex flex-col justify-end text-white">
                      <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-blue-400 rounded-xl sm:rounded-2xl flex items-center justify-center">
                          {service.icon}
                        </div>
                        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">
                          {service.title}
                        </h2>
                      </div>
                      <p className="text-gray-200 text-sm sm:text-base md:text-lg max-w-2xl mb-4 sm:mb-6">
                        {service.description}
                      </p>

                      {/* Key Features */}
                      <div className="space-y-2 sm:space-y-4 mb-4 sm:mb-6 max-w-2xl">
                        <h4 className="font-semibold text-white text-xs sm:text-sm uppercase tracking-wide">
                          Key Features
                        </h4>
                        <ul className="grid grid-cols-1 gap-1 sm:gap-2">
                          {service.features
                            .slice(0, 4)
                            .map((feature, index) => (
                              <li
                                key={index}
                                className="flex items-start gap-2 text-xs sm:text-sm text-gray-200"
                              >
                                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0"></div>
                                <span className="flex-1">{feature}</span>
                              </li>
                            ))}
                        </ul>
                      </div>

                      <button
                        onClick={() => openServiceModal(service.id)}
                        className="self-start px-4 sm:px-6 md:px-8 py-2 sm:py-3 bg-transparent border border-white sm:border-2 rounded-full hover:bg-white hover:text-black transition-all duration-300 text-sm sm:text-base"
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </section>

          {/* Threat Defense & Protection - Consistent Card Design */}
          <section
            id="threat-defence-protection"
            className="space-y-8 sm:space-y-12"
          >
            <div className="text-center space-y-3 sm:space-y-4 px-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                Threat Defense & Protection
              </h2>
              <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto">
                Detecting, preventing, and mitigating attacks across systems and
                devices
              </p>
            </div>

            <div className="py-8 sm:py-16 px-4 sm:px-6">
              <div className="max-w-7xl mx-auto">
                <div className="grid gap-6 sm:gap-8">
                  {serviceDetails
                    .filter((s) => s.category === "Threat Defense & Protection")
                    .map((service) => (
                      <div
                        key={service.id}
                        className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] group"
                      >
                        <ImageWithFallback
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-b from-black/60 to-black/40"></div>
                        <div className="absolute inset-0 p-4 sm:p-6 md:p-8 flex flex-col justify-between text-white">
                          <div>
                            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6">
                              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-blue-400 rounded-xl sm:rounded-2xl flex items-center justify-center">
                                {service.icon}
                              </div>
                              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">
                                {service.title}
                              </h3>
                            </div>
                            <p className="text-gray-200 text-sm sm:text-base mb-4 sm:mb-6">
                              {service.description}
                            </p>

                            {/* Key Features */}
                            <div className="space-y-2 sm:space-y-3">
                              <h4 className="font-semibold text-white text-xs sm:text-sm uppercase tracking-wide">
                                Key Features
                              </h4>
                              <ul className="space-y-1 sm:space-y-2">
                                {service.features
                                  .slice(0, 3)
                                  .map((feature, index) => (
                                    <li
                                      key={index}
                                      className="flex items-start gap-2 text-xs sm:text-sm text-gray-200"
                                    >
                                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0"></div>
                                      <span className="flex-1">{feature}</span>
                                    </li>
                                  ))}
                              </ul>
                            </div>
                          </div>

                          <button
                            onClick={() => openServiceModal(service.id)}
                            className="self-start px-4 sm:px-6 py-1.5 sm:py-2 bg-white text-black rounded-full hover:bg-gray-100 transition-colors font-semibold text-sm sm:text-base"
                          >
                            Explore Solutions
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </section>

          {/* Network, Cloud & Data Security - Split Grid Style */}
          <section
            id="network-cloud-datasecurity"
            className="space-y-8 sm:space-y-12"
          >
            <div className="text-center space-y-3 sm:space-y-4 px-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                Network, Cloud & Data Security
              </h2>
              <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto">
                Protecting network infrastructure, cloud environments, and
                sensitive data
              </p>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {serviceDetails
                .filter((s) => s.category === "Network, Cloud & Data Security")
                .map((service, index) => (
                  <div
                    key={service.id}
                    className={`bg-gray-50 py-8 sm:py-16 px-4 sm:px-6 ${index > 0 ? "mt-6 sm:mt-8" : ""
                      }`}
                  >
                    <div className="max-w-7xl mx-auto">
                      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 sm:gap-8">
                        {/* Image Section - Always on top for mobile */}
                        <div className="relative h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px] rounded-2xl sm:rounded-3xl overflow-hidden order-1 lg:order-0">
                          <ImageWithFallback
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/30"></div>
                        </div>

                        {/* Content Section */}
                        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center h-auto min-h-[250px] sm:min-h-[350px] md:min-h-[450px] lg:min-h-[550px] shadow-lg order-2 lg:order-0">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-blue-400/20 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                            {service.icon}
                          </div>
                          <h2 className="text-2xl sm:text-3xl md:text-4xl mb-4 sm:mb-6">
                            {service.title}
                          </h2>
                          <p className="text-gray-600 text-base sm:text-lg mb-4 sm:mb-6">
                            {service.description}
                          </p>

                          {/* Key Features */}
                          <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                            <h4 className="font-semibold text-gray-900 text-xs sm:text-sm uppercase tracking-wide">
                              Key Features
                            </h4>
                            <ul className="space-y-2 sm:space-y-3">
                              {service.features
                                .slice(0, 4)
                                .map((feature, index) => (
                                  <li
                                    key={index}
                                    className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-gray-700"
                                  >
                                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0"></div>
                                    <span className="flex-1">{feature}</span>
                                  </li>
                                ))}
                            </ul>
                          </div>

                          <button
                            onClick={() => openServiceModal(service.id)}
                            className="self-start px-4 sm:px-6 md:px-8 py-2 sm:py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm sm:text-base"
                          >
                            Get Protected
                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </section>

          {/* Identity, Access & Governance - Consistent Card Design */}
          <section
            id="idtentiy-access-governance"
            className="space-y-8 sm:space-y-12"
          >
            <div className="text-center space-y-3 sm:space-y-4 px-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                Identity, Access & Governance
              </h2>
              <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto">
                Managing user identities, privileges, and ensuring compliance
                with frameworks
              </p>
            </div>

            <div className="py-8 sm:py-16 px-4 sm:px-6">
              <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
                  {serviceDetails
                    .filter(
                      (s) => s.category === "Identity, Access & Governance"
                    )
                    .map((service) => (
                      <div
                        key={service.id}
                        className="bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-gray-200 hover:shadow-lg sm:hover:shadow-xl transition-all duration-300"
                      >
                        {/* Image Header */}
                        <div className="relative h-32 sm:h-40 md:h-48 overflow-hidden">
                          <ImageWithFallback
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/20"></div>
                          <div className="absolute top-3 left-4 sm:top-4 sm:left-6">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/90 rounded-lg sm:rounded-xl flex items-center justify-center backdrop-blur-sm">
                              {service.icon}
                            </div>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                          <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                            {service.title}
                          </h3>
                          <p className="text-gray-600 text-sm sm:text-base">
                            {service.description}
                          </p>

                          {/* Features */}
                          <div className="space-y-2 sm:space-y-3">
                            <h4 className="font-semibold text-gray-900 text-xs sm:text-sm uppercase tracking-wide">
                              Key Features
                            </h4>
                            <ul className="space-y-1 sm:space-y-2">
                              {service.features
                                .slice(0, 4)
                                .map((feature, index) => (
                                  <li
                                    key={index}
                                    className="flex items-start gap-2 text-xs sm:text-sm text-gray-700"
                                  >
                                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0"></div>
                                    <span className="flex-1">{feature}</span>
                                  </li>
                                ))}
                            </ul>
                          </div>

                          <button
                            onClick={() => openServiceModal(service.id)}
                            className="self-start px-4 sm:px-6 md:px-8 py-2 sm:py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm sm:text-base"
                          >
                            Learn More
                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Service Details Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-[90vw] sm:max-w-[95vw] md:max-w-4xl lg:max-w-6xl mx-2 sm:mx-auto border-0 rounded-xl sm:rounded-2xl">
          <DialogHeader className="px-4 sm:px-6 pt-4 sm:pt-6">
            <DialogTitle className="text-xl sm:text-2xl md:text-3xl mb-2 sm:mb-4">
              {selectedService?.title}
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-sm sm:text-base md:text-lg mb-4 sm:mb-6">
              {selectedService?.description}
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 p-4 sm:p-6">
            {/* Left - Image Card */}
            <div className="relative h-[250px] sm:h-[350px] md:h-[450px] rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden order-1 lg:order-0">
              <ImageWithFallback
                src={selectedService?.image || ""}
                alt={selectedService?.title || ""}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30"></div>
            </div>

            {/* Right - Info Card */}
            <div className="bg-white rounded-xl sm:rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 flex flex-col justify-center shadow-lg order-2 lg:order-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-blue-400/10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                {selectedService?.icon}
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-4 sm:mb-6">
                {selectedService?.title}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-4 sm:mb-6 md:mb-8">
                {selectedService?.description}
              </p>
              <div className="mb-4 sm:mb-6">
                <h3 className="text-lg sm:text-xl font-bold mb-2">Features</h3>
                <ul className="space-y-1 sm:space-y-2">
                  {selectedService?.features.map((feature, index) => (
                    <li
                      key={index}
                      className="text-gray-600 text-xs sm:text-sm flex items-start gap-2"
                    >
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-2">Benefits</h3>
                <ul className="space-y-1 sm:space-y-2">
                  {selectedService?.benefits.map((benefit, index) => (
                    <li
                      key={index}
                      className="text-gray-600 text-xs sm:text-sm flex items-start gap-2"
                    >
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0"></div>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
