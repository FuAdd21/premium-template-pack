import React from "react";
import { motion } from "framer-motion";
import { Rocket, MessageSquare, Plus, AlertTriangle, Clock } from "lucide-react";

const iconMap = {
  Rocket: Rocket,
  MessageSquare: MessageSquare,
  Plus: Plus,
  AlertTriangle: AlertTriangle
};

const ActivityFeed = ({ activity }) => {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 h-full">
      <h3 className="text-lg font-bold text-white mb-6">Recent Activity</h3>
      <div className="space-y-6">
        {activity.map((item, index) => {
          const Icon = iconMap[item.icon] || Plus;
           return (
             <motion.div
               key={item.id}
               initial={{ opacity: 0, x: -10 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: index * 0.1 }}
               className="flex gap-4 group"
             >
               {/* Timeline Line */}
               <div className="relative">
                 <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:border-cyan-500/50 group-hover:text-cyan-400 transition-colors z-10 relative">
                   <Icon size={16} />
                 </div>
                 {index !== activity.length - 1 && (
                     <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-full bg-white/5 -z-0" />
                 )}
               </div>
               
               <div className="pb-4">
                 <p className="text-sm text-slate-300">
                   <span className="font-bold text-white">{item.user}</span> {item.action} <span className="text-cyan-400">{item.target}</span>
                 </p>
                 <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                    <Clock size={12} />
                    {item.time}
                 </div>
               </div>
             </motion.div>
           );
        })}
      </div>
    </div>
  );
};

export default ActivityFeed;
