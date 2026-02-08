import React from 'react';
import { ReportData } from '../types';
import { Card, SectionHeader, Badge } from './ui/Cards';
import { Search, TrendingUp, Lightbulb } from 'lucide-react';

interface Props {
  data: ReportData;
}

const SeoSearch: React.FC<Props> = ({ data }) => {
  const { ai_analysis, raw_data } = data;

  return (
    <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Score Card */}
            <Card className="col-span-1 bg-gradient-to-br from-emerald-900/20 to-slate-900 border-emerald-500/20">
                <SectionHeader title="SEO Score" />
                <div className="flex items-center justify-center py-8">
                    <div className="relative">
                        <span className="text-8xl font-black text-emerald-500 drop-shadow-lg">{ai_analysis.search_seo_analysis.seo_score}</span>
                    </div>
                </div>
                <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-500 uppercase">Recommendations</p>
                    <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                        {ai_analysis.search_seo_analysis.recommendations.map((rec, i) => (
                            <li key={i}>{rec}</li>
                        ))}
                    </ul>
                </div>
            </Card>

            {/* Keyword Rankings */}
            <Card className="col-span-1 lg:col-span-2">
                 <SectionHeader title="Top Search Terms" subtitle="What people type to find you" />
                 <div className="overflow-x-auto">
                     <table className="w-full text-left text-sm">
                         <thead className="text-slate-500 border-b border-slate-800">
                             <tr>
                                 <th className="py-2">Term</th>
                                 <th className="py-2 text-right">Views</th>
                                 <th className="py-2 text-right">Watch Time (m)</th>
                             </tr>
                         </thead>
                         <tbody className="divide-y divide-slate-800">
                             {raw_data.search_terms.map((term, i) => (
                                 <tr key={i} className="hover:bg-slate-800/50">
                                     <td className="py-3 font-medium text-slate-200">{term.term}</td>
                                     <td className="py-3 text-right text-slate-400">{term.views}</td>
                                     <td className="py-3 text-right text-slate-400">{term.watchTimeMinutes}</td>
                                 </tr>
                             ))}
                         </tbody>
                     </table>
                 </div>
            </Card>
        </div>

        {/* Opportunities */}
        <Card>
            <div className="flex items-center space-x-2 mb-6">
                <Lightbulb className="text-amber-400" />
                <h2 className="text-2xl font-bold text-slate-100">Content Gaps & Opportunities</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {ai_analysis.search_seo_analysis.keyword_opportunities.map((opp, i) => (
                    <div key={i} className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col justify-between hover:border-indigo-500 transition-colors cursor-pointer group">
                        <div>
                            <p className="text-xs text-indigo-400 font-bold uppercase tracking-wider mb-2">High Potential</p>
                            <h3 className="text-xl font-bold text-slate-100 mb-2">"{opp}"</h3>
                            <p className="text-slate-400 text-sm">High search volume, low competition in your niche.</p>
                        </div>
                        <button className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded font-medium text-sm transition-colors opacity-0 group-hover:opacity-100">
                            Create Draft
                        </button>
                    </div>
                ))}
            </div>
        </Card>
    </div>
  );
};

export default SeoSearch;
