import React from "react";
import { motion } from "framer-motion";

const TeamPanel = ({ team }) => {
  return (
    <div className="col-span-full mt-6">
      <h3 className="text-lg font-bold text-white mb-6">Team Members</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group"
          >
            <div className="relative">
               <img src={member.avatar} alt={member.name} className="w-12 h-12 rounded-full ring-2 ring-white/10 group-hover:ring-cyan-500/50 transition-all" />
               <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#0B0E14] ${
                 member.status === "online" ? "bg-green-500" :
                 member.status === "busy" ? "bg-red-500" : "bg-slate-500"
               }`} />
            </div>
            <div>
               <h4 className="font-bold text-white text-sm">{member.name}</h4>
               <p className="text-xs text-slate-400">{member.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TeamPanel;
