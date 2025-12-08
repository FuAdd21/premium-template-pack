import React from "react";
import { motion } from "framer-motion";
import { Cpu, Layers, Eye, Heart } from "lucide-react";

const iconMap = {
  Cpu,
  Layers,
  Eye,
  Heart
};

const WhyChooseMe = ({ features }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {features.map((feature, index) => {
        const Icon = iconMap[feature.icon] || Cpu;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-colors text-center group"
          >
            <div className="inline-flex p-3 rounded-full bg-cyan-500/10 text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
              <Icon size={24} />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
            <p className="text-sm text-slate-400">{feature.description}</p>
          </motion.div>
        );
      })}
    </div>
  );
};

export default WhyChooseMe;
