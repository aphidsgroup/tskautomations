// import React from "react";

import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import StoriesSection from "../components/StoriesSection";
import SolutionsSection from "../components/SolutionsSection";
import { AboutUs } from "../components/AboutUS";

const Home = () => {
  return (
    <>
      <main>
        <HeroSection />
        <AboutSection />
        <StoriesSection />
        <SolutionsSection />
        <div id="about-us">
          <AboutUs />
        </div>
      </main>
    </>
  );
};

export default Home;
