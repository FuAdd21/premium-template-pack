import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const SaaSCTA = () => {
  return (
    <div className="py-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/10 to-transparent pointer-events-none" />
        
      <div className="container mx-auto px-4 relative z-10 text-center">
         <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto p-12 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden"
         >
             {/* Background Glows */}
             <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-full h-full bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none" />

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-display">
                Ready to Accelerate?
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                Join thousands of teams who have transformed their workflow with AntiGravity.
            </p>
            <button className="px-10 py-5 bg-cyan-500 text-black font-bold text-xl rounded-full shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:shadow-[0_0_50px_rgba(34,211,238,0.6)] hover:scale-105 transition-all flex items-center justify-center gap-2 mx-auto">
                Start Free Trial <ArrowRight size={20} />
            </button>
         </motion.div>
      </div>
    </div>
  );
};

export default SaaSCTA;
