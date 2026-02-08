export interface WeeklySummary {
  performance_grade: 'A' | 'B' | 'C' | 'D' | 'F';
  one_line_verdict: string;
  total_views: number;
  total_watch_time_hours: number;
  avg_retention_percentage: number;
  engagement_rate: number;
  net_subscribers: number;
}

export interface DailyStat {
  date: string;
  views: number;
  estimatedMinutesWatched: number;
  likes: number;
  subscribersGained: number;
  subscribersLost: number;
}

export interface VideoMetadata {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
}

export interface VideoAnalytics {
  id: string;
  views: number;
  estimatedMinutesWatched: number;
  averageViewPercentage: number;
  likes: number;
  comments: number;
  shares: number;
  subscribersGained: number;
}

export interface TrafficSource {
  source: string;
  views: number;
  watchTimeHours: number;
  percentage: number;
}

export interface SearchTerm {
  term: string;
  views: number;
  watchTimeMinutes: number;
}

export interface Comment {
  author: string;
  text: string;
  likes: number;
  videoId: string;
}

export interface VideoIdea {
  title: string;
  format: 'Long' | 'Short' | 'Live';
  length: string;
  targetKeyword: string;
  rationale: string;
}

export interface Bottleneck {
  severity: 'High' | 'Medium' | 'Low';
  description: string;
  fix: string;
}

export interface OptimizationSuggestion {
  area: string;
  currentState: string;
  recommendation: string;
  expectedImpact: string;
}

export interface ReportData {
  ai_analysis: {
    weekly_summary: WeeklySummary;
    best_video: { title: string; videoId: string; reason: string };
    worst_video: { title: string; videoId: string; fixes: string[] };
    viral_potential_analysis: {
      closest_to_viral: string;
      viral_signals_detected: string[];
      how_to_amplify: string[];
    };
    title_analysis: {
      patterns_that_work: string[];
      best_performing_titles: string[];
      title_templates_for_next_week: string[];
    };
    tag_analysis: {
      best_performing_tags: string[];
      tag_recommendations: string[];
    };
    caption_analysis: {
      videos_with_captions: number;
      videos_without_captions: number;
      caption_impact: string;
    };
    traffic_source_ranking: TrafficSource[];
    viewer_acquisition_paths: {
      primary_path: string;
      secondary_path: string;
      discovery_funnel_analysis: string;
    };
    referrer_channels: { channel: string; views: number; insight: string }[];
    search_seo_analysis: {
      top_search_terms: string[];
      seo_score: 'A' | 'B' | 'C' | 'D' | 'F';
      recommendations: string[];
      keyword_opportunities: string[];
    };
    content_demand_signals: {
      topics_audience_wants: string[];
      recurring_comment_themes: { theme: string; frequency: number }[];
      questions_from_audience: string[];
      feature_requests: string[];
    };
    next_week_video_ideas: VideoIdea[];
    format_strategy: {
      shorts_vs_long_performance: string;
      optimal_video_length: string;
      recommended_format_mix: { format: string; percentage: number }[];
    };
    posting_time_optimization: {
      best_days: string[];
      best_times: string[];
      reasoning: string;
    };
    ctr_behavior_indicators: {
      estimated_ctr_analysis: string;
      thumbnail_strategy_suggestions: string[];
      title_hook_suggestions: string[];
    };
    growth_bottlenecks: Bottleneck[];
    channel_optimization_suggestions: OptimizationSuggestion[];
    retention_analysis: {
      avg_retention: number;
      best_retention_video: string;
      worst_retention_video: string;
      retention_improvement_tips: string[];
    };
    engagement_analysis: {
      like_to_view_ratio: string;
      comment_to_view_ratio: string;
      share_to_view_ratio: string;
      engagement_grade: 'A' | 'B' | 'C' | 'D' | 'F';
      improvement_suggestions: string[];
    };
  };
  raw_data: {
    daily_breakdown: DailyStat[];
    video_metadata: VideoMetadata[];
    per_video_analytics: VideoAnalytics[];
    external_referrers: { domain: string; views: number }[];
    search_terms: SearchTerm[];
    comments: Comment[];
    comments_analyzed: number;
  };
}
