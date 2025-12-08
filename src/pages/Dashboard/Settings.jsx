import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Shield, Cloud, CreditCard, Monitor, User } from 'lucide-react';

const SettingsSection = ({ title, icon: Icon, children }) => (
    <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
    >
        <div className="flex items-center gap-2 mb-4 text-cyan-400">
            <Icon size={20} />
            <h3 className="text-lg font-bold text-white">{title}</h3>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-6">
            {children}
        </div>
    </motion.div>
);

const Toggle = ({ label, description, defaultChecked }) => (
    <div className="flex items-center justify-between">
        <div>
            <div className="text-white font-medium">{label}</div>
            <div className="text-slate-500 text-sm">{description}</div>
        </div>
        <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-white/10">
            <span className={`translate-x-1 inline-block h-4 w-4 transform rounded-full bg-cyan-500 transition shadow`} />
        </div>
    </div>
);

const Settings = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-slate-400">Manage your preferences and system configurations.</p>
      </div>

      <SettingsSection title="Notifications" icon={Bell}>
          <Toggle label="Email Alerts" description="Receive a daily summary of activity." defaultChecked />
          <Toggle label="Push Notifications" description="Real-time alerts for critical events." defaultChecked />
      </SettingsSection>

      <SettingsSection title="Security & Privacy" icon={Shield}>
          <div className="flex items-center justify-between">
              <div>
                  <div className="text-white font-medium">Two-Factor Authentication</div>
                  <div className="text-slate-500 text-sm">Add an extra layer of security to your account.</div>
              </div>
              <button className="px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20">Enable</button>
          </div>
      </SettingsSection>
      
       <div className='grid md:grid-cols-2 gap-8'>
           <SettingsSection title="Integrations" icon={Cloud}>
               <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/5">
                   <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded bg-white flex items-center justify-center text-black font-bold">S</div>
                       <span className="text-white">Slack</span>
                   </div>
                   <span className="text-green-400 text-sm">Connected</span>
               </div>
               <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/5">
                   <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded bg-[#5865F2] flex items-center justify-center text-white font-bold">D</div>
                       <span className="text-white">Discord</span>
                   </div>
                   <button className="text-slate-400 text-sm hover:text-white">Connect</button>
               </div>
           </SettingsSection>

           <SettingsSection title="Billing" icon={CreditCard}>
               <div className="mb-4">
                   <div className="text-slate-400 text-sm mb-1">Current Plan</div>
                   <div className="text-xl font-bold text-white">Pro Plan <span className="text-slate-500 text-base font-normal">($29/mo)</span></div>
               </div>
               <button className="w-full py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors">Manage Subscription</button>
           </SettingsSection>
       </div>

    </div>
  );
};

export default Settings;
