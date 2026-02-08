import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, PieChart, Pie } from 'recharts';
import { ReportData } from '../types';
import { Card, SectionHeader, Badge } from './ui/Cards';
import { Share2, Globe, Search, ArrowRight } from 'lucide-react';

interface Props {
  data: ReportData;
}

const TrafficDiscovery: React.FC<Props> = ({ data }) => {
  const { ai_analysis, raw_data } = data;
  const colors = ['#3b82f6', '#8b5cf6', '#10b981', '#f97316', '#eab308'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Source Breakdown Chart */}
        <Card className="h-[400px]">
          <SectionHeader title="Traffic Sources" subtitle="Where your views are coming from" />
          <ResponsiveContainer width="100%" height="80%">
            <BarChart layout="vertical" data={ai_analysis.traffic_source_ranking} margin={{ left: 20 }}>
              <XAxis type="number" stroke="#94a3b8" fontSize={12} tickFormatter={(val) => `${val/1000}k`} />
              <YAxis dataKey="source" type="category" width={100} stroke="#e2e8f0" fontSize={12} tickLine={false} />
              <Tooltip 
                cursor={{ fill: '#1e293b' }}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9' }}
              />
              <Bar dataKey="views" radius={[0, 4, 4, 0]} barSize={32}>
                {ai_analysis.traffic_source_ranking.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Funnel & Path */}
        <div className="space-y-6">
            <Card>
                <SectionHeader title="Top Acquisition Path" />
                <div className="flex items-center space-x-4 bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                    <div className="flex-1 text-center">
                        <Search className="mx-auto mb-2 text-blue-400" />
                        <span className="text-xs font-semibold uppercase text-slate-400">Search</span>
                    </div>
                    <ArrowRight className="text-slate-600" />
                    <div className="flex-1 text-center">
                        <div className="w-16 h-10 bg-slate-700 rounded mx-auto mb-2"></div>
                        <span className="text-xs font-semibold uppercase text-slate-400">Watch</span>
                    </div>
                    <ArrowRight className="text-slate-600" />
                    <div className="flex-1 text-center">
                        <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-2 font-bold">+</div>
                        <span className="text-xs font-semibold uppercase text-slate-400">Subscribe</span>
                    </div>
                </div>
                <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                    {ai_analysis.viewer_acquisition_paths.discovery_funnel_analysis}
                </p>
            </Card>

            <Card>
                 <SectionHeader title="External Sources" subtitle="Off-platform traffic" />
                 <div className="space-y-3">
                     {raw_data.external_referrers.map((ref, i) => (
                         <div key={i} className="flex items-center justify-between p-2 hover:bg-slate-800 rounded transition-colors">
                             <div className="flex items-center space-x-3">
                                 <Globe size={16} className="text-slate-500" />
                                 <span className="text-sm font-medium text-slate-200 capitalize">{ref.domain}</span>
                             </div>
                             <span className="text-sm font-bold text-slate-400">{ref.views} views</span>
                         </div>
                     ))}
                 </div>
            </Card>
        </div>
      </div>

      {/* Suggested Network */}
      <Card>
        <SectionHeader title="Who is Suggesting You?" subtitle="Channels driving traffic to your content" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ai_analysis.referrer_channels.map((channel, i) => (
                <div key={i} className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 className="font-bold text-slate-100 mb-1">{channel.channel}</h4>
                    <p className="text-xs text-indigo-400 font-medium mb-3">{channel.views} views generated</p>
                    <p className="text-sm text-slate-400 italic">"{channel.insight}"</p>
                </div>
            ))}
        </div>
      </Card>
    </div>
  );
};

export default TrafficDiscovery;
