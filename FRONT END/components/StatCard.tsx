
import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  change: string;
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon, color }) => {
  const colorClasses: Record<string, string> = {
    emerald: 'bg-emerald-500/10 text-emerald-400',
    cyan: 'bg-cyan-500/10 text-cyan-400',
    orange: 'bg-orange-500/10 text-orange-400',
  };

  return (
    <div className="glass p-6 rounded-2xl relative overflow-hidden group hover:border-emerald-500/50 transition-all duration-300 transform hover:-translate-y-1">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
      
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{title}</span>
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
      
      <div className="mb-2">
        <span className="text-3xl font-bold mono text-white">{value}</span>
      </div>
      
      <div className="flex items-center gap-1">
        <span className="text-xs font-semibold text-emerald-400">↑ {change}</span>
      </div>
    </div>
  );
};

export default StatCard;
