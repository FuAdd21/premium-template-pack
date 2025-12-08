import React from "react";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0B0E14] border border-white/10 p-3 rounded-lg shadow-xl">
        <p className="text-slate-400 text-xs mb-1">{label}</p>
        <p className="text-cyan-400 font-bold text-lg">${payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const DashboardCharts = ({ analytics }) => {
  return (
    <div className="grid lg:grid-cols-3 gap-6 mb-8">
      {/* Main Area Chart */}
      <motion.div 
         initial={{ opacity: 0, scale: 0.95 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ delay: 0.2 }}
         className="lg:col-span-2 p-6 rounded-2xl bg-white/5 border border-white/10"
      >
        <div className="flex justify-between items-center mb-6">
           <h3 className="text-lg font-bold text-white">Revenue Overview</h3>
           <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-sm text-slate-400 focus:outline-none">
              <option>This Year</option>
              <option>Last Year</option>
           </select>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analytics.chartData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#475569" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
              <Area type="monotone" dataKey="value" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Sales Breakdown */}
      <motion.div 
         initial={{ opacity: 0, scale: 0.95 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ delay: 0.3 }}
         className="p-6 rounded-2xl bg-white/5 border border-white/10"
      >
        <h3 className="text-lg font-bold text-white mb-6">Traffic Sources</h3>
        <div className="h-[250px] w-full relative">
           {/* Center Text */}
           <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
              <span className="text-3xl font-bold text-white">12k</span>
              <span className="text-xs text-slate-500 uppercase tracking-widest">Visitors</span>
           </div>
           
           <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.sales} layout="vertical" barSize={20}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} width={60} />
                  <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#0B0E14', borderColor: '#333' }} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {analytics.sales.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={["#06b6d4", "#8b5cf6", "#ec4899", "#10b981"][index % 4]} />
                    ))}
                  </Bar>
              </BarChart>
           </ResponsiveContainer>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {analytics.sales.map((entry, index) => (
                <div key={index} className="flex items-center gap-2 text-xs text-slate-400">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ["#06b6d4", "#8b5cf6", "#ec4899", "#10b981"][index % 4] }} />
                    {entry.name}
                </div>
            ))}
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardCharts;
