import React from 'react';
import { ReportData } from '../types';
import { Card, SectionHeader, Badge } from './ui/Cards';
import { Video, Calendar, Clock, BarChart2 } from 'lucide-react';

interface Props {
  data: ReportData;
}

const AiRecommendations: React.FC<Props> = ({ data }) => {
  const { ai_analysis } = data;

  return (
    <div className="space-y-6 animate-fade-in">
      <SectionHeader title="Next Week's Strategy" subtitle="AI-curated plan for growth" />

      {/* Video Ideas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {ai_analysis.next_week_video_ideas.map((idea, i) => (
            <div key={i} className="bg-slate-900 border border-indigo-500/30 rounded-xl p-6 hover:shadow-lg hover:shadow-indigo-500/10 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10">
                    <Video size={100} />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                        <Badge color={idea.format === 'Short' ? 'red' : 'blue'}>{idea.format}</Badge>
                        <span className="text-xs text-slate-500 font-mono flex items-center"><Clock size={12} className="mr-1"/> {idea.length}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                        "{idea.title}"
                    </h3>
                    <div className="mb-4">
                        <span className="text-xs font-semibold text-slate-500 uppercase">Target Keyword:</span>
                        <span className="text-sm text-indigo-400 ml-2 font-mono bg-indigo-500/10 px-2 py-1 rounded">{idea.targetKeyword}</span>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded text-sm text-slate-300 italic border-l-2 border-indigo-500">
                        {idea.rationale}
                    </div>
                </div>
            </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
              <div className="flex items-center space-x-2 mb-4">
                  <BarChart2 className="text-purple-400" />
                  <h3 className="font-bold text-lg text-slate-100">Format Strategy</h3>
              </div>
              <p className="text-slate-300 mb-6">{ai_analysis.format_strategy.shorts_vs_long_performance}</p>
              
              <div className="space-y-4">
                  <div className="flex justify-between items-end">
                      <span className="text-sm text-slate-400">Optimal Length</span>
                      <span className="text-lg font-bold text-white">{ai_analysis.format_strategy.optimal_video_length}</span>
                  </div>
                  <div className="h-4 bg-slate-800 rounded-full overflow-hidden flex">
                      {ai_analysis.format_strategy.recommended_format_mix.map((mix, i) => {
                          const colors = ['bg-indigo-500', 'bg-rose-500', 'bg-amber-500'];
                          return (
                              <div key={i} style={{ width: `${mix.percentage}%` }} className={`${colors[i % 3]} h-full`} title={`${mix.format}: ${mix.percentage}%`}></div>
                          )
                      })}
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                       {ai_analysis.format_strategy.recommended_format_mix.map((mix, i) => (
                           <span key={i} className="flex items-center">
                               <div className={`w-2 h-2 rounded-full mr-1 ${['bg-indigo-500', 'bg-rose-500', 'bg-amber-500'][i % 3]}`}></div>
                               {mix.format} ({mix.percentage}%)
                           </span>
                       ))}
                  </div>
              </div>
          </Card>

          <Card>
              <div className="flex items-center space-x-2 mb-4">
                  <Calendar className="text-emerald-400" />
                  <h3 className="font-bold text-lg text-slate-100">Posting Schedule</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-slate-800 p-3 rounded text-center">
                      <p className="text-xs text-slate-500 uppercase mb-1">Best Days</p>
                      <p className="font-bold text-emerald-400">{ai_analysis.posting_time_optimization.best_days.join(', ')}</p>
                  </div>
                   <div className="bg-slate-800 p-3 rounded text-center">
                      <p className="text-xs text-slate-500 uppercase mb-1">Best Times</p>
                      <p className="font-bold text-emerald-400">{ai_analysis.posting_time_optimization.best_times.join(' & ')}</p>
                  </div>
              </div>
              <p className="text-sm text-slate-400 border-t border-slate-800 pt-4">
                  {ai_analysis.posting_time_optimization.reasoning}
              </p>
          </Card>
      </div>
    </div>
  );
};

export default AiRecommendations;
