import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const SaaSShowcase = () => {
    const { scrollYProgress } = useScroll();
    const scale = useTransform(scrollYProgress, [0.2, 0.4], [0.9, 1]);
    const opacity = useTransform(scrollYProgress, [0.2, 0.3], [0.5, 1]);

  return (
    <div className="py-20 bg-black relative overflow-hidden">
        {/* Glow behind */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Designed for Focus</h2>
            <div className="flex flex-wrap justify-center gap-4">
                {["Ultra Fast", "AI Ready", "Secure", "Real-time"].map((tag, i) => (
                    <span key={i} className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-slate-300">
                        {tag}
                    </span>
                ))}
            </div>
        </div>

        <motion.div 
            style={{ scale, opacity }}
            className="rounded-xl border border-white/10 bg-[#0B0E14] shadow-2xl overflow-hidden aspect-video relative group"
        >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10 pointer-events-none" />
            
            {/* Mock Dashboard Content */}
            <div className="w-full h-full flex flex-col">
                <div className="h-12 border-b border-white/10 flex items-center px-4 gap-4 bg-white/5">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                </div>
                <div className="flex-1 flex">
                    <div className="w-64 border-r border-white/10 bg-white/5 p-4 hidden md:block">
                        <div className="space-y-4">
                            {[1,2,3,4,5].map(i => (
                                <div key={i} className="h-2 w-3/4 bg-white/10 rounded-full" />
                            ))}
                        </div>
                    </div>
                    <div className="flex-1 p-8">
                         <div className="flex justify-between mb-8">
                             <div className="w-1/3 h-8 bg-white/10 rounded-lg" />
                             <div className="w-1/4 h-8 bg-cyan-500/20 rounded-lg" />
                         </div>
                         <div className="grid grid-cols-3 gap-6 mb-8">
                             {[1,2,3].map(i => (
                                 <div key={i} className="h-32 rounded-xl bg-white/5 border border-white/5" />
                             ))}
                         </div>
                         <div className="h-64 rounded-xl bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-white/5" />
                    </div>
                </div>
            </div>

            {/* Floating Label */}
            <motion.div 
                whileHover={{ scale: 1.05 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 px-6 py-2 rounded-full bg-cyan-500/90 text-black font-bold backdrop-blur-xl shadow-[0_0_20px_rgba(34,211,238,0.5)] cursor-pointer"
            >
                View Live Interactive Demo
            </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default SaaSShowcase;
