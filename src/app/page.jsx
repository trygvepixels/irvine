import React from "react";
import Hero from "@/components/Hero";
import BrandIntro from "@/components/BrandIntro";
import ExpertiseSection from "@/components/ExpertiseSection";
import ServicesOverlay from "@/components/ServicesOverlay";
import MagnifierTextBlock from "@/components/MagnifierTextBlock";
import FindNearestContact from "@/components/FindNearestContact";
import LayoutProject from "@/components/LayoutProject";
import BusinessCTASection from "@/components/BusinessCTASection";
import ImageMarquee from "@/components/ImageMarquee";
import StatsSection from "@/components/StatsSection";
import AboutUsSection from "@/components/AboutUsSection";
import BestCollection from "@/components/BestCollection";
import ClientMarquee from "@/components/ClientMarquee";
import ProcessTimeline from "@/components/ProcessTimeline";
import LayoutProjectMobile from "@/components/LayoutProjectMobile";
import FaqSection from "@/components/FaqSection";
import Testimonials from "@/components/Testimonials";




const Page = () => {
  return (
    <div className="tracking-tight">
      <Hero />
      <AboutUsSection />

      <ClientMarquee />
      <StatsSection />
      <BrandIntro />

      <ExpertiseSection />
      <ProcessTimeline />
      <BestCollection />
      <ServicesOverlay />
      <MagnifierTextBlock />
      <FindNearestContact />
      <LayoutProjectMobile />
      <LayoutProject className="md:block hidden"/>
      <BusinessCTASection />
      <ImageMarquee />
      <Testimonials />
      <FaqSection />
    </div>
  );
};

export default Page;
