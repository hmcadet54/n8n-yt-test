import React from 'react';
import { ReportData } from '../types';
import { Card, SectionHeader, Badge } from './ui/Cards';
import { Eye, Clock, ThumbsUp, MessageCircle, Share2, Tag, Captions } from 'lucide-react';

interface Props {
  data: ReportData;
}

const VideoPerformance: React.FC<Props> = ({ data }) => {
  const { raw_data, ai_analysis } = data;
  const videos = raw_data.video_metadata.map(meta => {
    const analytics = raw_data.per_video_analytics.find(a => a.id === meta.id);
    return { ...meta, ...analytics };
  });

  const getRetentionColor = (val: number) => {
    if (val >= 50) return 'text-emerald-400';
    if (val >= 30) return 'text-amber-400';
    return 'text-rose-400';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1">
          <SectionHeader title="Title Intelligence" subtitle="What works best" />
          <div className="space-y-4">
            <div>
               <p className="text-xs text-slate-500 mb-2 uppercase font-semibold">Winning Patterns</p>
               <div className="flex flex-wrap gap-2">
                 {ai_analysis.title_analysis.patterns_that_work.map((p, i) => (
                   <Badge key={i} color="blue">{p}</Badge>
                 ))}
               </div>
            </div>
            <div>
               <p className="text-xs text-slate-500 mb-2 uppercase font-semibold">Templates for Next Week</p>
               <div className="space-y-2">
                 {ai_analysis.title_analysis.title_templates_for_next_week.map((t, i) => (
                   <div key={i} className="bg-slate-800 p-2 rounded text-sm text-slate-300 font-mono border border-slate-700 select-all cursor-pointer hover:bg-slate-700 transition">
                     {t}
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </Card>

        <Card className="col-span-1">
          <SectionHeader title="Tag Analysis" subtitle="Keyword performance" />
           <div className="space-y-6">
               <div className="flex flex-wrap gap-2 justify-center content-start h-32 overflow-hidden">
                 {ai_analysis.tag_analysis.best_performing_tags.map((tag, i) => (
                    <span key={i} style={{ fontSize: `${Math.max(0.8, 1.5 - i * 0.1)}rem` }} className="text-indigo-300 opacity-90 font-medium">
                        #{tag}
                    </span>
                 ))}
               </div>
               <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                 <p className="text-xs text-emerald-400 mb-1 font-bold">RECOMMENDED</p>
                 <div className="flex flex-wrap gap-2">
                    {ai_analysis.tag_analysis.tag_recommendations.map((tag, i) => (
                        <Badge key={i} color="green">{tag}</Badge>
                    ))}
                 </div>
               </div>
           </div>
        </Card>

        <Card className="col-span-1">
          <SectionHeader title="Caption Impact" subtitle="Accessibility metrics" />
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
                <Captions className="text-emerald-400" />
                <span className="text-2xl font-bold">{ai_analysis.caption_analysis.videos_with_captions}</span>
                <span className="text-sm text-slate-400">Captioned</span>
            </div>
            <div className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-rose-400">{ai_analysis.caption_analysis.videos_without_captions}</span>
                <span className="text-sm text-slate-400">Missing</span>
            </div>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg">
            <p className="text-blue-300 text-sm leading-relaxed">
                {ai_analysis.caption_analysis.caption_impact}
            </p>
          </div>
        </Card>
      </div>

      {/* Main Table */}
      <Card className="overflow-hidden p-0">
        <div className="p-6 border-b border-slate-800">
             <SectionHeader title="Video Ranking" subtitle="Performance by metric" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-900/50 text-slate-400 uppercase font-semibold border-b border-slate-800">
              <tr>
                <th className="px-6 py-4">Video</th>
                <th className="px-6 py-4">Views</th>
                <th className="px-6 py-4">Watch Time (m)</th>
                <th className="px-6 py-4">Retention</th>
                <th className="px-6 py-4">Engagement</th>
                <th className="px-6 py-4">Subs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {videos.map((vid, idx) => {
                  const engagement = vid.views ? ((vid.likes! + vid.comments! + vid.shares!) / vid.views * 100).toFixed(1) : '0';
                  return (
                    <tr key={vid.id} className="hover:bg-slate-800/50 transition-colors group">
                        <td className="px-6 py-4">
                            <div className="flex items-center space-x-4">
                                <span className="text-slate-600 font-mono w-4">{idx + 1}</span>
                                <div className="h-10 w-16 bg-slate-800 rounded overflow-hidden flex-shrink-0">
                                    <img src={vid.thumbnail} alt="" className="h-full w-full object-cover" />
                                </div>
                                <div className="max-w-xs">
                                    <p className="font-medium text-slate-200 truncate group-hover:text-white transition-colors">{vid.title}</p>
                                    <p className="text-xs text-slate-500">{vid.publishedAt}</p>
                                </div>
                            </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-200">{vid.views?.toLocaleString()}</td>
                        <td className="px-6 py-4">{vid.estimatedMinutesWatched?.toLocaleString()}</td>
                        <td className={`px-6 py-4 font-bold ${getRetentionColor(vid.averageViewPercentage || 0)}`}>
                            {vid.averageViewPercentage}%
                        </td>
                        <td className="px-6 py-4 flex items-center space-x-3">
                            <span className="bg-slate-800 px-2 py-1 rounded text-xs">{engagement}%</span>
                            <div className="flex space-x-2 text-slate-500 text-xs">
                                <span className="flex items-center"><ThumbsUp size={10} className="mr-1"/> {vid.likes}</span>
                                <span className="flex items-center"><MessageCircle size={10} className="mr-1"/> {vid.comments}</span>
                            </div>
                        </td>
                         <td className="px-6 py-4 text-emerald-400">+{vid.subscribersGained}</td>
                    </tr>
                  )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default VideoPerformance;
