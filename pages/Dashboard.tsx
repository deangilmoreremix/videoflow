import React, { useEffect, useState } from 'react';
import { Card, Badge, Button } from '../components/ui/Shared';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Play, Clock, Users, ArrowUpRight } from 'lucide-react';
import { api } from '../services/api';
import { BulkJob, Video } from '../types';

const STATS = [
  { label: 'Videos Generated', value: '1,429', change: '+12%', icon: Play },
  { label: 'Credits Left', value: '850', change: '-240 used', icon: Clock },
  { label: 'Active Campaigns', value: '3', change: '2 processing', icon: Users },
];

const CHART_DATA = [
  { name: 'Mon', generated: 40 },
  { name: 'Tue', generated: 30 },
  { name: 'Wed', generated: 200 },
  { name: 'Thu', generated: 278 },
  { name: 'Fri', generated: 189 },
  { name: 'Sat', generated: 239 },
  { name: 'Sun', generated: 349 },
];

export const Dashboard = () => {
  const [recentJobs, setRecentJobs] = useState<BulkJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const jobs = await api.bulk.getJobs();
      setRecentJobs(jobs);
      setLoading(false);
    };
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <Button onClick={() => window.location.hash = '#/create'}>
          <ArrowUpRight className="mr-2 h-4 w-4" />
          New Campaign
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        {STATS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">{stat.label}</p>
                  <h3 className="mt-2 text-3xl font-bold text-white">{stat.value}</h3>
                </div>
                <div className="rounded-full bg-slate-700 p-3">
                  <Icon className="h-6 w-6 text-teal-400" />
                </div>
              </div>
              <div className="mt-4 text-xs text-slate-500">
                <span className="text-emerald-400">{stat.change}</span> from last week
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Chart */}
        <Card className="p-6">
          <h3 className="mb-6 text-lg font-semibold text-white">Generation Activity</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                  itemStyle={{ color: '#2dd4bf' }}
                />
                <Bar dataKey="generated" fill="#2dd4bf" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent Jobs */}
        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Recent Bulk Jobs</h3>
            <a href="#/bulk" className="text-sm text-teal-400 hover:underline">View all</a>
          </div>
          <div className="space-y-4">
            {loading ? (
              <div className="text-center text-slate-500">Loading...</div>
            ) : recentJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-900/50 p-4">
                <div>
                  <h4 className="font-medium text-slate-200">{job.name}</h4>
                  <p className="text-xs text-slate-500">{job.completedLeads} / {job.totalLeads} generated</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={job.status === 'completed' ? 'success' : job.status === 'processing' ? 'warning' : 'error'}>
                    {job.status}
                  </Badge>
                  <div className="w-20 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-teal-500 transition-all" 
                      style={{ width: `${(job.completedLeads / job.totalLeads) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};