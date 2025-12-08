import React, { useEffect } from "react";
import { motion } from "framer-motion";

// Components
import ContactHero from "../../components/ContactHero";
import ContactCards from "../../components/ContactCards";
import ContactForm from "../../components/ContactForm";
import OrbitAnimation from "../../components/OrbitAnimation";
import ContactMap from "../../components/ContactMap";

// Data
import { sampleData } from "../../data/sampleData";

const Contact = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-200 overflow-x-hidden relative">
      {/* Background Animation */}
      <OrbitAnimation />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
        {/* Hero Section */}
        <ContactHero />

        {/* Contact Info Cards */}
        <ContactCards contactInfo={sampleData.contactInfo} />

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">
                Send a Message
              </h2>
              <p className="text-slate-400">
                Tell me about your project, your timeline, and your budget.
              </p>
            </div>
            <ContactForm />
          </motion.div>

          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">
                Global Presence
              </h2>
              <p className="text-slate-400">
                Based in the digital realm, working with clients worldwide.
              </p>
            </div>
            <ContactMap />
            
             {/* Additional Info Box */}
             <div className="mt-8 p-6 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-lg font-bold text-white mb-2">Current Status</h4>
                <div className="flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    <span className="text-green-400 font-medium">Available for new projects</span>
                </div>
                <p className="text-slate-500 text-sm mt-2">
                    Typical response time: &lt; 24 hours
                </p>
             </div>
          </motion.div>
        </div>

        {/* CTA Footer */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center mt-32"
        >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                Ready to Launch Your Idea?
            </h2>
            <button className="px-10 py-5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xl rounded-full shadow-[0_0_30px_rgba(56,189,248,0.4)] hover:shadow-[0_0_50px_rgba(56,189,248,0.6)] transition-all transform hover:scale-105">
                Let's Collaborate
            </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
