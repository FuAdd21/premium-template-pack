import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, BarChart2, Users, Settings, Bell, Search, Menu, X, ChevronRight, LogOut 
} from "lucide-react";
import { NavLink, Outlet, Link } from "react-router-dom";

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Auto-collapse sidebar on mobile logic could be added here if we had a useWindowSize hook, 
  // but CSS media queries execute the hiding/showing for now.
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { icon: Home, label: "Overview", path: "/dashboard", end: true },
    { icon: BarChart2, label: "Analytics", path: "/dashboard/analytics" },
    { icon: Users, label: "Team", path: "/dashboard/team" },
    { icon: Settings, label: "Settings", path: "/dashboard/settings" },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans flex overflow-hidden">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/80 z-40 md:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
            width: isSidebarOpen ? 260 : 80,
            x: mobileMenuOpen ? 0 : 0 // On mobile this will be handled by fixed positioning class
        }}
        className={`fixed md:relative z-50 h-screen border-r border-white/10 bg-[#0B0E14] flex flex-col transition-all duration-300 transform 
          ${mobileMenuOpen ? "translate-x-0 w-[260px]" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="h-16 flex items-center px-6 border-b border-white/10 justify-between">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
               <span className="font-bold text-white text-lg">D</span>
            </div>
            {(isSidebarOpen || mobileMenuOpen) && (
                <span className="font-bold text-lg tracking-wide whitespace-nowrap">Dashboard</span>
            )}
          </div>
          {mobileMenuOpen && (
              <button onClick={() => setMobileMenuOpen(false)} className="md:hidden text-slate-400">
                  <X size={20} />
              </button>
          )}
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map((item) => (
               <NavLink 
                 key={item.label} 
                 to={item.path}
                 end={item.end}
                 onClick={() => setMobileMenuOpen(false)}
                 className={({ isActive }) => `flex items-center px-3 py-3 rounded-lg transition-all group relative overflow-hidden ${
                   isActive 
                   ? "bg-cyan-500/10 text-cyan-400" 
                   : "text-slate-400 hover:bg-white/5 hover:text-white"
                 }`}
               >
                 {({ isActive }) => (
                     <>
                        <div className="relative z-10 flex items-center">
                            <item.icon size={20} className={`shrink-0 ${isActive ? "text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" : "text-slate-400"}`} />
                            <AnimatePresence mode="wait">
                                {(isSidebarOpen || mobileMenuOpen) && (
                                <motion.span 
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="ml-3 font-medium whitespace-nowrap"
                                >
                                    {item.label}
                                </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                        {isActive && (
                            <motion.div 
                                layoutId="activeTab"
                                className="absolute left-0 top-0 bottom-0 w-[2px] bg-cyan-500" 
                            />
                        )}
                         {/* Hover Glow */}
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                     </>
                 )}
               </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 hidden md:block">
           <button 
             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             className="flex items-center justify-center w-full p-2 rounded-lg hover:bg-white/5 transition-colors text-slate-400"
           >
             <ChevronRight className={`transition-transform duration-300 ${isSidebarOpen ? "rotate-180" : ""}`} />
           </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Top Navbar */}
        <header className="h-16 border-b border-white/10 bg-[#0B0E14]/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-10">
           <div className="flex items-center flex-1 gap-4">
              <button onClick={() => setMobileMenuOpen(true)} className="md:hidden text-slate-400 hover:text-white transition-colors">
                 <Menu />
              </button>
              <div className="relative w-full max-w-md hidden md:block group">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-500 transition-colors" size={18} />
                 <input 
                   type="text" 
                   placeholder="Search anything..." 
                   className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:bg-cyan-500/5 transition-all shadow-inner"
                 />
              </div>
           </div>

           <div className="flex items-center gap-4">
              <button className="relative p-2 text-slate-400 hover:text-white transition-colors hover:bg-white/5 rounded-full">
                 <Bell size={20} />
                 <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              </button>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 ring-2 ring-white/10 cursor-pointer hover:ring-cyan-500 transition-all" />
           </div>
        </header>

        {/* Page Content Outlet */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-black scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
           <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
