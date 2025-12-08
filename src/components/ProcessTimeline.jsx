import React from "react";
import { motion } from "framer-motion";

const ProcessTimeline = ({ steps }) => {
  return (
    <div className="relative py-10">
      {/* Central Line */}
      <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent" />

      <div className="space-y-12">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${
              index % 2 === 0 ? "md:flex-row-reverse" : ""
            } items-start md:items-center`}
          >
            {/* Timeline Node */}
            <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.5)] z-10 border-4 border-[#0B0E14]" />

            {/* Content Side */}
            <div className="w-full md:w-1/2 pl-16 md:pl-0 md:pr-16 md:text-right">
              <div className={index % 2 === 0 ? "md:text-left md:pl-16 md:pr-0" : ""}>
                <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold mb-2 border border-cyan-500/20">
                  Step {step.step}
                </span>
                <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400">{step.description}</p>
              </div>
            </div>

            {/* Empty Side for layout balance */}
            <div className="hidden md:block w-1/2" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProcessTimeline;
