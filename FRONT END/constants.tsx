
import React from 'react';
import { Bot, BotStatus, DashboardStats, Activity } from './types';
import { Users, CheckCircle2, BarChart3, Zap } from 'lucide-react';

export const MOCK_BOTS: Bot[] = [
  {
    id: '1',
    name: "Investidores VIP",
    avatar: "IN",
    status: BotStatus.ONLINE,
    message: "BEM-VINDO AO GRUPO DE INVESTIMENTOS!",
    latency: 450,
    processed: 124,
    successRate: 98,
    sentiment: 85,
    members: 237,
    messagesToday: 1420,
    lastUpdate: "2 min ago",
    color: "from-indigo-500 to-purple-600"
  },
  {
    id: '2',
    name: "Swing Trade Brasil",
    avatar: "SW",
    status: BotStatus.ONLINE,
    message: "DAILY ANALYSIS STARTING SOON.",
    latency: 510,
    processed: 89,
    successRate: 94,
    sentiment: 72,
    members: 189,
    messagesToday: 980,
    lastUpdate: "5 min ago",
    color: "from-pink-500 to-rose-500"
  },
  {
    id: '3',
    name: "Cripto de Elite",
    avatar: "CR",
    status: BotStatus.MAINTENANCE,
    message: "BOT TEMPORARILY DISABLED FOR MAINTENANCE.",
    latency: 0,
    processed: 245,
    successRate: 99,
    sentiment: 91,
    members: 412,
    messagesToday: 0,
    lastUpdate: "1 hour ago",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: '4',
    name: "Day Trade Pro",
    avatar: "DT",
    status: BotStatus.ONLINE,
    message: "REAL-TIME OPERATIONS ACTIVE.",
    latency: 380,
    processed: 312,
    successRate: 96,
    sentiment: 88,
    members: 524,
    messagesToday: 2145,
    lastUpdate: "1 min ago",
    color: "from-orange-500 to-yellow-500"
  }
];

export const MOCK_STATS: DashboardStats = {
  totalBots: 4,
  activeBots: 3,
  totalMessages: 4545,
  avgResponseTime: 447,
  totalMembers: 1362,
  uptime: 99.2
};

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: '1',
    type: "success",
    title: "Update sent successfully",
    description: "Investidores VIP received a complete Bitcoin analysis",
    time: "2 minutes ago"
  },
  {
    id: '2',
    type: "info",
    title: "New member joined",
    description: "Day Trade Pro • +3 new members",
    time: "15 minutes ago"
  },
  {
    id: '3',
    type: "warning",
    title: "Scheduled maintenance",
    description: "Cripto de Elite will be updated at 22:00",
    time: "1 hour ago"
  },
  {
    id: '4',
    type: "success",
    title: "High engagement rate",
    description: "Swing Trade Brasil • 94% response rate today",
    time: "2 hours ago"
  }
];

export const STAT_CARDS_CONFIG = [
  {
    key: 'totalMembers',
    title: 'Total Members',
    icon: <Users className="w-5 h-5" />,
    color: 'emerald',
    change: '+12% vs last month'
  },
  {
    key: 'successRate',
    title: 'Success Rate',
    icon: <CheckCircle2 className="w-5 h-5" />,
    color: 'cyan',
    change: '+2.3% vs last week',
    isPercent: true,
    customValue: '96.8'
  },
  {
    key: 'totalMessages',
    title: 'Processed Msgs',
    icon: <BarChart3 className="w-5 h-5" />,
    color: 'orange',
    change: 'Updating in real-time'
  },
  {
    key: 'uptime',
    title: 'Avg Uptime',
    icon: <Zap className="w-5 h-5" />,
    color: 'emerald',
    change: 'Excellent performance',
    isPercent: true
  }
];
