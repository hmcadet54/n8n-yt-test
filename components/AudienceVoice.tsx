import React from 'react';
import { ReportData } from '../types';
import { Card, SectionHeader, Badge } from './ui/Cards';
import { MessageSquare, Heart, HelpCircle, FileText } from 'lucide-react';

interface Props {
  data: ReportData;
}

const AudienceVoice: React.FC<Props> = ({ data }) => {
  const { ai_analysis, raw_data } = data;
  const signals = ai_analysis.content_demand_signals;

  return (
    <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1 bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mb-4">
                    <MessageSquare size={32} />
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">{raw_data.comments_analyzed}</h3>
                <p className="text-slate-500 text-sm">Comments Analyzed</p>
            </div>
            
            <Card className="md:col-span-3">
                <SectionHeader title="Recurring Themes" subtitle="What everyone is talking about" />
                <div className="flex flex-wrap gap-4">
                    {signals.recurring_comment_themes.map((theme, i) => (
                        <div key={i} className="flex items-center space-x-2 bg-slate-800 px-4 py-2 rounded-full border border-slate-700">
                            <span className="text-slate-200 font-medium">{theme.theme}</span>
                            <span className="bg-slate-700 text-slate-400 text-xs px-2 py-0.5 rounded-full">{theme.frequency}x</span>
                        </div>
                    ))}
                </div>
            </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
                <div className="flex items-center space-x-2 mb-4">
                    <FileText className="text-indigo-400" />
                    <h3 className="font-bold text-lg text-slate-100">Requested Topics</h3>
                </div>
                <ul className="space-y-3">
                    {signals.topics_audience_wants.map((topic, i) => (
                        <li key={i} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-800">
                            <span className="text-slate-200">{topic}</span>
                            <Badge color="purple">High Demand</Badge>
                        </li>
                    ))}
                </ul>
            </Card>
            
            <Card>
                <div className="flex items-center space-x-2 mb-4">
                    <HelpCircle className="text-amber-400" />
                    <h3 className="font-bold text-lg text-slate-100">Common Questions</h3>
                </div>
                <ul className="space-y-3">
                    {signals.questions_from_audience.map((q, i) => (
                        <li key={i} className="p-3 bg-slate-800/50 rounded-lg border border-slate-800 text-slate-300 italic">
                            "{q}"
                        </li>
                    ))}
                </ul>
            </Card>
        </div>

        <Card>
            <SectionHeader title="Top Comments" subtitle="Most liked comments this week" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {raw_data.comments.map((comment, i) => (
                    <div key={i} className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                        <div className="flex justify-between items-start mb-2">
                             <span className="font-bold text-slate-200 text-sm">{comment.author}</span>
                             <div className="flex items-center text-xs text-rose-400 space-x-1">
                                <Heart size={12} fill="currentColor" />
                                <span>{comment.likes}</span>
                             </div>
                        </div>
                        <p className="text-sm text-slate-400 line-clamp-3">"{comment.text}"</p>
                        <p className="text-xs text-slate-600 mt-3 pt-2 border-t border-slate-700 truncate">On: {comment.videoId}</p>
                    </div>
                ))}
            </div>
        </Card>
    </div>
  );
};

export default AudienceVoice;
