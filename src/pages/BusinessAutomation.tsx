import React, { useEffect } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  MessageCircle,
  BarChart3,
  Bot,
  Zap,
  Users,
  // Shield,
  Building,
  Camera,
  ArrowRight,
  // Mail,
  MessageSquare,
  HeadphonesIcon,
  // Cpu,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";

import bannerImg from "/businessautomation/businessautomation_banner.png";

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
    id: "ai-marketing-automation",
    title: "AI-Driven Marketing Automation",
    icon: <Zap className="w-8 h-8" />,
    category: "Sales & Marketing Automation",
    description:
      "Zero manual effort. Infinite engagement. Automating acquisition, engagement, and conversions using intelligent workflows.",
    features: [
      "Automated multi-channel campaign execution",
      "AI-based audience targeting & personalization",
      "Behavior-triggered workflows",
      "Retargeting & engagement optimization",
      "Real-time performance analysis",
    ],
    benefits: [
      "Reduce manual effort by 80%",
      "Increase engagement rates",
      "Personalized customer journeys",
      "Real-time campaign optimization",
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
  },
  {
    id: "lead-nurturing",
    title: "Intelligent Lead Nurturing & Follow-Ups",
    icon: <Users className="w-8 h-8" />,
    category: "Sales & Marketing Automation",
    description:
      "Convert leads automatically — faster than ever with AI-powered nurturing sequences.",
    features: [
      "Auto follow-up sequences",
      "AI-based lead scoring",
      "Personalized email/WhatsApp sequences",
      "Pipeline-based workflow automation",
      "Conversion-stage predictions",
    ],
    benefits: [
      "Increase conversion rates by 60%",
      "Reduce response time to minutes",
      "Automated lead qualification",
      "Personalized customer interactions",
    ],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
  },
  {
    id: "smart-analytics",
    title: "Smart Analytics & Audience Segmentation",
    icon: <BarChart3 className="w-8 h-8" />,
    category: "Sales & Marketing Automation",
    description:
      "Know your customers. Anticipate their needs with AI-driven insights and segmentation.",
    features: [
      "AI-driven segmentation by behavior, demographics, intent",
      "Predictive customer modeling",
      "Engagement heatmaps & trend forecasting",
      "Real-time data dashboards",
      "Multi-source analytics consolidation",
    ],
    benefits: [
      "Data-driven decision making",
      "Improved targeting accuracy",
      "Real-time performance insights",
      "Automated reporting",
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
  },
  {
    id: "unified-communication",
    title: "Unified Communication & CRM Integration",
    icon: <MessageCircle className="w-8 h-8" />,
    category: "Customer Engagement Automation",
    description:
      "One platform. All conversations. Total visibility across all communication channels.",
    features: [
      "360° customer interaction dashboard",
      "Unified leads + messages + ad campaign insights",
      "CRM-driven automation triggers",
      "Real-time messaging sync across channels",
      "Auto-logging of all communications",
    ],
    benefits: [
      "Unified customer view",
      "Seamless channel integration",
      "Automated communication tracking",
      "Improved team collaboration",
    ],
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800",
  },
  {
    id: "ai-chatbot",
    title: "Chatbot-Powered Customer Engagement",
    icon: <Bot className="w-8 h-8" />,
    category: "Customer Engagement Automation",
    description:
      "24×7 conversations. 100% efficiency with AI-powered chatbot automation.",
    features: [
      "AI chatbot for support, sales & lead capture",
      "Multi-language conversational automation",
      "CRM + WhatsApp + website integration",
      "Automated ticket creation & routing",
      "Intent detection & natural language replies",
    ],
    benefits: [
      "24/7 customer support",
      "Instant response times",
      "Reduced support costs",
      "Automated lead qualification",
    ],
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800",
  },
  {
    id: "whatsapp-business",
    title: "Centralized WhatsApp Business API Integration",
    icon: <MessageSquare className="w-8 h-8" />,
    category: "Customer Engagement Automation",
    description:
      "Scale communication with security and control through centralized WhatsApp integration.",
    features: [
      "Multi-agent WhatsApp dashboard",
      "Automated responses & templates",
      "Broadcast & bulk messaging capabilities",
      "Secure API-driven CRM integration",
      "Real-time customer data syncing",
    ],
    benefits: [
      "Scalable messaging operations",
      "Secure communication channels",
      "Automated customer interactions",
      "Real-time data synchronization",
    ],
    image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800",
  },
  {
    id: "automated-helpdesk",
    title: "Automated Helpdesk & Escalation Flows",
    icon: <HeadphonesIcon className="w-8 h-8" />,
    category: "Customer Engagement Automation",
    description:
      "Support that never sleeps with intelligent ticket routing and escalation automation.",
    features: [
      "AI ticket routing & priority scoring",
      "Auto-escalation based on SLA/time",
      "Workflow-driven resolution paths",
      "Automated reminders and status updates",
      "Integrated reporting & SLA compliance tracking",
    ],
    benefits: [
      "Faster resolution times",
      "Automated SLA compliance",
      "Reduced manual intervention",
      "Improved customer satisfaction",
    ],
    image: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=800",
  },
  {
    id: "crm-analytics",
    title: "Real-Time CRM Visibility & Insights",
    icon: <BarChart3 className="w-8 h-8" />,
    category: "Business Intelligence",
    description:
      "Every interaction, tracked in real time with comprehensive analytics and insights.",
    features: [
      "Live dashboards for sales, leads & conversions",
      "Activity tracking for all teams",
      "Real-time pipeline performance",
      "Productivity & efficiency analytics",
      "Auto-generated KPI reports",
    ],
    benefits: [
      "Real-time business insights",
      "Data-driven decision making",
      "Automated performance tracking",
      "Improved team productivity",
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
  },
  {
    id: "smart-building",
    title: "IoT-Based Smart Building Automation",
    icon: <Building className="w-8 h-8" />,
    category: "Smart Infrastructure Automation",
    description:
      "Smarter spaces, seamless control with integrated IoT and AI systems.",
    features: [
      "IoT sensors for lighting, HVAC, motion, energy",
      "Smart scheduling & automated control",
      "Energy consumption optimization",
      "Real-time building monitoring",
      "Remote facility management",
    ],
    benefits: [
      "Reduce energy costs by 40%",
      "Automated facility management",
      "Real-time monitoring",
      "Improved space utilization",
    ],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
  },
  {
    id: "smart-surveillance",
    title: "Smart Surveillance & Access Control",
    icon: <Camera className="w-8 h-8" />,
    category: "Smart Infrastructure Automation",
    description:
      "Intelligent security for modern enterprises with AI-powered surveillance systems.",
    features: [
      "AI video analytics & intrusion detection",
      "Facial recognition-based access management",
      "Automated alerts & threat notifications",
      "Remote surveillance & monitoring dashboards",
      "Integrated access logs & audit trails",
    ],
    benefits: [
      "Enhanced security posture",
      "Automated threat detection",
      "Real-time monitoring",
      "Comprehensive audit trails",
    ],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
  },
];

export function BusinessAutomation() {
  useEffect(() => {
    const hasHash = window.location.hash.length > 0;
    if (!hasHash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const [selectedService, setSelectedService] =
    React.useState<ServiceDetails | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const openServiceModal = (serviceId: string) => {
    const service = serviceDetails.find((s) => s.id === serviceId);
    if (service) {
      setSelectedService(service);
      setIsModalOpen(true);
    }
  };

  // Group services by category
  const servicesByCategory = serviceDetails.reduce((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {} as Record<string, ServiceDetails[]>);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={bannerImg}
            alt="Business Automation"
            className="w-full h-full object-fill "
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10 px-4">
          <div className="inline-flex items-center gap-3 mb-6">
            <Zap className="w-12 h-12 text-blue-400" />
            <Bot className="w-12 h-12 text-blue-400" />
          </div>
          <h1 className="text-5xl md:text-6xl text-white mb-6">
            Business <span className="text-blue-400">Automation</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transform your business with AI-powered automation across sales,
            marketing, customer engagement, and smart infrastructure
          </p>
        </div>
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent"></div>
      </section>

      {/* Sales & Marketing Automation - Type 1 Cards (Full Image Cards) */}
      <section id="sales-marketing-automation" className="py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              AI-Powered Sales & Marketing Automation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Automating acquisition, engagement, and conversions using
              intelligent workflows
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {servicesByCategory["Sales & Marketing Automation"]?.map(
              (service, i) => (
                <div
                  key={service.id}
                  className={i === 2 ? "lg:col-span-2" : ""}
                >
                  <Type1Card
                    service={service}
                    onClick={() => openServiceModal(service.id)}
                  />
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Customer Engagement Automation - Mixed Layout */}
      <section
        id="communication-customer-engagement"
        className="bg-gray-50 py-16 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Unified Communication & Customer Engagement
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Integrating all communication channels for seamless, automated
              customer interactions
            </p>
          </div>

          {/* Right Side - Type 2 Cards */}
          <div className="grid lg:grid-cols-2 gap-6">
            {servicesByCategory["Customer Engagement Automation"].map(
              (service) => (
                <Type2Card
                  key={service.id}
                  service={service}
                  onClick={() => openServiceModal(service.id)}
                />
              )
            )}
          </div>
        </div>
      </section>

      {/* Business Intelligence & Smart Infrastructure - Split Section */}
      <section
        id="iot-driven-smart-infrastructure"
        className="py-16 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-12">
            {/* Smart Infrastructure - Type 2 Cards */}
            <div>
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  IoT-Driven Smart Infrastructure
                </h3>
                <p className="text-gray-600">
                  Automating physical environments with integrated IoT and AI
                  systems
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {servicesByCategory["Smart Infrastructure Automation"]?.map(
                  (service) => (
                    <Type2Card
                      key={service.id}
                      service={service}
                      onClick={() => openServiceModal(service.id)}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="real-time-business-intelligence"
        className="py-16 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-12">
            {/* Business Intelligence - Type 2 Cards */}
            <div>
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  Real-Time Business Intelligence
                </h3>
                <p className="text-gray-600">
                  Giving teams the visibility and intelligence needed to make
                  decisions instantly
                </p>
              </div>

              {servicesByCategory["Business Intelligence"]?.map((service) => (
                <Type1Card
                  key={service.id}
                  service={service}
                  onClick={() => openServiceModal(service.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Details Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          {selectedService && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-blue-400/20 rounded-2xl flex items-center justify-center text-blue-600">
                    {selectedService.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">
                      {selectedService.category}
                    </p>
                    <DialogTitle className="text-3xl">
                      {selectedService.title}
                    </DialogTitle>
                  </div>
                </div>
                <DialogDescription className="text-gray-600 text-lg">
                  {selectedService.description}
                </DialogDescription>
              </DialogHeader>

              <div className="grid lg:grid-cols-2 gap-8 mt-6">
                {/* Left - Image */}
                <div className="relative h-[400px] rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent"></div>
                </div>

                {/* Right - Details */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl mb-3 flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      Key Features
                    </h3>
                    <ul className="space-y-2">
                      {selectedService.features.map((feature, index) => (
                        <li
                          key={index}
                          className="text-gray-600 text-sm flex items-start gap-2"
                        >
                          <ArrowRight className="w-4 h-4 text-blue-400 mt-1 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="text-xl mb-3 flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      Benefits
                    </h3>
                    <ul className="space-y-2">
                      {selectedService.benefits.map((benefit, index) => (
                        <li
                          key={index}
                          className="text-gray-600 text-sm flex items-start gap-2"
                        >
                          <ArrowRight className="w-4 h-4 text-blue-400 mt-1 shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Type 1 Card - Full Image Card with Overlay
interface CardProps {
  service: ServiceDetails;
  onClick: () => void;
}

function Type1Card({ service, onClick }: CardProps) {
  return (
    <div className="relative rounded-3xl overflow-hidden h-[400px] group">
      <ImageWithFallback
        src={service.image}
        alt={service.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/50 to-transparent"></div>
      <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-blue-400 rounded-2xl flex items-center justify-center">
            {service.icon}
          </div>
          <div>
            <p className="text-sm text-gray-300">{service.category}</p>
            <h3 className="text-2xl">{service.title}</h3>
          </div>
        </div>
        <p className="text-gray-200 mb-4">{service.description}</p>

        {/* Key Features Preview */}
        <div className="space-y-2 mb-4">
          <h4 className="text-sm font-semibold text-white">Key Features:</h4>
          <ul className="space-y-1">
            {service.features.slice(0, 2).map((feature, index) => (
              <li
                key={index}
                className="text-xs text-gray-300 flex items-start gap-2"
              >
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0"></div>
                <span className="flex-1">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={onClick}
          className="self-start cursor-pointer px-6 py-2 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition-colors"
        >
          Explore More
        </button>
      </div>
    </div>
  );
}

// Type 2 Card - Image Header with Content Below
function Type2Card({ service, onClick }: CardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow  overflow-hidden group">
      <div className="relative h-48">
        <ImageWithFallback
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-blue-900/20"></div>
        <div className="absolute top-4 right-4 w-10 h-10 bg-blue-400 rounded-xl flex items-center justify-center text-white">
          {service.icon}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1">
            <p className="text-sm text-gray-500 mb-1">{service.category}</p>
            <h4 className="text-xl font-semibold">{service.title}</h4>
          </div>
        </div>
        <p className="text-gray-600 mb-4 text-sm">{service.description}</p>

        {/* Key Features Preview */}
        <div className="space-y-2 mb-4">
          <h4 className="text-sm font-semibold text-gray-900">Key Features:</h4>
          <ul className="space-y-1">
            {service.features.slice(0, 2).map((feature, index) => (
              <li
                key={index}
                className="text-xs text-gray-600 flex items-start gap-2"
              >
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 shrink-0"></div>
                <span className="flex-1">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={onClick}
          className="px-6 py-2 cursor-pointer bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors "
        >
          Learn More
        </button>
      </div>
    </div>
  );
}
