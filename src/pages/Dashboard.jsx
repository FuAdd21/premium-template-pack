import React from 'react';
import { Users, DollarSign, ShoppingCart, TrendingUp, MoreVertical } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import Button from '../components/Button';

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Dashboard Overview</h2>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { title: 'Total Revenue', value: '$45,231.89', change: '+20.1%', icon: DollarSign, color: 'text-green-500' },
              { title: 'Subscriptions', value: '+2350', change: '+180.1%', icon: Users, color: 'text-blue-500' },
              { title: 'Sales', value: '+12,234', change: '+19%', icon: ShoppingCart, color: 'text-orange-500' },
              { title: 'Active Now', value: '+573', change: '+201', icon: TrendingUp, color: 'text-purple-500' },
            ].map((stat, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.title}</h3>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="text-green-500 font-medium">{stat.change}</span> from last month
                </p>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Chart Placeholder */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue Overview</h3>
                <Button variant="ghost" size="sm">Download</Button>
              </div>
              <div className="h-64 flex items-end justify-between gap-2 px-2">
                {[40, 70, 45, 90, 65, 85, 55, 75, 60, 95, 50, 80].map((height, i) => (
                  <div key={i} className="w-full bg-primary/10 rounded-t-sm relative group">
                    <div 
                      className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-sm transition-all duration-500 group-hover:bg-secondary"
                      style={{ height: `${height}%` }}
                    ></div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 text-xs text-slate-500">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
              </div>
            </Card>

            {/* Recent Sales */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Sales</h3>
                <Button variant="ghost" size="sm">View All</Button>
              </div>
              <div className="space-y-6">
                {[
                  { name: 'Olivia Martin', email: 'olivia.martin@email.com', amount: '+$1,999.00' },
                  { name: 'Jackson Lee', email: 'jackson.lee@email.com', amount: '+$39.00' },
                  { name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', amount: '+$299.00' },
                  { name: 'William Kim', email: 'will@email.com', amount: '+$99.00' },
                  { name: 'Sofia Davis', email: 'sofia.davis@email.com', amount: '+$39.00' },
                ].map((sale, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-500">
                        {sale.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{sale.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{sale.email}</p>
                      </div>
                    </div>
                    <div className="font-medium text-slate-900 dark:text-white">{sale.amount}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Activity Table */}
          <Card className="overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Activity</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-xs uppercase font-medium">
                  <tr>
                    <th className="px-6 py-3">Project</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {[
                    { project: 'Website Redesign', status: 'Completed', date: 'Mar 1, 2025' },
                    { project: 'Mobile App', status: 'In Progress', date: 'Feb 28, 2025' },
                    { project: 'Dashboard UI', status: 'Pending', date: 'Feb 25, 2025' },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{row.project}</td>
                      <td className="px-6 py-4">
                        <span className={classNames(
                          "px-2.5 py-0.5 rounded-full text-xs font-medium",
                          row.status === 'Completed' ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" :
                          row.status === 'In Progress' ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" :
                          "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                        )}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">{row.date}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
