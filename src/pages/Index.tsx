import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustStrip from "@/components/TrustStrip";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ProductShowcase from "@/components/ProductShowcase";

import VisionSection from "@/components/VisionSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <TrustStrip />
      <ProblemSection />
      <SolutionSection />
      <ProductShowcase />
      
      <VisionSection />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Index;
