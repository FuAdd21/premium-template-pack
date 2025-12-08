import React from "react";
import { motion } from "framer-motion";
import { MoreHorizontal } from "lucide-react";

const ProjectsBoard = ({ projects }) => {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 h-full">
      <div className="flex items-center justify-between mb-6">
         <h3 className="text-lg font-bold text-white">Active Projects</h3>
         <button className="text-slate-400 hover:text-white"><MoreHorizontal size={20} /></button>
      </div>
      
      <div className="space-y-4">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 transition-all cursor-pointer group"
          >
            <div className="flex justify-between items-start mb-2">
               <h4 className="font-medium text-slate-200 group-hover:text-cyan-400 transition-colors">{project.title}</h4>
               <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wide font-bold ${
                 project.status === "Done" ? "bg-green-500/20 text-green-400" : 
                 project.status === "In Progress" ? "bg-blue-500/20 text-blue-400" : 
                 "bg-slate-500/20 text-slate-400"
               }`}>
                 {project.status}
               </span>
            </div>
            {/* Progress Bar */}
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mt-3">
               <div 
                 className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                 style={{ width: `${project.progress}%` }} 
               />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsBoard;
