import React from 'react';
import TeamPanel from '../../components/Dashboard/TeamPanel';
import { sampleData } from '../../data/sampleData';
import { UserPlus, Filter } from 'lucide-react';

const Team = () => {
  const { team } = sampleData.dashboardData;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-8">
         <div>
            <h1 className="text-3xl font-bold text-white mb-2">Team Management</h1>
            <p className="text-slate-400">Manage your squad and permissions.</p>
         </div>
         <div className="flex gap-3">
             <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 flex items-center gap-2">
                 <Filter size={18} /> Filter
             </button>
             <button className="px-4 py-2 rounded-lg bg-cyan-500 text-black font-bold hover:bg-cyan-400 flex items-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                 <UserPlus size={18} /> Invite Member
             </button>
         </div>
      </div>

      <TeamPanel team={team} />
      
      {/* Expanded Team List Placeholder */}
       <div className="mt-8 p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-lg font-bold text-white mb-4">All Members (24)</h3>
          <div className="space-y-4">
              {[1,2,3,4].map(i => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-black/40 border border-white/5">
                      <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-slate-800" />
                          <div>
                              <div className="h-4 w-32 bg-slate-800 rounded mb-2" />
                              <div className="h-3 w-24 bg-slate-800/50 rounded" />
                          </div>
                      </div>
                      <div className="h-8 w-20 bg-slate-800 rounded-lg" />
                  </div>
              ))}
          </div>
       </div>
    </div>
  );
};

export default Team;
