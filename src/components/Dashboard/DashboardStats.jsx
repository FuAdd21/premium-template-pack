import React from "react";
import { motion } from "framer-motion";
import { DollarSign, Users, Briefcase, CheckSquare, TrendingUp, TrendingDown } from "lucide-react";

const iconMap = {
  DollarSign, Users, Briefcase, CheckSquare
};

const DashboardStats = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = iconMap[stat.icon] || DollarSign;
        return (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden group hover:border-cyan-500/30 transition-colors"
          >
            {/* Background Glow */}
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-colors" />

            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-white/5 text-slate-300 group-hover:text-cyan-400 group-hover:bg-cyan-500/10 transition-colors">
                <Icon size={20} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${stat.trendUp ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}>
                {stat.trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {stat.trend}
              </div>
            </div>

            <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-sm text-slate-500">{stat.label}</p>
          </motion.div>
        );
      })}
    </div>
  );
};

export default DashboardStats;
