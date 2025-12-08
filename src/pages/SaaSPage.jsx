import React, { useEffect } from "react";
import SaaSHero from "../components/SaaS/SaaSHero";
import SaaSFeatures from "../components/SaaS/SaaSFeatures";
import SaaSShowcase from "../components/SaaS/SaaSShowcase";
import SaaSMetrics from "../components/SaaS/SaaSMetrics";
import SaaSHowItWorks from "../components/SaaS/SaaSHowItWorks";
import SaaSPricing from "../components/SaaS/SaaSPricing";
import SaaSFAQ from "../components/SaaS/SaaSFAQ";
import SaaSCTA from "../components/SaaS/SaaSCTA";
import OrbitAnimation from "../components/OrbitAnimation";

import { sampleData } from "../data/sampleData";

const SaaSPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const { hero, features, metrics, howItWorks, pricing, faq } = sampleData.saasPage;

  return (
    <div className="min-h-screen bg-[#000000] text-slate-200 overflow-x-hidden font-sans">
       {/* Global decorative background */}
       <div className="fixed inset-0 z-0 pointer-events-none">
           <OrbitAnimation />
       </div>

      <div className="relative z-10">
        <SaaSHero data={hero} />
        <SaaSMetrics metrics={metrics} />
        <SaaSFeatures data={features} />
        <SaaSShowcase />
        <SaaSHowItWorks steps={howItWorks} />
        <SaaSPricing plans={pricing} />
        <SaaSFAQ items={faq} />
        <SaaSCTA />
      </div>
    </div>
  );
};

export default SaaSPage;
