import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  BarChart3, 
  PieChart, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  Rocket
} from 'lucide-react';
import { classNames } from '../utils/helpers';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Analytics', icon: BarChart3, path: '/dashboard/analytics' },
    { name: 'Customers', icon: Users, path: '/dashboard/customers' },
    { name: 'Reports', icon: PieChart, path: '/dashboard/reports' },
    { name: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  return (
    <aside 
      className={classNames(
        "h-screen bg-white border-r border-slate-200 dark:bg-slate-900 dark:border-slate-800 transition-all duration-300 flex flex-col sticky top-0",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-100 dark:border-slate-800">
        <div className={classNames("flex items-center gap-3 overflow-hidden", collapsed ? "justify-center w-full" : "")}>
          <div className="p-1.5 bg-gradient-to-br from-primary to-secondary rounded-lg flex-shrink-0">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <span className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 whitespace-nowrap">
              Admin
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 py-6 overflow-y-auto">
        <nav className="px-3 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={classNames(
                  "flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                )}
              >
                <item.icon className={classNames("w-5 h-5 flex-shrink-0", isActive ? "text-primary" : "text-slate-500 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-white")} />
                {!collapsed && (
                  <span className="ml-3 font-medium whitespace-nowrap">{item.name}</span>
                )}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                    {item.name}
                  </div>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-full p-2 text-slate-500 hover:bg-slate-100 rounded-lg dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
        >
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
        
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button className={classNames(
            "flex items-center w-full text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors dark:hover:bg-red-900/20",
            collapsed ? "justify-center" : ""
          )}>
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {!collapsed && <span className="ml-3 font-medium">Logout</span>}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
