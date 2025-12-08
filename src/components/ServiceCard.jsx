import React from "react";
import { motion } from "framer-motion";
import { Code, Palette, Bot, Network, Layout, Zap, Layers, Cpu, Eye, Heart } from "lucide-react";

// Map string icon names to Lucide components
const iconMap = {
  Code,
  Palette,
  Bot,
  Network,
  Layout,
  Zap,
  Layers,
  Cpu,
  Eye,
  Heart
};

const ServiceCard = ({ service, index }) => {
  const Icon = iconMap[service.icon] || Code;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
      className="group relative p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden hover:border-cyan-500/50 transition-colors duration-500 flex flex-col items-start h-full"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Floating Icon */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: Math.random() * 2 }}
        className="p-4 rounded-2xl bg-white/5 mb-6 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-300"
      >
        <Icon size={32} />
      </motion.div>

      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-200 transition-colors">
        {service.title}
      </h3>
      
      <p className="text-slate-400 mb-8 flex-grow leading-relaxed group-hover:text-slate-300 transition-colors">
        {service.description}
      </p>

      <button className="px-6 py-2 rounded-full border border-white/20 text-white text-sm font-medium group-hover:bg-cyan-500 group-hover:border-cyan-500 group-hover:text-black transition-all duration-300">
        Learn More
      </button>
    </motion.div>
  );
};

export default ServiceCard;
