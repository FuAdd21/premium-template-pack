import React from 'react';
import DashboardCharts from '../../components/Dashboard/DashboardCharts';
import { sampleData } from '../../data/sampleData';
import { motion } from 'framer-motion';

const Analytics = () => {
  const { analytics } = sampleData.dashboardData;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Deep Analytics</h1>
        <p className="text-slate-400">Detailed insights into your platform's performance.</p>
      </div>

      <motion.div 
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         className="mb-8 p-6 rounded-2xl bg-white/5 border border-white/10"
      >
          <div className="grid md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
              <div className="p-4">
                  <div className="text-4xl font-bold text-cyan-400 mb-2">1.2M</div>
                  <div className="text-slate-500 uppercase tracking-wider text-xs">Total Views</div>
              </div>
              <div className="p-4">
                  <div className="text-4xl font-bold text-purple-400 mb-2">85%</div>
                  <div className="text-slate-500 uppercase tracking-wider text-xs">Retention Rate</div>
              </div>
              <div className="p-4">
                  <div className="text-4xl font-bold text-green-400 mb-2">$124k</div>
                  <div className="text-slate-500 uppercase tracking-wider text-xs">Avg. CLV</div>
              </div>
          </div>
      </motion.div>

      <DashboardCharts analytics={analytics} />
      
      {/* Additional Placeholder for specific analytics */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
         <div className="h-64 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-6">
             <p className="text-slate-500">User Geography Map (Placeholder)</p>
         </div>
         <div className="h-64 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-6">
             <p className="text-slate-500">Device Breakdown (Placeholder)</p>
         </div>
      </div>
    </div>
  );
};

export default Analytics;
