import React from 'react';
import { ReportData } from '../types';
import { Card, SectionHeader, Badge } from './ui/Cards';
import { AlertTriangle, CheckCircle, TrendingUp, Anchor, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface Props {
  data: ReportData;
}

const GrowthReport: React.FC<Props> = ({ data }) => {
  const { ai_analysis } = data;

  const severityColor = (sev: string) => {
    switch (sev) {
        case 'High': return 'bg-rose-500/10 border-rose-500/20 text-rose-500';
        case 'Medium': return 'bg-amber-500/10 border-amber-500/20 text-amber-500';
        default: return 'bg-blue-500/10 border-blue-500/20 text-blue-500';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
        {/* Bottlenecks */}
        <div>
            <SectionHeader title="Growth Bottlenecks" subtitle="Issues limiting your reach right now" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ai_analysis.growth_bottlenecks.map((b, i) => (
                    <div key={i} className={`p-6 rounded-xl border ${severityColor(b.severity)}`}>
                        <div className="flex justify-between items-start mb-4">
                            <AlertTriangle className={b.severity === 'High' ? 'text-rose-500' : b.severity === 'Medium' ? 'text-amber-500' : 'text-blue-500'} />
                            <span className="text-xs font-bold uppercase tracking-wider opacity-75">{b.severity} Priority</span>
                        </div>
                        <h4 className="font-bold text-slate-200 mb-2 text-lg">{b.description}</h4>
                        <div className="mt-4 pt-4 border-t border-white/5">
                            <p className="text-xs text-slate-400 uppercase mb-1 font-semibold">Suggested Fix</p>
                            <p className="text-sm text-slate-300">{b.fix}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Optimization Matrix */}
            <Card>
                <SectionHeader title="Optimization Matrix" />
                <div className="space-y-4">
                    {ai_analysis.channel_optimization_suggestions.map((s, i) => (
                        <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-slate-800 rounded-lg border border-slate-700">
                            <div className="mb-2 md:mb-0">
                                <span className="text-xs font-bold text-slate-500 uppercase">{s.area}</span>
                                <p className="font-semibold text-slate-200">{s.recommendation}</p>
                                <p className="text-xs text-slate-400 mt-1">Current: {s.currentState}</p>
                            </div>
                            <Badge color="green">{s.expectedImpact}</Badge>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Engagement Scorecard */}
            <Card>
                <SectionHeader title="Engagement Scorecard" />
                <div className="flex items-center justify-between mb-8">
                     <div className="text-center">
                         <p className="text-2xl font-bold text-slate-100">{ai_analysis.engagement_analysis.like_to_view_ratio}</p>
                         <p className="text-xs text-slate-500 uppercase">Likes/View</p>
                     </div>
                     <div className="text-center">
                         <p className="text-2xl font-bold text-slate-100">{ai_analysis.engagement_analysis.comment_to_view_ratio}</p>
                         <p className="text-xs text-slate-500 uppercase">Comments/View</p>
                     </div>
                     <div className="text-center">
                         <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center text-xl font-bold text-white shadow-lg shadow-indigo-500/50">
                             {ai_analysis.engagement_analysis.engagement_grade}
                         </div>
                         <p className="text-xs text-slate-500 mt-2 uppercase">Grade</p>
                     </div>
                </div>
                <div>
                    <p className="text-sm font-semibold text-slate-400 mb-3">Improvement Tips:</p>
                    <ul className="space-y-2">
                        {ai_analysis.engagement_analysis.improvement_suggestions.map((tip, i) => (
                            <li key={i} className="flex items-center text-sm text-slate-300">
                                <CheckCircle size={14} className="text-indigo-400 mr-2" />
                                {tip}
                            </li>
                        ))}
                    </ul>
                </div>
            </Card>
        </div>
    </div>
  );
};

export default GrowthReport;
