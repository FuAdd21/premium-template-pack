import React from 'react';
import DashboardStats from '../../components/Dashboard/DashboardStats';
import DashboardCharts from '../../components/Dashboard/DashboardCharts';
import ActivityFeed from '../../components/Dashboard/ActivityFeed';
import ProjectsBoard from '../../components/Dashboard/ProjectsBoard';
import { sampleData } from '../../data/sampleData';

const Overview = () => {
  const { stats, analytics, activity, projects } = sampleData.dashboardData;

  return (
    <div className="max-w-7xl mx-auto anime-fade-in">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Admin</h1>
        <p className="text-slate-400">Here's what's happening with your projects today.</p>
      </div>

      {/* Stats Grid */}
      <DashboardStats stats={stats} />

      {/* Charts Section */}
      <DashboardCharts analytics={analytics} />

      {/* Bottom Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
          <ActivityFeed activity={activity} />
          <ProjectsBoard projects={projects} />
      </div>
    </div>
  );
};

export default Overview;
