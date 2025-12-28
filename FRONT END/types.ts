
export enum BotStatus {
  ONLINE = 'online',
  OFFLINE = 'offline',
  MAINTENANCE = 'maintenance'
}

export interface Bot {
  id: string;
  name: string;
  avatar: string;
  status: BotStatus;
  message: string;
  latency: number;
  processed: number;
  successRate: number;
  sentiment: number;
  members: number;
  messagesToday: number;
  lastUpdate: string;
  color: string;
}

export interface DashboardStats {
  totalBots: number;
  activeBots: number;
  totalMessages: number;
  avgResponseTime: number;
  totalMembers: number;
  uptime: number;
}

export interface Activity {
  id: string;
  type: 'success' | 'warning' | 'info';
  title: string;
  description: string;
  time: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface DashboardGroup {
  group_id: string;
  name?: string;
  count: number;
  last?: { body: string; id: string; at: string; author?: string };
  latency_avg: number;
}

export interface DashboardEvent {
  group_id: string;
  type: string;
  body: string;
  at: string;
  author?: string;
}
