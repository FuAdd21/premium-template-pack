import React from "react";
import { motion } from "framer-motion";

const SaaSHowItWorks = ({ steps }) => {
  return (
    <div className="py-24 bg-black relative">
       <div className="container mx-auto px-4">
          <div className="text-center mb-20">
             <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Simple Integration</h2>
             <p className="text-slate-400 max-w-xl mx-auto">Get up and running in minutes, not months.</p>
          </div>

          <div className="relative grid md:grid-cols-3 gap-12">
             {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[24px] left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-900 via-cyan-500 to-cyan-900 opacity-30" />
            
             {steps.map((step, index) => (
                <motion.div 
                   key={index}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: index * 0.2 }}
                   className="relative text-center"
                >
                   <div className="w-12 h-12 rounded-full bg-[#0B0E14] border-2 border-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.4)] flex items-center justify-center text-white font-bold text-xl mx-auto mb-8 relative z-10 hover:scale-110 transition-transform duration-300">
                      {step.step}
                   </div>
                   <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                   <p className="text-slate-400 leading-relaxed px-4">{step.description}</p>
                </motion.div>
             ))}
          </div>
       </div>
    </div>
  );
};

export default SaaSHowItWorks;
