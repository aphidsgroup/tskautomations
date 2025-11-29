// import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import { HashLink } from "react-router-hash-link";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-10 sm:py-12 rounded-tl-4xl rounded-tr-4xl">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 md:gap-12 mb-6 sm:mb-8">
          {/* Logo & Social */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <img src="./logo_2.png" alt="" className="w-10 sm:w-12 md:w-13" />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white tracking-wide text-sm sm:text-base">TSK</span>
                  <span className="text-white text-sm sm:text-base">Automations</span>
                </div>
                <div className="text-[9px] sm:text-[10px] text-teal-400">
                  Simplify Your Smart Living
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                to="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-teal-500/20 hover:border-teal-500 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </Link>
              <Link
                to="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-teal-500/20 hover:border-teal-500 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </Link>
              <Link
                to="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-teal-500/20 hover:border-teal-500 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </Link>
              <Link
                to="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-teal-500/20 hover:border-teal-500 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white mb-4 sm:mb-6 text-base sm:text-lg">Products</h3>
            <ul className="space-y-3">
              <li>
                <HashLink
                  smooth
                  to="/cyber-security#"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Cyber Security
                </HashLink>
              </li>
              <li>
                <HashLink
                  smooth
                  to="/system-integration#"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  System Integration (SI)
                </HashLink>
              </li>
              <li>
                <HashLink
                  smooth
                  to="/managed-it#"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Managed IT
                </HashLink>
              </li>
              <li>
                <HashLink
                  smooth
                  to="/cloud-computing#"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Cloud Computing
                </HashLink>
              </li>
              <li>
                <HashLink
                  smooth
                  to="/business-automation#"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Business Automation
                </HashLink>
              </li>
            </ul>
          </div>

          {/* Solution */}
          <div>
            <h3 className="text-white mb-4 sm:mb-6 text-base sm:text-lg">Solution</h3>
            <ul className="space-y-3">
              <li>
                <HashLink
                  smooth
                  to="/business-automation/#sales-marketing-automation"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  AI-Powered Sales & Marketing Automation
                </HashLink>
              </li>
              <li>
                <HashLink
                  smooth
                  to="/business-automation/#communication-customer-engagement"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Unified Communication & Customer Engagement
                </HashLink>
              </li>
              <li>
                <HashLink
                  smooth
                  to="/business-automation/#iot-driven-smart-infrastructure"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  IoT-Driven Smart Infrastructure
                </HashLink>
              </li>
              <li>
                <HashLink
                  smooth
                  to="/business-automation/#real-time-business-intelligence"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Real-Time Business Intelligence
                </HashLink>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4 sm:mb-6 text-base sm:text-lg">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <HashLink
                  smooth
                  to="/#about-us"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  About Us
                </HashLink>
              </li>
              <li>
                <Link
                  to="/tskbrochure.pdf"
                  download={"TSK-Brochure.pdf"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  Download Brochure
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-white mb-4 sm:mb-6 text-base sm:text-lg">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-1" />
                <span className="text-gray-400 text-sm">
                  No. 29, Shanti Towers, Whites Lane,
                  <br /> Royapeetah, Chennai - 600014
                  <br />
                  Tamil Nadu, India.
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-teal-400 shrink-0" />
                <Link
                  to="mailto:info@smartnode.in"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  info@tskautomations.com
                </Link>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-400 shrink-0" />
                <Link
                  to="tel:+919884098826"
                  className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
                >
                  +917863808713
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* App Store Buttons
        <div className="flex items-center justify-end gap-4 mb-8 pb-8 border-b border-white/10">
          <Link
            to="https://play.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 rounded-lg px-4 py-2 hover:border-teal-500 transition-colors"
          >
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              <div className="text-left">
                <div className="text-[8px] text-gray-400">GET IT ON</div>
                <div className="text-xs text-white">Google Play</div>
              </div>
            </div>
          </Link>
          <Link
            to="https://apps.apple.com"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 rounded-lg px-4 py-2 hover:border-teal-500 transition-colors"
          >
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
              </svg>
              <div className="text-left">
                <div className="text-[8px] text-gray-400">Download on the</div>
                <div className="text-xs text-white">App Store</div>
              </div>
            </div>
          </Link>
        </div> */}

        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm">
          © 2025 Smart Node. All Rights Reserved.
          <span className="mx-2">|</span>
          <Link to="#" className="hover:text-teal-400 transition-colors">
            Privacy Policy
          </Link>
          <span className="mx-2">|</span>
          <span>Design & Developed by BBM</span>
        </div>
      </div>
    </footer>
  );
}
