
import React from 'react';
import { Bot, BotStatus } from '../types';
import { MoreHorizontal, Users, MessageSquare, Timer, Target, BarChart2 } from 'lucide-react';

interface BotCardProps {
  bot: Bot;
}

const BotCard: React.FC<BotCardProps> = ({ bot }) => {
  const statusStyles = {
    [BotStatus.ONLINE]: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    [BotStatus.OFFLINE]: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    [BotStatus.MAINTENANCE]: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  };

  return (
    <div className="glass p-6 rounded-3xl group relative overflow-hidden transition-all duration-300 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/10 transform hover:-translate-y-1">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${bot.color} flex items-center justify-center text-xl font-bold text-white shadow-lg`}>
            {bot.avatar}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              {bot.name}
              <button className="p-1 hover:text-emerald-400 text-slate-500 transition-colors">
                <MoreHorizontal size={16} />
              </button>
            </h3>
            <p className="text-xs text-slate-400 flex items-center gap-2">
              <Users size={12} /> {bot.members} members • <MessageSquare size={12} /> {bot.messagesToday} today
            </p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border flex items-center gap-1.5 ${statusStyles[bot.status]}`}>
          <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${bot.status === BotStatus.ONLINE ? 'bg-emerald-400' : bot.status === BotStatus.MAINTENANCE ? 'bg-amber-400' : 'bg-rose-400'}`}></div>
          {bot.status}
        </div>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 mb-6 italic text-sm text-slate-300 line-clamp-2">
        "{bot.message}"
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-slate-800/30 p-3 rounded-xl border border-slate-800/50 hover:border-emerald-500/30 transition-colors">
          <p className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1.5 mb-1">
            <Timer size={10} /> Latency
          </p>
          <p className="text-xl font-bold mono text-white">{bot.latency}ms</p>
        </div>
        <div className="bg-slate-800/30 p-3 rounded-xl border border-slate-800/50 hover:border-emerald-500/30 transition-colors">
          <p className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1.5 mb-1">
            <BarChart2 size={10} /> Processed
          </p>
          <p className="text-xl font-bold mono text-white">{bot.processed}</p>
        </div>
        <div className="bg-slate-800/30 p-3 rounded-xl border border-slate-800/50 hover:border-emerald-500/30 transition-colors">
          <p className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1.5 mb-1">
            <Target size={10} /> Success
          </p>
          <p className="text-xl font-bold mono text-white">{bot.successRate}%</p>
        </div>
        <div className="bg-slate-800/30 p-3 rounded-xl border border-slate-800/50 hover:border-emerald-500/30 transition-colors">
          <p className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1.5 mb-1">
            <Users size={10} /> Sentiment
          </p>
          <p className="text-xl font-bold mono text-white">{bot.sentiment}%</p>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-emerald-900/20 active:scale-95 text-sm">
          View Detailed Analytics
        </button>
        <button className="px-4 bg-slate-800/50 hover:bg-slate-800 text-slate-300 rounded-xl border border-slate-700 transition-all active:scale-95">
          Config
        </button>
      </div>
    </div>
  );
};

export default BotCard;
