import React, { useEffect } from "react";
import { motion } from "framer-motion";

// Components
import ServicesHero from "../../components/ServicesHero";
import ServiceCard from "../../components/ServiceCard";
import ProcessTimeline from "../../components/ProcessTimeline";
import WhyChooseMe from "../../components/WhyChooseMe";
import ServicesPricing from "../../components/ServicesPricing";
import OrbitAnimation from "../../components/OrbitAnimation";

// Data
import { sampleData } from "../../data/sampleData";

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { hero, services, features, process, pricing } = sampleData.servicesPage;

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-200 overflow-x-hidden relative">
      {/* Background Animation Reuse */}
      <OrbitAnimation />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Hero Section */}
      <ServicesHero data={hero} />

      <div className="container mx-auto px-4 pb-20 relative z-10">
        {/* Services Grid */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What I Do
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Design, development, and automation services to scale your business.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </section>

        {/* Why Choose Me */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Work With Me
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              I deliver more than just code. I provide value, reliability, and innovation.
            </p>
          </div>
          <WhyChooseMe features={features} />
        </section>

        {/* Process Timeline */}
        <section className="mb-32">
           <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              My Process
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              A streamlined workflow ensuring transparency and quality results.
            </p>
          </div>
          <ProcessTimeline steps={process} />
        </section>

        {/* Pricing Section */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Investment Plans
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Clear, transparent pricing for every stage of your business.
            </p>
          </div>
          <ServicesPricing plans={pricing} />
        </section>

        {/* CTA Section */}
        <section className="text-center py-20 relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Elevate Your Digital Presence
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
              Let's create something extraordinary together.
            </p>
            <a 
              href="/contact"
              className="inline-flex px-10 py-5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xl rounded-full shadow-[0_0_30px_rgba(56,189,248,0.4)] hover:shadow-[0_0_50px_rgba(56,189,248,0.6)] transition-all transform hover:scale-105"
            >
              Start Your Project
            </a>
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default Services;
