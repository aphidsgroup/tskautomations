import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import "../styles/Button.css";

import brochure from "/brochure_logo.png";
import contact_us from "/contact_us_logo.png";

import logo from "/logo_2.png";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import ContactForm from "./ContactForm";
import { useContact } from "./context/ContactContext";

export default function Header() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  const { isContactOpen, openContact, closeContact } = useContact();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    setMobileMenuOpen(false);
  };

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
    setMobileDropdown(null);
  };

  const toggleMobileDropdown = (dropdown: string) => {
    setMobileDropdown(mobileDropdown === dropdown ? null : dropdown);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-linear-to-b from-black to-black/40 backdrop-blur-md">
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="cursor-default flex items-center gap-2 sm:gap-3">
            <Link
              to={"/"}
              onClick={scrollToTop}
              className="flex items-center gap-2 sm:gap-3 group"
            >
              <img
                src={logo}
                alt="TSK Automations"
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-13 md:h-13 object-contain"
              />

              <div className="flex flex-col">
                <div className="flex items-baseline gap-1 sm:gap-2">
                  <span className="text-white font-bold text-lg sm:text-xl md:text-2xl">TSK</span>
                  <span className="text-blue-400 uppercase font-bold text-base sm:text-lg md:text-xl">
                    Automations
                  </span>
                </div>
                <div className="text-[7px] sm:text-[8px] md:text-[9px] uppercase font-bold text-white tracking-[0.1em] sm:tracking-[0.15em]">
                  Empowering, IT securing futures
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <div
              className="relative p-1"
              onMouseEnter={() => setActiveDropdown("cyber-security")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <HashLink
                smooth
                to="/cyber-security#"
                className="text-white text-xs cursor-pointer hover:text-teal-400 transition-colors flex items-center gap-1"
              >
                Cyber Security
                <ChevronDown className="w-4 h-4" />
              </HashLink>
              {activeDropdown === "cyber-security" && (
                <div className="absolute top-full left-0  w-48 bg-black/95 border border-white/10 rounded-lg p-2 backdrop-blur-md">
                  <HashLink
                    smooth
                    to="/cyber-security/#security-operations-managed-services"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Security Operations & Managed Services
                  </HashLink>
                  <HashLink
                    smooth
                    to="/cyber-security/#threat-defence-protection"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Threat Defense & Protection
                  </HashLink>
                  <HashLink
                    smooth
                    to="/cyber-security/#network-cloud-datasecurity"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Network, Cloud & Data Security
                  </HashLink>
                  <HashLink
                    smooth
                    to="/cyber-security/#idtentiy-access-governance"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Identity, Access & Governance
                  </HashLink>
                </div>
              )}
            </div>

            <div
              className="relative py-1"
              onMouseEnter={() => setActiveDropdown("system-integration")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <HashLink
                smooth
                to="/system-integration#"
                className="text-white text-xs cursor-pointer hover:text-teal-400 transition-colors flex items-center gap-1"
              >
                System Integration
                <ChevronDown className="w-4 h-4" />
              </HashLink>
              {activeDropdown === "system-integration" && (
                <div className="absolute top-full left-0  w-48 bg-black/95 border border-white/10 rounded-lg p-2 backdrop-blur-md">
                  <HashLink
                    smooth
                    to="/system-integration/#infrastructure-strategy-design"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Infrastructure Strategy & Design
                  </HashLink>
                  <HashLink
                    smooth
                    to="/system-integration/#cloud-digital-transformation"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Cloud & Digital Transformation
                  </HashLink>
                  <HashLink
                    smooth
                    to="/system-integration/#enterprise-connectivity-collaboration"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Enterprise Connectivity & Collaboration
                  </HashLink>
                  <HashLink
                    smooth
                    to="/system-integration/#security-lifecycle-management"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Security & Lifecycle Management
                  </HashLink>
                </div>
              )}
            </div>

            <div
              className="relative py-1"
              onMouseEnter={() => setActiveDropdown("managed-it")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <HashLink
                smooth
                to="/managed-it#"
                className="text-white cursor-pointer text-xs hover:text-teal-400 transition-colors flex items-center gap-1"
              >
                Managed IT
                <ChevronDown className="w-4 h-4" />
              </HashLink>

              {activeDropdown === "managed-it" && (
                <div className="absolute top-full left-0  w-48 bg-black/95 border border-white/10 rounded-lg p-2 backdrop-blur-md">
                  <HashLink
                    smooth
                    to="/managed-it/#infrastructure-operations-management"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Infrastructure & Operations Management
                  </HashLink>
                  <HashLink
                    smooth
                    to="/managed-it/#cloud-data-continuity-solutions"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Cloud, Data & Continuity Solutions
                  </HashLink>
                  <HashLink
                    smooth
                    to="/managed-it/#endpoint-user-asset-management"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Endpoint, User & Asset Management
                  </HashLink>
                  <HashLink
                    smooth
                    to="/managed-it/#security-first-it-governance"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Security-First IT Governance
                  </HashLink>
                </div>
              )}
            </div>

            <div
              className="relative py-1"
              onMouseEnter={() => setActiveDropdown("cloud-computing")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <HashLink
                smooth
                to="/cloud-computing#"
                className="text-white cursor-pointer text-xs hover:text-teal-400 transition-colors flex items-center gap-1"
              >
                Cloud Computing
                <ChevronDown className="w-4 h-4" />
              </HashLink>
              {activeDropdown === "cloud-computing" && (
                <div className="absolute top-full left-0  w-48 bg-black/95 border border-white/10 rounded-lg p-2 backdrop-blur-md">
                  <HashLink
                    smooth
                    to="/cloud-computing/#cloud-strategy-planning-governance"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Cloud Strategy, Planning & Governance
                  </HashLink>
                  <HashLink
                    smooth
                    to="/cloud-computing/#cloud-migration-deployment-services"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Cloud Migration & Deployment Services
                  </HashLink>
                  <HashLink
                    smooth
                    to="/cloud-computing/#multi-cloud-infrastructure"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Multi-Cloud, Hybrid & Infrastructure Management
                  </HashLink>
                  <HashLink
                    smooth
                    to="/cloud-computing/#security-automation"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Cloud Security, Resilience & Automation
                  </HashLink>
                </div>
              )}
            </div>

            <div
              className="relative py-1"
              onMouseEnter={() => setActiveDropdown("business-automation")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <HashLink
                smooth
                to="/business-automation#"
                className="text-white text-xs cursor-pointer hover:text-teal-400 transition-colors flex items-center gap-1"
              >
                Business Automation
                <ChevronDown className="w-4 h-4" />
              </HashLink>
              {activeDropdown === "business-automation" && (
                <div className="absolute top-full left-0  w-48 z-20 bg-black/95 border border-white/10 rounded-lg p-2 backdrop-blur-md">
                  <HashLink
                    smooth
                    to="/business-automation/#sales-marketing-automation"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    AI-Powered Sales & Marketing Automation
                  </HashLink>
                  <HashLink
                    smooth
                    to="/business-automation/#communication-customer-engagement"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Unified Communication & Customer Engagement
                  </HashLink>
                  <HashLink
                    smooth
                    to="/business-automation/#iot-driven-smart-infrastructure"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    IoT-Driven Smart Infrastructure
                  </HashLink>
                  <HashLink
                    smooth
                    to="/business-automation/#real-time-business-intelligence"
                    className="block px-4 py-2 text-white hover:text-teal-400 text-xs"
                  >
                    Real-Time Business Intelligence
                  </HashLink>
                </div>
              )}
            </div>

            <Link
              to="/level-up#"
              className="relative btn-1 cursor-pointer inline-block px-1 hover:px-6 hover:py-2 font-black uppercase text-black rounded-full 
  transition-all duration-300 hover:bg-yellow-400 hover:text-black hover:font-black hover:scale-105 text-xs"
            >
              Level Up
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <Link
              to="/tskbrochure.pdf"
              download={"TSK-Brochure.pdf"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white text-sm lg:flex gap-1 flex-col ml-3 hidden w-7 h-7 cursor-pointer rounded-full  items-center justify-center "
            >
              {/* <Book className="w-5 h-5 text-black" /> */}
              <img src={brochure} />
              <span className="text-[10px]">PortFolio</span>
            </Link>

            {/* Contact Form Button */}
            <Sheet
              open={isContactOpen}
              onOpenChange={(open) => {
                if (!open) closeContact();
              }}
            >
              <SheetTrigger asChild>
                <button
                  onClick={openContact}
                  className="text-white text-sm lg:flex gap-1 flex-col ml-5 hidden w-7 h-7 cursor-pointer rounded-full  items-center justify-center "
                  aria-label="Contact Us"
                >
                  <img src={contact_us} />

                  <span className="text-[10px] flex">ContactUs</span>
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full bg-gray-200 rounded-none sm:rounded-2xl sm:max-w-2xl lg:max-w-4xl overflow-y-auto p-4 sm:p-6"
              >
                <SheetHeader className="mb-4 sm:mb-6">
                  <SheetTitle className="text-xl sm:text-2xl text-center sm:text-left">
                    Get In Touch
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-0">
                  <ContactForm />
                </div>
              </SheetContent>
            </Sheet>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-teal-500/30 flex items-center justify-center hover:bg-white/70 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-black" />
              ) : (
                <Menu className="w-5 h-5 text-black" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-14 sm:top-16 bg-black/95 backdrop-blur-md border-t border-white/10 mt-2 w-full overflow-y-auto max-h-[calc(100vh-4rem)]">
            <div className="container mx-auto px-4 sm:px-6 py-4 w-full">
              <nav className="flex flex-col gap-4">
                {/* Mobile Dropdown for Cyber Security */}
                <div className="border-b border-white/10">
                  <button
                    onClick={() => toggleMobileDropdown("cybersecurity")}
                    className="text-white text-sm hover:text-teal-400 transition-colors py-2 flex items-center justify-between w-full"
                  >
                    <HashLink
                      smooth
                      to="/cyber-security#"
                      className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                      onClick={handleMobileLinkClick}
                    >
                      <span>Cyber Security</span>
                    </HashLink>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileDropdown === "cybersecurity" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileDropdown === "cybersecurity" && (
                    <div className="pl-4 pb-2 flex flex-col gap-2">
                      <HashLink
                        smooth
                        to="/cyber-security/#security-operations-managed-services"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Security Operations & Managed Services
                      </HashLink>
                      <HashLink
                        smooth
                        to="/cyber-security/#threat-defence-protection"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Threat Defense & Protection
                      </HashLink>
                      <HashLink
                        smooth
                        to="/cyber-security/#network-cloud-datasecurity"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Network, Cloud & Data Security
                      </HashLink>
                      <HashLink
                        smooth
                        to="/cyber-security/#idtentiy-access-governance"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Identity, Access & Governance
                      </HashLink>
                    </div>
                  )}
                </div>

                {/* Mobile Dropdown for System Integration */}
                <div className="border-b border-white/10">
                  <button
                    onClick={() => toggleMobileDropdown("system-integration")}
                    className="text-white text-sm hover:text-teal-400 transition-colors py-2 flex items-center justify-between w-full"
                  >
                    <HashLink
                      smooth
                      to="/system-integration#"
                      className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                      onClick={handleMobileLinkClick}
                    >
                      <span>System Integration</span>
                    </HashLink>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileDropdown === "system-integration"
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>
                  {mobileDropdown === "system-integration" && (
                    <div className="pl-4 pb-2 flex flex-col gap-2">
                      <HashLink
                        smooth
                        to="/system-integration/#infrastructure-strategy-design"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Infrastructure Strategy & Design
                      </HashLink>
                      <HashLink
                        smooth
                        to="/system-integration/#cloud-digital-transformation"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Cloud & Digital Transformation
                      </HashLink>
                      <HashLink
                        smooth
                        to="/system-integration/#enterprise-connectivity-collaboration"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Enterprise Connectivity & Collaboration
                      </HashLink>
                      <HashLink
                        smooth
                        to="/system-integration/#security-lifecycle-management"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Security & Lifecycle Management
                      </HashLink>
                    </div>
                  )}
                </div>

                {/* Mobile Dropdown for Managed IT */}
                <div className="border-b border-white/10">
                  <button
                    onClick={() => toggleMobileDropdown("managed-it")}
                    className="text-white text-sm hover:text-teal-400 transition-colors py-2 flex items-center justify-between w-full"
                  >
                    <HashLink
                      smooth
                      to="/managed-it#"
                      className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                      onClick={handleMobileLinkClick}
                    >
                      <span>Managed IT</span>
                    </HashLink>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileDropdown === "managed-it" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileDropdown === "managed-it" && (
                    <div className="pl-4 pb-2 flex flex-col gap-2">
                      <HashLink
                        smooth
                        to="/managed-it/#infrastructure-operations-management"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Infrastructure & Operations Management
                      </HashLink>
                      <HashLink
                        smooth
                        to="/managed-it/#cloud-data-continuity-solutions"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Cloud, Data & Continuity Solutions
                      </HashLink>
                      <HashLink
                        smooth
                        to="/managed-it/#endpoint-user-asset-management"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Endpoint, User & Asset Management
                      </HashLink>
                      <HashLink
                        smooth
                        to="/managed-it/#security-first-it-governance"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Security-First IT Governance
                      </HashLink>
                    </div>
                  )}
                </div>

                {/* Mobile Dropdown for Cloud Computing */}
                <div className="border-b border-white/10">
                  <button
                    onClick={() => toggleMobileDropdown("cloud-computing")}
                    className="text-white text-sm hover:text-teal-400 transition-colors py-2 flex items-center justify-between w-full"
                  >
                    <HashLink
                      smooth
                      to="/cloud-computing#"
                      className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                      onClick={handleMobileLinkClick}
                    >
                      <span>Cloud Computing</span>
                    </HashLink>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileDropdown === "cloud-computing" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileDropdown === "cloud-computing" && (
                    <div className="pl-4 pb-2 flex flex-col gap-2">
                      <HashLink
                        smooth
                        to="/cloud-computing/#cloud-strategy-planning-governance"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Cloud Strategy, Planning & Governance
                      </HashLink>
                      <HashLink
                        smooth
                        to="/cloud-computing/#cloud-migration-deployment-services"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Cloud Migration & Deployment Services
                      </HashLink>
                      <HashLink
                        smooth
                        to="/cloud-computing/#multi-cloud-infrastructure"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Multi-Cloud, Hybrid & Infrastructure Management
                      </HashLink>
                      <HashLink
                        smooth
                        to="/cloud-computing/#security-automation"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Cloud Security, Resilience & Automation
                      </HashLink>
                    </div>
                  )}
                </div>

                {/* Mobile Dropdown for business-automation */}
                <div className="border-b border-white/10">
                  <button
                    onClick={() => toggleMobileDropdown("business-automation")}
                    className="text-white text-sm hover:text-teal-400 transition-colors py-2 flex items-center justify-between w-full"
                  >
                    <HashLink
                      smooth
                      to="/business-automation#"
                      className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                      onClick={handleMobileLinkClick}
                    >
                      <span>Business Automation</span>
                    </HashLink>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileDropdown === "business-automation"
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>
                  {mobileDropdown === "business-automation" && (
                    <div className="pl-4 pb-2 flex flex-col gap-2">
                      <HashLink
                        smooth
                        to="/business-automation/#sales-marketing-automation"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        AI-Powered Sales & Marketing Automation
                      </HashLink>
                      <HashLink
                        smooth
                        to="/business-automation/#communication-customer-engagement"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Unified Communication & Customer Engagement
                      </HashLink>
                      <HashLink
                        smooth
                        to="/business-automation/#iot-driven-smart-infrastructure"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        IoT-Driven Smart Infrastructure
                      </HashLink>
                      <HashLink
                        smooth
                        to="/business-automation/#real-time-business-intelligence"
                        className="text-white text-xs hover:text-teal-400 transition-colors py-1"
                        onClick={handleMobileLinkClick}
                      >
                        Real-Time Business Intelligence
                      </HashLink>
                    </div>
                  )}
                </div>

                <HashLink
                  smooth
                  to="/level-up#"
                  className="relative btn-1 cursor-pointer inline-block px-6 py-3 font-black uppercase text-black rounded-full 
  transition-all duration-300 bg-yellow-400  hover:scale-105 text-xs"
                  onClick={handleMobileLinkClick}
                >
                  Level Up
                </HashLink>

                {/* Mobile Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-white/10">
                  <Link
                    to="/tskbrochure.pdf"
                    download={"TSK-Brochure.pdf"}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleMobileLinkClick}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white text-black text-sm hover:bg-white/70 transition-colors"
                  >
                    <img src={brochure} className="w-7 h-7" />
                    PortFolio
                  </Link>

                  <Sheet
                    open={isContactOpen}
                    onOpenChange={(open) => {
                      if (!open) closeContact();
                    }}
                  >
                    <SheetTrigger asChild>
                      <button
                        onClick={() => {
                          openContact();
                          handleMobileLinkClick();
                        }}
                        className="flex-1 cursor-pointer flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white text-black text-sm hover:bg-white/70 transition-colors"
                        aria-label="Contact Us"
                      >
                        <img src={contact_us} className="w-7 h-7" />
                        Contact Us
                      </button>
                    </SheetTrigger>
                    <SheetContent
                      side="right"
                      className="w-full bg-gray-200 rounded-none sm:rounded-2xl sm:max-w-2xl lg:max-w-4xl overflow-y-auto p-4 sm:p-6"
                    >
                      <SheetHeader className="mb-4 sm:mb-6">
                        <SheetTitle className="text-xl sm:text-2xl text-center sm:text-left">
                          Get In Touch
                        </SheetTitle>
                      </SheetHeader>
                      <div className="mt-0">
                        <ContactForm />
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
