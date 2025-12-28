
import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  Activity as ActivityIcon, 
  AlertCircle, 
  Info, 
  RefreshCcw, 
  LayoutDashboard,
  Bell,
  Search,
  Settings,
  ShieldCheck,
  TrendingUp,
  BrainCircuit
} from 'lucide-react';

import { MOCK_BOTS, MOCK_STATS, MOCK_ACTIVITIES, STAT_CARDS_CONFIG } from './constants';
import { Bot, BotStatus, DashboardStats, Activity, DashboardGroup, DashboardEvent } from './types';
import GroupColumn from './components/GroupColumn';
import StatCard from './components/StatCard';
import BotCard from './components/BotCard';
import AIChat from './components/AIChat';
import { geminiService } from './services/geminiService';

const CHART_DATA = [
  { name: '00:00', msgs: 240, latency: 450 },
  { name: '04:00', msgs: 120, latency: 420 },
  { name: '08:00', msgs: 450, latency: 480 },
  { name: '12:00', msgs: 780, latency: 510 },
  { name: '16:00', msgs: 920, latency: 440 },
  { name: '20:00', msgs: 650, latency: 460 },
  { name: '23:59', msgs: 320, latency: 450 },
];

const App: React.FC = () => {
  const [bots, setBots] = useState<Bot[]>(MOCK_BOTS);
  const [stats, setStats] = useState<DashboardStats>(MOCK_STATS);
  const [activities, setActivities] = useState<Activity[]>(MOCK_ACTIVITIES);
  const [aiInsights, setAiInsights] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [groups, setGroups] = useState<DashboardGroup[]>([]);
  const [events, setEvents] = useState<DashboardEvent[]>([]);
  const API_BASE = 'http://127.0.0.1:8000';
  const [monitorGroups, setMonitorGroups] = useState<Record<string, any>>({});

  useEffect(() => {
    fetchInitialInsights();
    const poll = async () => {
      try {
        const gs = await fetch(`${API_BASE}/dashboard/groups`).then(r => r.json());
        const mon = await fetch(`${API_BASE}/dashboard/monitor`).then(r => r.json());
        setGroups(gs.groups || []);
        setEvents((mon.events || []).slice(-200));
        setMonitorGroups(mon.groups || {});
      } catch {}
    };
    poll();
    const poller = setInterval(poll, 3000);
    
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        totalMessages: prev.totalMessages + Math.floor(Math.random() * 3)
      }));
    }, 4000);

    return () => { clearInterval(interval); clearInterval(poller); };
  }, []);

  const fetchInitialInsights = async () => {
    const insights = await geminiService.generateInsights({ bots: MOCK_BOTS, stats: MOCK_STATS });
    setAiInsights(insights);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      fetchInitialInsights();
    }, 1000);
  };

  return (
    <div className="min-h-screen pb-20 px-4 sm:px-8 lg:px-12 bg-slate-950 text-slate-200">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/5 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto">
        {/* Header Navigation */}
        <header className="py-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 border-b border-white/5 mb-10">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl shadow-emerald-500/20 pulse-slow">
              <ShieldCheck size={32} className="text-slate-950" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">FinanceBot <span className="text-emerald-400">Hub</span></h1>
              <p className="text-[10px] mono uppercase tracking-[0.3em] text-slate-500">Multigroup Monitoring OS v2.5</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="hidden lg:flex items-center bg-slate-900/50 border border-white/5 rounded-full px-4 py-2 gap-3 flex-1 lg:flex-initial">
              <Search size={16} className="text-slate-500" />
              <input 
                type="text" 
                placeholder="Search bots or logs..." 
                className="bg-transparent border-none outline-none text-sm w-40"
              />
            </div>
            <button className="p-3 bg-slate-900/50 border border-white/5 rounded-xl hover:bg-slate-800 transition-colors text-slate-400">
              <Bell size={20} />
            </button>
            <button className="p-3 bg-slate-900/50 border border-white/5 rounded-xl hover:bg-slate-800 transition-colors text-slate-400">
              <Settings size={20} />
            </button>
            <div className="w-px h-8 bg-white/5 mx-2 hidden sm:block"></div>
            <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl px-4 py-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Admin Node</span>
            </div>
          </div>
        </header>

        {/* Dashboard Top Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {STAT_CARDS_CONFIG.map((config) => (
            <StatCard 
              key={config.key}
              title={config.title}
              value={config.isPercent ? `${config.customValue || stats[config.key as keyof DashboardStats]}%` : stats[config.key as keyof DashboardStats].toLocaleString()}
              change={config.change}
              icon={config.icon}
              color={config.color}
            />
          ))}
        </div>

        {/* Gemini AI Insights Banner */}
        <div className="glass p-6 rounded-3xl border-emerald-500/20 mb-12 flex flex-col lg:flex-row items-start lg:items-center gap-6 bg-gradient-to-br from-emerald-500/5 to-transparent">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0 neon-glow-emerald">
            <BrainCircuit size={32} className="text-emerald-400" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-lg font-bold text-white">AI Operations Insights</h2>
              <span className="bg-emerald-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-tighter">Live Analysis</span>
            </div>
            <div className="text-sm text-slate-400 leading-relaxed max-w-4xl whitespace-pre-line">
              {aiInsights || "Crunching latest metrics to generate optimizations..."}
            </div>
          </div>
          <button 
            onClick={handleRefresh}
            className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-bold text-white transition-all border border-white/5 active:scale-95 whitespace-nowrap"
          >
            <RefreshCcw size={16} className={isRefreshing ? 'animate-spin' : ''} />
            Regenerate
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-12">
          {/* Main Charts Area */}
          <div className="xl:col-span-2 space-y-8">
            <div className="glass p-8 rounded-[2rem] border-white/5">
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Network Activity</h2>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">24-hour message volume & latency</p>
                  </div>
                </div>
                <div className="flex bg-slate-900 rounded-xl p-1 border border-white/5">
                  <button className="px-4 py-1.5 text-xs font-bold text-white bg-slate-800 rounded-lg shadow-sm">Today</button>
                  <button className="px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-300">Week</button>
                  <button className="px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-300">Month</button>
                </div>
              </div>
              
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CHART_DATA}>
                    <defs>
                      <linearGradient id="colorMsgs" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748b', fontSize: 10, fontWeight: 700}} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748b', fontSize: 10, fontWeight: 700}} 
                    />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px'}}
                      itemStyle={{fontWeight: 700}}
                    />
                    <Area type="monotone" dataKey="msgs" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorMsgs)" name="Messages" />
                    <Area type="monotone" dataKey="latency" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorLatency)" name="Latency (ms)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bots Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bots.map(bot => <BotCard key={bot.id} bot={bot} />)}
            </div>
          </div>

        {/* Activity Feed Column */}
        <div className="space-y-8">
          <div className="glass p-8 rounded-[2rem] border-white/5 flex flex-col h-full max-h-[1100px]">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
                    <ActivityIcon size={24} />
                  </div>
                  <h2 className="text-xl font-bold text-white">Live Feed</h2>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-tighter">Real-time</span>
                </div>
              </div>

              <div className="space-y-4 overflow-y-auto flex-1 pr-2">
                {activities.map((activity) => (
                  <div key={activity.id} className="group p-5 bg-slate-900/40 hover:bg-slate-900 border border-white/5 hover:border-emerald-500/20 rounded-2xl transition-all duration-300 transform hover:translate-x-1">
                    <div className="flex gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        activity.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' :
                        activity.type === 'warning' ? 'bg-amber-500/10 text-amber-400' : 'bg-cyan-500/10 text-cyan-400'
                      }`}>
                        {activity.type === 'success' ? <ShieldCheck size={20} /> :
                         activity.type === 'warning' ? <AlertCircle size={20} /> : <Info size={20} />}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-sm text-slate-200 group-hover:text-white transition-colors">{activity.title}</h4>
                          <span className="text-[10px] mono text-slate-600 font-bold uppercase">{activity.time}</span>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed">{activity.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button className="mt-8 w-full py-4 bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-white/5 rounded-2xl text-sm font-bold transition-all active:scale-95">
                View All System Logs
              </button>
            </div>
          </div>
        </div>

        {/* Global Action Footer */}
        <footer className="glass p-8 rounded-[2rem] border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-950 bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 overflow-hidden">
                  <img src={`https://picsum.photos/seed/${i + 10}/100/100`} alt="Avatar" className="w-full h-full object-cover opacity-60" />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-4 border-slate-950 bg-emerald-500 flex items-center justify-center text-xs font-black text-slate-950">
                +8
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-white">Hub Management Team</p>
              <p className="text-xs text-slate-500 font-medium">Currently monitoring 4 active group contexts</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-bold text-white transition-all border border-white/5">
              Documentation
            </button>
            <button className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-emerald-500/20 transition-all active:scale-95">
              Launch New Instance
            </button>
          </div>
        </footer>
      </div>

      {/* Group Live Chat */}
      <div className="glass p-8 rounded-[2rem] border-white/5 mt-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400">
              <LayoutDashboard size={24} />
            </div>
            <h2 className="text-xl font-bold text-white">Group Live Chat</h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase text-slate-500 tracking-tighter">Real-time</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {(groups || []).slice(0,4).map((g, idx) => {
            const gid = g.group_id || '';
            const name = g.name || `Grupo ${idx+1}`;
            const gevents = events.filter(e => e.group_id === gid).slice(-20);
            return (
              <GroupColumn key={idx} group={g} events={gevents} monitorGroup={monitorGroups[gid]} />
            );
          })}
        </div>
      </div>

      <AIChat />
    </div>
  );
};

export default App;
