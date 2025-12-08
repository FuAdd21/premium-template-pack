import React from "react";
import { motion } from "framer-motion";
import { Bot, RefreshCw, PieChart, Shield, Users, Code, GitBranch, Bell, Globe } from "lucide-react";

const iconMap = {
  Bot, RefreshCw, PieChart, Shield, Users, Code, GitBranch, Bell, Globe
};

const SaaSFeatures = ({ data }) => {
  return (
    <div className="py-24 bg-black relative z-10">
      <div className="container mx-auto px-4">
        
        {/* Top Highlights */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {data.highlights.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Bot;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-cyan-500/50 hover:bg-white/[0.07] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 group-hover:text-slate-300 transition-colors">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Features Grid */}
        <div className="text-center mb-16">
           <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Everything you need to scale</h2>
           <p className="text-slate-400 max-w-2xl mx-auto text-lg">
             Built for speed, security, and scalability from day one.
           </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
           {data.grid.map((feature, index) => {
              const Icon = iconMap[feature.icon] || Shield;
              return (
                 <motion.div 
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 p-6 rounded-2xl hover:bg-white/5 transition-colors"
                 >
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                       <Icon size={20} />
                    </div>
                    <div>
                       <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
                       <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                 </motion.div>
              )
           })}
        </div>

      </div>
    </div>
  );
};

export default SaaSFeatures;
