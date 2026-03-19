import DesignOwnCTA from "./components/DesignOwnCTA";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import MissionSection from "./components/MissionSection";
import ShopEssentialsSection from "./components/ShopEssentialsSection";
import TaglineSection from "./components/TagLineSection";

// Scroll Smoth
import { useEffect, useRef } from "react";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrollSmoother from "gsap/ScrollSmoother";

const App = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
    const smoother = ScrollSmoother.create({
      content: "#smooth-content",
      smooth: 1.8, // Adjust here for smoothness preference
      effects: true,
    });

    return () => {
      smoother && smoother.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div
      id="smooth-content"
      ref={contentRef}
      className="min-h-screen bg-white antialiased"
    >
      {/* Header */}
      <Header />
      <HeroSection />
      <TaglineSection />
      <ShopEssentialsSection />
      <MissionSection />

      <DesignOwnCTA />
      <Footer />
    </div>
  );
};

export default App;
