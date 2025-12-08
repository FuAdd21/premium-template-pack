import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Zap, Bot, Cloud, ArrowRight, Play } from "lucide-react";

const iconMap = {
  Zap,
  Bot,
  Cloud
};

const SaaSHero = ({ data }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <div className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-[#000000]">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-600/20 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
        {/* Neon Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8"
          >
            {data.badges.map((badge, index) => {
              const Icon = iconMap[badge.icon] || Zap;
              return (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-cyan-400 backdrop-blur-sm"
                >
                  <Icon size={14} />
                  {badge.text}
                </div>
              );
            })}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
          >
            {data.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0"
          >
            {data.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button className="px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-lg shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all hover:scale-105 flex items-center gap-2">
              Get Started <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 rounded-full border border-white/20 hover:border-cyan-500/50 hover:bg-white/5 text-white font-medium text-lg transition-all flex items-center gap-2 group">
              <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-cyan-500/20 group-hover:text-cyan-400 transition-colors">
                 <Play size={14} fill="currentColor" />
              </span>
              Live Demo
            </button>
          </motion.div>
        </div>

        {/* Hero Image / Dashboard */}
        <motion.div
          style={{ y: y1 }}
          className="relative hidden lg:block"
        >
           {/* Decorative Floating Elements */}
           <motion.div 
             animate={{ y: [0, -20, 0] }} 
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="absolute -top-10 -right-10 z-20 px-6 py-4 bg-gray-900/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                      <Zap size={20} />
                  </div>
                  <div>
                      <div className="text-xs text-slate-400">Efficiency</div>
                      <div className="text-lg font-bold text-white">+145%</div>
                  </div>
              </div>
           </motion.div>

           <motion.div 
             animate={{ y: [0, 30, 0] }} 
             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
             className="absolute -bottom-5 -left-10 z-20 px-6 py-4 bg-gray-900/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl"
            >
              <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                      <Bot size={20} />
                  </div>
                  <div>
                      <div className="text-xs text-slate-400">AI Agents</div>
                      <div className="text-lg font-bold text-white">Active</div>
                  </div>
              </div>
           </motion.div>

          <div className="relative z-10 rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#0B0E14]">
             <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 pointer-events-none" />
             {/* Mock Dashboard UI */}
             <div className="p-1 border-b border-white/10 bg-white/5 flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500/50 ml-2" />
                 <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                 <div className="w-3 h-3 rounded-full bg-green-500/50" />
             </div>
             <div className="p-8 aspect-[4/3] flex items-center justify-center bg-grid-white/[0.02]">
                 <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 mx-auto mb-6 blur-3xl opacity-50 animate-pulse" />
                    <h3 className="text-2xl font-bold text-white mb-2">Dashboard Preview</h3>
                    <p className="text-slate-500">Analytics visualization placeholder</p>
                 </div>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SaaSHero;
