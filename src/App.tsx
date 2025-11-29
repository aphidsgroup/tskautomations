// import React from "react";
import FloatingButtons from "./components/FloatingButtons";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import { SystemIntegration } from "./pages/SystemIntegration";
import { CloudComputing } from "./pages/CloudComputing";
import { BusinessAutomation } from "./pages/BusinessAutomation";
import { ManagedIT } from "./pages/ManagedIT";
import { Cybersecurity } from "./pages/Cybersecurity";
import LevelUp from "./pages/LevelUP";
import { ContactProvider } from "./components/context/ContactContext";
import TskAutomationsLayout from "./layout/TskAutomationsLayout";
import LevelUpLayout from "./layout/LevelUpLayout";

export default function App() {
  return (
    <ContactProvider>
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/" element={<TskAutomationsLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/cyber-security" element={<Cybersecurity />} />
            <Route path="/system-integration" element={<SystemIntegration />} />
            <Route path="/managed-it" element={<ManagedIT />} />
            <Route path="/cloud-computing" element={<CloudComputing />} />
            <Route
              path="/business-automation"
              element={<BusinessAutomation />}
            />
          </Route>
          <Route path="/level-up" element={<LevelUpLayout />}>
            <Route path="/level-up/" element={<LevelUp />} />
          </Route>
        </Routes>

        <FloatingButtons />
        <Footer />
      </div>
    </ContactProvider>
  );
}
