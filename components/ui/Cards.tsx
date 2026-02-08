import React from 'react';

export const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-slate-900 border border-slate-800 rounded-xl p-6 ${className}`}>
    {children}
  </div>
);

export const StatCard = ({
  label,
  value,
  trend,
  trendValue,
  color = 'indigo',
}: {
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  color?: string;
}) => {
  const trendColor = trend === 'up' ? 'text-emerald-500' : trend === 'down' ? 'text-rose-500' : 'text-slate-400';
  const TrendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '-';

  return (
    <Card>
      <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">{label}</p>
      <div className="flex items-end justify-between">
        <h3 className="text-3xl font-bold text-slate-100">{value}</h3>
        {trend && (
          <span className={`text-sm font-semibold flex items-center ${trendColor}`}>
            <span className="mr-1 text-lg">{TrendIcon}</span>
            {trendValue}
          </span>
        )}
      </div>
    </Card>
  );
};

export const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-6">
    <h2 className="text-2xl font-bold text-slate-100">{title}</h2>
    {subtitle && <p className="text-slate-400 mt-1">{subtitle}</p>}
  </div>
);

export const Badge = ({ children, color = 'blue' }: { children: React.ReactNode; color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'slate' }) => {
  const colors = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    green: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    red: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    yellow: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    slate: 'bg-slate-700/30 text-slate-300 border-slate-600',
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[color]}`}>
      {children}
    </span>
  );
};
