import React, { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    // automationFor: "Apartment",
    // projectType: "New Building",
    controlFor: [] as string[],
    contactNumber: "",
    city: "",
    message: "",
    levelup: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleCheckboxChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      controlFor: prev.controlFor.includes(value)
        ? prev.controlFor.filter((item) => item !== value)
        : [...prev.controlFor, value],
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
      {/* Left Side - Info */}
      <div className="bg-linear-to-br from-gray-50 to-white p-8 lg:p-12 rounded-2xl">
        <h2 className="text-4xl mb-4">
          Having
          <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-teal-500 to-cyan-500">
            Questions?
          </span>
        </h2>
        <p className="text-gray-700 text-lg mb-8">
          "Let's make a Smarter
          <br />
          World together"
        </p>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-teal-600" />
            </div>
            <a
              href="tel:+919884098826"
              className="text-gray-700 hover:text-teal-600 transition-colors"
            >
              +919884098826
            </a>
            <a
              href="tel:044 46030632"
              className="text-gray-700 hover:text-teal-600 transition-colors"
            >
              +044 4603 0632
            </a>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-teal-600" />
            </div>
            <a
              href="mailto:info@tskautomations.com"
              className="text-gray-700 hover:text-teal-600 transition-colors"
            >
              info@tskautomations.com
            </a>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-teal-600" />
            </div>
            <address className="text-gray-700 not-italic">
              No: 29, Shanti Towers, Whites Lane,
              <br />
              Royapeetah, Chennai,
              <br />
              Tamil Nadu, India - 600014
            </address>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-teal-600" />
            </div>
            <a
              href="mailto:info@tskautomations.com"
              className="text-gray-700 hover:text-teal-600 transition-colors"
            >
              www.tskautomations.com
            </a>
          </div>
        </div>

        {/* <div className="mt-8">
          <div className="flex items-center gap-3 mb-8">
            <img
              src="./logo_2.png"
              alt=""
              className="w-13 bg-black rounded-full"
            />
          </div>
        </div> */}
      </div>

      {/* Right Side - Form */}
      <div className="bg-white p-8 lg:p-12 rounded-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <Label htmlFor="name" className="text-gray-700 mb-2 block">
                Name
              </Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full"
                required
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-gray-700 mb-2 block">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full"
                required
              />
            </div>
          </div>

          {/* <div className="grid grid-cols-2 gap-4">
            <div>
              <Label
                htmlFor="automationFor"
                className="text-gray-700 mb-2 block"
              >
                Automation For
              </Label>
              <select
                id="automationFor"
                value={formData.automationFor}
                onChange={(e) =>
                  setFormData({ ...formData, automationFor: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="Office">Office</option>
                <option value="Hotel">Hotel</option>
                <option value="Hospital">Hospital</option>
              </select>
            </div>
            <div>
              <Label htmlFor="projectType" className="text-gray-700 mb-2 block">
                Project Type
              </Label>
              <select
                id="projectType"
                value={formData.projectType}
                onChange={(e) =>
                  setFormData({ ...formData, projectType: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="New Building">New Building</option>
                <option value="Renovation">Renovation</option>
                <option value="Retrofit">Retrofit</option>
              </select>
            </div>
          </div> */}

          <div className="grid grid-cols-1 gap-4">
            <div>
              <Label
                htmlFor="contactNumber"
                className="text-gray-700 mb-2 block"
              >
                Contact Number
              </Label>
              <Input
                id="contactNumber"
                type="tel"
                value={formData.contactNumber}
                onChange={(e) =>
                  setFormData({ ...formData, contactNumber: e.target.value })
                }
                className="w-full"
                required
              />
            </div>
          </div>

          <div>
            <Label className="text-gray-700 mb-3 block">
              Which Services you want? (you can select multiple option)
            </Label>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="lighting"
                  checked={formData.controlFor.includes("Cyber Security")}
                  onCheckedChange={() => handleCheckboxChange("Cyber Security")}
                />
                <Label htmlFor="lighting" className="text-sm cursor-pointer">
                  Cyber Security
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="safety"
                  checked={formData.controlFor.includes(
                    "System Integration (SI)"
                  )}
                  onCheckedChange={() =>
                    handleCheckboxChange("System Integration (SI)")
                  }
                />
                <Label htmlFor="safety" className="text-sm cursor-pointer">
                  System Integration (SI)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="curtain"
                  checked={formData.controlFor.includes("Managed IT")}
                  onCheckedChange={() => handleCheckboxChange("Managed IT")}
                />
                <Label htmlFor="curtain" className="text-sm cursor-pointer">
                  Managed IT
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="theatre"
                  checked={formData.controlFor.includes("Cloud Computing")}
                  onCheckedChange={() =>
                    handleCheckboxChange("Cloud Computing")
                  }
                />
                <Label htmlFor="theatre" className="text-sm cursor-pointer">
                  Cloud Computing
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="automation"
                  checked={formData.controlFor.includes("Business Automation")}
                  onCheckedChange={() =>
                    handleCheckboxChange("Business Automation")
                  }
                />
                <Label htmlFor="automation" className="text-sm cursor-pointer">
                  Business Automation
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="levelup"
                  checked={formData.controlFor.includes("levelup")}
                  onCheckedChange={() => handleCheckboxChange("levelup")}
                />
                <Label htmlFor="levelup" className="text-sm cursor-pointer">
                  LevelUp
                </Label>
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="message" className="text-gray-700 mb-2 block">
              Requirements
            </Label>
            <Input
              id="message"
              type="text"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-black text-white px-10 py-3 rounded-lg hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
