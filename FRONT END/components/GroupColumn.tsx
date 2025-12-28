import React, { useState } from 'react';
import { DashboardGroup, DashboardEvent } from '../types';
import { Power, Send, Pencil, Check } from 'lucide-react';

interface Props {
  group: DashboardGroup;
  events: DashboardEvent[];
  monitorGroup?: any;
}

const API_BASE = 'http://127.0.0.1:8000';

const GroupColumn: React.FC<Props> = ({ group, events, monitorGroup }) => {
  const [gidInput, setGidInput] = useState(group.group_id || '');
  const [nameInput, setNameInput] = useState(group.name || '');
  const [command, setCommand] = useState('');

  const recebidas = events.filter(e => e.type === 'RECEBIDA').length;
  const respondidas = events.filter(e => e.type === 'RESPONDIDA' || e.type === 'BOT').length;
  const successRate = recebidas ? Math.round((respondidas / recebidas) * 100) : 0;
  const processed = group.count || 0;
  const latency = Math.round(group.latency_avg || 0);
  const lastMsg = group.last?.body || '—';
  const authors = Array.from(new Set(events.filter(e => (e.body || '').toLowerCase().includes('atualiza')).map(e => e.author))).filter(Boolean);
  const sentiment = Math.min(99, Math.max(50, Math.round(70 + (successRate - 50) * 0.4)));
  const totalEvents = events.length || 1;
  const errors = (monitorGroup && monitorGroup.errors) || 0;
  const uptime = Math.max(0, Math.min(100, Math.round(100 - (errors / totalEvents) * 100)));
  const comandos = (monitorGroup && monitorGroup.comandos) || { atualiza: 0, btc: 0, bot: 0, ponto: 0 };

  const postCmd = async (type: string, text?: string) => {
    if (!gidInput) return;
    const url = `${API_BASE}/dashboard/command?type=${encodeURIComponent(type)}&group_id=${encodeURIComponent(gidInput)}&text=${encodeURIComponent(text || '')}`;
    await fetch(url, { method: 'POST' });
  };

  return (
    <div className="glass rounded-2xl p-5 border-white/5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300">
            {(nameInput || 'GR').slice(0,2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <input 
                value={nameInput}
                onChange={(e)=>setNameInput(e.target.value)}
                placeholder="Nome do grupo"
                className="bg-transparent border-b border-white/10 text-white text-sm focus:border-emerald-500 outline-none"
              />
              <button onClick={()=>postCmd('setName', nameInput)} className="text-emerald-400 hover:text-emerald-300">
                <Check size={16} />
              </button>
            </div>
            <div className="text-[10px] text-slate-500">Bot {processed>0 ? 'Ativo' : 'Inativo'}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input 
            value={gidInput}
            onChange={(e)=>setGidInput(e.target.value)}
            placeholder="ID do grupo"
            className="bg-slate-900/50 border border-white/10 rounded px-2 py-1 text-[12px] text-slate-300"
          />
          <button onClick={()=>postCmd('allow')} className="p-2 rounded bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20">
            <Power size={16} />
          </button>
          <button onClick={()=>postCmd('block')} className="p-2 rounded bg-rose-500/10 text-rose-400 hover:bg-rose-500/20">
            <Power size={16} />
          </button>
        </div>
      </div>

      <div className="bg-slate-900/50 border border-white/5 rounded-xl p-4 mb-4">
        <div className="text-[10px] text-slate-500 mb-1">Última mensagem</div>
        <div className="bg-slate-800/60 text-slate-200 rounded-lg px-3 py-2">{lastMsg}</div>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          value={command}
          onChange={(e)=>setCommand(e.target.value)}
          placeholder="Digite um comando (ex: atualiza ai)"
          className="flex-1 bg-slate-900/50 border border-white/10 rounded-xl px-3 py-2 text-[12px] text-white"
        />
        <button onClick={()=>{ postCmd('send', command || 'atualiza ai'); setCommand(''); }} className="px-3 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-500">
          <Send size={16} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5">
          <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Latência</div>
          <div className="text-xl font-bold mono text-white">{latency}ms</div>
        </div>
        <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5">
          <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Processado</div>
          <div className="text-xl font-bold mono text-white">{processed}</div>
        </div>
        <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5">
          <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Taxa Sucesso</div>
          <div className="text-xl font-bold mono text-white">{successRate}%</div>
        </div>
        <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5">
          <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Sentimento</div>
          <div className="text-xl font-bold mono text-white">{sentiment}%</div>
        </div>
        <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5">
          <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Uptime</div>
          <div className="text-xl font-bold mono text-white">{uptime}%</div>
        </div>
        <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5">
          <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Erros</div>
          <div className="text-xl font-bold mono text-white">{errors}</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5">
          <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Comandos Atualiza</div>
          <div className="text-xl font-bold mono text-white">{comandos.atualiza || 0}</div>
        </div>
        <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5">
          <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Comandos .btc</div>
          <div className="text-xl font-bold mono text-white">{comandos.btc || 0}</div>
        </div>
      </div>

      <div className="mt-4 text-[11px] text-slate-500">
        Quem pediu “atualiza ai”: {authors.length ? authors.join(', ') : '—'}
      </div>
    </div>
  );
};

export default GroupColumn;
