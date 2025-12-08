import React from "react";
import { motion } from "framer-motion";

const SaaSMetrics = ({ metrics }) => {
  return (
    <div className="py-20 border-y border-white/5 bg-black/50 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                className="text-4xl md:text-6xl font-bold text-white mb-2 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500"
              >
                {metric.value}
              </motion.div>
              <div className="text-slate-400 font-medium tracking-wide uppercase text-sm">
                {metric.label}
              </div>
              
              {/* Decorative Dot */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SaaSMetrics;
