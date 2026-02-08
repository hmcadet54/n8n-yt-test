import React from 'react';
import { ResponsiveContainer, ComposedChart, Line, Area, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { TrendingUp, Users, Clock, Eye, AlertCircle, Trophy, Zap } from 'lucide-react';
import { ReportData } from '../types';
import { Card, StatCard, SectionHeader, Badge } from './ui/Cards';

interface Props {
  data: ReportData;
}

const Dashboard: React.FC<Props> = ({ data }) => {
  const { ai_analysis, raw_data } = data;
  const summary = ai_analysis.weekly_summary;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="col-span-1 lg:col-span-1 bg-gradient-to-br from-indigo-900/40 to-slate-900 border-indigo-500/20">
          <div className="flex flex-col h-full justify-between">
            <div>
              <p className="text-indigo-300 text-sm font-semibold uppercase tracking-wider">Weekly Performance</p>
              <div className="flex items-baseline mt-2">
                <span className="text-6xl font-black text-white">{summary.performance_grade}</span>
                <span className="ml-2 text-indigo-200">Grade</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-slate-300 text-sm italic">"{summary.one_line_verdict}"</p>
            </div>
          </div>
        </Card>

        <div className="col-span-1 lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
           <StatCard 
             label="Total Views" 
             value={summary.total_views.toLocaleString()} 
             trend="up" 
             trendValue="+12.5%" 
           />
           <StatCard 
             label="Watch Time (Hrs)" 
             value={summary.total_watch_time_hours.toLocaleString()} 
             trend="up" 
             trendValue="+8.2%" 
           />
           <StatCard 
             label="Net Subscribers" 
             value={`+${summary.net_subscribers}`} 
             trend="up" 
             trendValue="+5.1%" 
           />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <StatCard label="Avg Retention" value={`${summary.avg_retention_percentage}%`} />
         <StatCard label="Engagement Rate" value={`${summary.engagement_rate}%`} />
         <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-center items-center text-center">
            <h4 className="text-slate-400 uppercase text-xs font-bold tracking-widest mb-2">Analysis Status</h4>
            <Badge color="green">Complete</Badge>
            <p className="text-xs text-slate-500 mt-2">Updated just now</p>
         </div>
      </div>

      {/* Daily Trends Chart */}
      <Card>
        <SectionHeader title="Daily Traffic Trends" subtitle="Views, Watch Time, and Likes over the last 7 days" />
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={raw_data.daily_breakdown}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis yAxisId="left" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
              <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                itemStyle={{ color: '#cbd5e1' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Area yAxisId="left" type="monotone" dataKey="views" fill="url(#colorViews)" stroke="#6366f1" strokeWidth={3} name="Views" />
              <Bar yAxisId="right" dataKey="likes" barSize={20} fill="#34d399" radius={[4, 4, 0, 0]} name="Likes" />
              <Line yAxisId="right" type="monotone" dataKey="estimatedMinutesWatched" stroke="#fbbf24" strokeWidth={2} dot={false} name="Watch Time (min)" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Quick Wins Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Best Video */}
        <Card className="relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Trophy size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-4">
              <Trophy className="text-amber-400" size={20} />
              <h3 className="font-bold text-slate-100">Weekly Winner</h3>
            </div>
            <p className="font-medium text-lg text-white mb-2 line-clamp-1">{ai_analysis.best_video.title}</p>
            <p className="text-slate-400 text-sm mb-4">{ai_analysis.best_video.reason}</p>
            <div className="w-full aspect-video rounded-lg bg-slate-800 overflow-hidden mb-2">
                <img src={`https://picsum.photos/seed/${ai_analysis.best_video.videoId}/320/180`} alt="Thumbnail" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </Card>

        {/* Worst Video */}
        <Card className="relative overflow-hidden group border-rose-500/20">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <AlertCircle className="text-rose-500" size={120} />
          </div>
          <div className="relative z-10">
             <div className="flex items-center space-x-2 mb-4">
              <AlertCircle className="text-rose-500" size={20} />
              <h3 className="font-bold text-slate-100">Needs Attention</h3>
            </div>
            <p className="font-medium text-lg text-white mb-2 line-clamp-1">{ai_analysis.worst_video.title}</p>
            <ul className="space-y-2 mt-4">
              {ai_analysis.worst_video.fixes.map((fix, i) => (
                <li key={i} className="flex items-start text-sm text-slate-300">
                  <span className="mr-2 text-rose-400">•</span>
                  {fix}
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* Viral Potential */}
        <Card className="relative overflow-hidden group bg-gradient-to-br from-purple-900/20 to-slate-900 border-purple-500/20">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Zap className="text-purple-400" size={120} />
          </div>
          <div className="relative z-10">
             <div className="flex items-center space-x-2 mb-4">
              <Zap className="text-purple-400" size={20} />
              <h3 className="font-bold text-slate-100">Viral Potential</h3>
            </div>
            <p className="font-medium text-lg text-white mb-2 line-clamp-1">{ai_analysis.viral_potential_analysis.closest_to_viral}</p>
            <div className="mt-4">
                <p className="text-xs font-semibold text-purple-300 uppercase mb-2">Amplification Plan</p>
                <div className="space-y-2">
                    {ai_analysis.viral_potential_analysis.how_to_amplify.slice(0, 2).map((tip, i) => (
                        <div key={i} className="bg-purple-500/10 border border-purple-500/20 rounded-md p-2 text-xs text-purple-200">
                            {tip}
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
