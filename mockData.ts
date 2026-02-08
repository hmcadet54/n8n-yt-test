import { ReportData } from './types';

export const MOCK_DATA: ReportData = {
  ai_analysis: {
    weekly_summary: {
      performance_grade: 'B',
      one_line_verdict: 'Strong view growth driven by search, but retention dropped slightly on long-form content.',
      total_views: 45200,
      total_watch_time_hours: 3200,
      avg_retention_percentage: 42.5,
      engagement_rate: 8.4,
      net_subscribers: 850,
    },
    best_video: {
      title: "Building a SaaS in 24 Hours",
      videoId: "vid_101",
      reason: "High CTR (12%) combined with excellent intro retention (70% at 30s).",
    },
    worst_video: {
      title: "My Morning Routine 2024",
      videoId: "vid_103",
      fixes: ["Cut the 2-minute intro", "Improve lighting in the first scene", "Add more pattern interrupts"],
    },
    viral_potential_analysis: {
      closest_to_viral: "Building a SaaS in 24 Hours",
      viral_signals_detected: ["High share rate on Twitter", "Retention above 50% for 5 mins", "Rapid comment velocity"],
      how_to_amplify: ["Post clips to TikTok/Shorts linking back", "Reply to all comments in first 24h", "Community post poll about the tech stack"],
    },
    title_analysis: {
      patterns_that_work: ["How to...", "in X Hours", "Tutorial"],
      best_performing_titles: ["Building a SaaS in 24 Hours", "React vs Vue: The Final Verdict"],
      title_templates_for_next_week: ["I built a [App] using [Tech]", "Stop using [Common Tool]", "[Number] tips to master [Skill]"],
    },
    tag_analysis: {
      best_performing_tags: ["web development", "react", "coding challenge", "saas", "startup"],
      tag_recommendations: ["nextjs 14", "typescript tutorial", "indie hacker"],
    },
    caption_analysis: {
      videos_with_captions: 4,
      videos_without_captions: 1,
      caption_impact: "Videos with captions had 15% higher retention on mobile devices.",
    },
    traffic_source_ranking: [
      { source: "YouTube Search", views: 18500, watchTimeHours: 1200, percentage: 41 },
      { source: "Browse Features", views: 12000, watchTimeHours: 900, percentage: 26.5 },
      { source: "Suggested Videos", views: 8000, watchTimeHours: 600, percentage: 17.7 },
      { source: "External", views: 4000, watchTimeHours: 300, percentage: 8.8 },
      { source: "Other", views: 2700, watchTimeHours: 200, percentage: 6.0 },
    ],
    viewer_acquisition_paths: {
      primary_path: "Search 'React Tutorial' -> Watch Video -> Subscribe",
      secondary_path: "Twitter Thread -> External Link -> Watch Video",
      discovery_funnel_analysis: "Search is your strongest top-of-funnel driver. Converting casual searchers to subscribers is working well (2.1% conversion).",
    },
    referrer_channels: [
      { channel: "Traversy Media", views: 450, insight: "Similar audience overlap in React content" },
      { channel: "Fireoship", views: 320, insight: "Viewers looking for quick tech explanations" },
      { channel: "Web Dev Simplified", views: 280, insight: "High engagement from these users" },
    ],
    search_seo_analysis: {
      top_search_terms: ["react tutorial 2024", "how to build a saas", "nextjs crash course", "web dev roadmap"],
      seo_score: 'A',
      recommendations: ["Add timestamps to 'React vs Vue'", "Update tags for 'My Morning Routine'", "Include 'beginner' in description of SaaS video"],
      keyword_opportunities: ["rust for web developers", "ai coding assistants", "backend for frontend"],
    },
    content_demand_signals: {
      topics_audience_wants: ["Advanced Next.js patterns", "System Design interviews", "Mobile app dev with React Native"],
      recurring_comment_themes: [
        { theme: "Source code request", frequency: 45 },
        { theme: "Audio quality praise", frequency: 22 },
        { theme: "Font size too small", frequency: 12 },
      ],
      questions_from_audience: ["Which VS Code theme are you using?", "Can you do a video on Docker?", "Is this free?"],
      feature_requests: ["Discord server", "Written blog posts", "Course"],
    },
    next_week_video_ideas: [
      {
        title: "Docker for Frontend Devs in 10 Minutes",
        format: "Long",
        length: "10-12 min",
        targetKeyword: "docker tutorial",
        rationale: "High demand in comments, low competition for 'frontend focused' docker content.",
      },
      {
        title: "Stop using useEffect",
        format: "Short",
        length: "60 sec",
        targetKeyword: "react hooks",
        rationale: "Controversial opinion pieces drive high engagement on Shorts.",
      },
      {
        title: "Full Stack Portfolio Clone",
        format: "Long",
        length: "45 min",
        targetKeyword: "portfolio project",
        rationale: "Evergreen content that drives consistent search traffic.",
      },
    ],
    format_strategy: {
      shorts_vs_long_performance: "Shorts are driving 60% of new subs, but Long form drives 90% of revenue.",
      optimal_video_length: "12-15 minutes",
      recommended_format_mix: [
        { format: "Long Form (Tutorials)", percentage: 60 },
        { format: "Shorts (Highlights/Tips)", percentage: 30 },
        { format: "Live (Q&A)", percentage: 10 },
      ],
    },
    posting_time_optimization: {
      best_days: ["Tuesday", "Thursday", "Sunday"],
      best_times: ["10:00 AM EST", "2:00 PM EST"],
      reasoning: "Your audience is primarily US/EU based developers watching during work breaks or Sunday learning sessions.",
    },
    ctr_behavior_indicators: {
      estimated_ctr_analysis: "Average CTR is 5.2%. Titles with numbers perform 30% better.",
      thumbnail_strategy_suggestions: ["Use higher contrast background colors", "Limit text to 3 words max", "Show emotion on face"],
      title_hook_suggestions: ["Don't make this mistake...", "I tried X so you don't have to...", "The secret to..."],
    },
    growth_bottlenecks: [
      { severity: 'High', description: "Low CTR on 'My Morning Routine'", fix: "Change thumbnail to show a specific outcome/benefit." },
      { severity: 'Medium', description: "Drop off at 2:00 mark in tutorials", fix: "Insert a visual summary or joke at that timestamp." },
      { severity: 'Low', description: "Low end-screen click rate", fix: "Verbally point to the next video." },
    ],
    channel_optimization_suggestions: [
      { area: "Thumbnails", currentState: "Cluttered", recommendation: "Simplify to 1 focal point", expectedImpact: "+1.5% CTR" },
      { area: "Playlists", currentState: "Disorganized", recommendation: "Group by Skill Level", expectedImpact: "+10% Session Time" },
      { area: "Community Tab", currentState: "Inactive", recommendation: "Post 2x weekly polls", expectedImpact: "Higher viewer return rate" },
    ],
    retention_analysis: {
      avg_retention: 42.5,
      best_retention_video: "Building a SaaS in 24 Hours",
      worst_retention_video: "My Morning Routine 2024",
      retention_improvement_tips: ["Start video immediately (no logo intro)", "Change camera angle every 45s", "Use b-roll during monologues"],
    },
    engagement_analysis: {
      like_to_view_ratio: "4.2%",
      comment_to_view_ratio: "0.8%",
      share_to_view_ratio: "1.1%",
      engagement_grade: "A",
      improvement_suggestions: ["Ask a specific question of the day", "Pin your own comment starting a debate"],
    },
  },
  raw_data: {
    daily_breakdown: [
      { date: "Mon", views: 5200, estimatedMinutesWatched: 350, likes: 210, subscribersGained: 45, subscribersLost: 5 },
      { date: "Tue", views: 6800, estimatedMinutesWatched: 480, likes: 350, subscribersGained: 60, subscribersLost: 2 },
      { date: "Wed", views: 6100, estimatedMinutesWatched: 420, likes: 290, subscribersGained: 55, subscribersLost: 4 },
      { date: "Thu", views: 7500, estimatedMinutesWatched: 550, likes: 410, subscribersGained: 80, subscribersLost: 3 },
      { date: "Fri", views: 5900, estimatedMinutesWatched: 390, likes: 260, subscribersGained: 50, subscribersLost: 6 },
      { date: "Sat", views: 8200, estimatedMinutesWatched: 610, likes: 450, subscribersGained: 95, subscribersLost: 4 },
      { date: "Sun", views: 5500, estimatedMinutesWatched: 400, likes: 230, subscribersGained: 40, subscribersLost: 2 },
    ],
    video_metadata: [
      { id: "vid_101", title: "Building a SaaS in 24 Hours", thumbnail: "https://picsum.photos/320/180?random=1", publishedAt: "2023-10-25" },
      { id: "vid_102", title: "React vs Vue: The Final Verdict", thumbnail: "https://picsum.photos/320/180?random=2", publishedAt: "2023-10-22" },
      { id: "vid_103", title: "My Morning Routine 2024", thumbnail: "https://picsum.photos/320/180?random=3", publishedAt: "2023-10-20" },
      { id: "vid_104", title: "CSS Grid in 5 Minutes", thumbnail: "https://picsum.photos/320/180?random=4", publishedAt: "2023-10-18" },
      { id: "vid_105", title: "Javascript Array Methods", thumbnail: "https://picsum.photos/320/180?random=5", publishedAt: "2023-10-15" },
    ],
    per_video_analytics: [
      { id: "vid_101", views: 15400, estimatedMinutesWatched: 12000, averageViewPercentage: 55, likes: 1200, comments: 340, shares: 150, subscribersGained: 400 },
      { id: "vid_102", views: 10200, estimatedMinutesWatched: 8500, averageViewPercentage: 48, likes: 850, comments: 210, shares: 90, subscribersGained: 150 },
      { id: "vid_103", views: 4500, estimatedMinutesWatched: 1200, averageViewPercentage: 25, likes: 120, comments: 30, shares: 10, subscribersGained: 5 },
      { id: "vid_104", views: 8900, estimatedMinutesWatched: 3400, averageViewPercentage: 65, likes: 600, comments: 120, shares: 80, subscribersGained: 120 },
      { id: "vid_105", views: 6200, estimatedMinutesWatched: 2800, averageViewPercentage: 42, likes: 400, comments: 85, shares: 45, subscribersGained: 60 },
    ],
    external_referrers: [
      { domain: "twitter.com", views: 1200 },
      { domain: "reddit.com", views: 850 },
      { domain: "google.com", views: 1500 },
      { domain: "linkedin.com", views: 300 },
      { domain: "facebook.com", views: 150 },
    ],
    search_terms: [
      { term: "react tutorial", views: 5200, watchTimeMinutes: 4500 },
      { term: "how to build saas", views: 3100, watchTimeMinutes: 2800 },
      { term: "css grid", views: 1800, watchTimeMinutes: 900 },
      { term: "javascript for beginners", views: 1200, watchTimeMinutes: 800 },
      { term: "web development 2024", views: 950, watchTimeMinutes: 600 },
    ],
    comments: [
      { author: "AlexDev", text: "This was incredibly helpful, thank you!", likes: 45, videoId: "vid_101" },
      { author: "SarahCodes", text: "Can you please link the repo?", likes: 32, videoId: "vid_101" },
      { author: "JohnDoe", text: "I disagree with the point about Vue.", likes: 12, videoId: "vid_102" },
      { author: "MikeSmith", text: "Audio is a bit quiet in this one.", likes: 8, videoId: "vid_103" },
      { author: "CodeMaster", text: "Great production quality!", likes: 55, videoId: "vid_101" },
    ],
    comments_analyzed: 1250,
  },
};
