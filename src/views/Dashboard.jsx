import React, { useState, useMemo } from 'react';
import {
  Search, ChevronDown, CalendarDays, X, Table2, Kanban,
  TrendingUp, Star, AlertTriangle, Clock,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { StarRating } from '../components/common/RatingStars';
import { FEEDBACKS, STATUS_BADGE, dateLabel, greeting, todayISO } from '../data/mockData';

// ─── FilterSelect (theme-aware, controlled) ──────────────────────────────────

function FilterSelect({ placeholder, options = [], value, onChange, isDark }) {
  return (
    <div className="relative flex-1 min-w-[140px]">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full appearance-none rounded-xl text-sm focus:outline-none focus:border-[#6c5ce7]/60 transition px-3 py-2.5 pr-8 cursor-pointer ${
          isDark
            ? 'bg-[#1a1a2e] border border-[#2a2a40] text-gray-400'
            : 'bg-white border border-gray-300 text-gray-600'
        }`}
      >
        <option value="">{placeholder}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
    </div>
  );
}

// ─── KPI Card (theme-aware) ──────────────────────────────────────────────────

function KpiCard({ title, value, valueColor, subtitle, icon: Icon, iconColor, tint, isDark }) {
  return (
    <div className={`relative rounded-2xl border p-5 flex flex-col gap-3 overflow-hidden transition-all duration-300 hover:shadow-lg ${
      isDark
        ? `border-[#2a2a40] hover:border-[#3a3a55] ${tint ? 'bg-[#1f1016]' : 'bg-[#13131f]'}`
        : `border-gray-200 hover:border-gray-300 ${tint ? 'bg-red-50' : 'bg-white'} shadow-sm`
    }`}>
      <div className={`absolute inset-x-0 top-0 h-px ${tint
        ? 'bg-gradient-to-r from-transparent via-red-500/40 to-transparent'
        : 'bg-gradient-to-r from-transparent via-[#6c5ce7]/20 to-transparent'}`} />
      <div className="flex items-center justify-between">
        <span className={`text-[10px] tracking-[0.12em] font-semibold uppercase ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{title}</span>
        <div className={`p-2 rounded-lg ${isDark ? 'bg-[#1a1a2e]' : 'bg-gray-100'} ${iconColor}`}>
          <Icon size={15} />
        </div>
      </div>
      <div className={`text-4xl font-extrabold leading-none tracking-tight ${valueColor}`}>{value}</div>
      <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{subtitle}</p>
    </div>
  );
}

// ─── Dashboard View (Items 4 & 5) ────────────────────────────────────────────

export default function Dashboard() {
  const { isDark } = useTheme();
  const [view, setView] = useState('tabela');

  // Item 4 — stateful filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [leaderFilter, setLeaderFilter] = useState('');

  // Client-side filtering
  const filtered = useMemo(() => {
    let list = FEEDBACKS;
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(f => f.client.toLowerCase().includes(q) || f.project.toLowerCase().includes(q));
    }
    if (statusFilter) list = list.filter(f => f.status === statusFilter);
    if (leaderFilter) list = list.filter(f => f.responsible === leaderFilter);
    return list;
  }, [search, statusFilter, leaderFilter]);

  // Item 5 — dynamic KPIs derived from filtered list
  const kpis = useMemo(() => {
    const total = filtered.length;
    const avg = total > 0 ? (filtered.reduce((s, f) => s + f.nota, 0) / total).toFixed(1) : '0.0';
    const belowFour = filtered.filter(f => f.nota < 4).length;
    const inProgress = filtered.filter(f => f.status === 'Em Andamento').length;
    return { total, avg, belowFour, inProgress };
  }, [filtered]);

  function clearFilters() { setSearch(''); setStatusFilter(''); setLeaderFilter(''); }

  return (
    <div className="flex-1 px-8 py-8 space-y-8">
      <div>
        <h1 className={`text-3xl font-extrabold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{greeting}, Administrador 👋</h1>
        <p className="text-sm text-gray-500">Aqui está o resumo de hoje — {dateLabel}</p>
      </div>

      {/* KPI grid — dynamic values */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard title="Total Feedbacks" value={String(kpis.total)} valueColor="text-blue-400" subtitle="Baseado nos filtros ativos" icon={TrendingUp} iconColor="text-blue-400" isDark={isDark} />
        <KpiCard title="Nota Média" value={kpis.avg} valueColor="text-amber-400" subtitle="Geral cadastrada" icon={Star} iconColor="text-amber-400" isDark={isDark} />
        <KpiCard title="Abaixo de 4" value={String(kpis.belowFour)} valueColor="text-red-400" subtitle="Requerem ação imediata" icon={AlertTriangle} iconColor="text-red-400" tint isDark={isDark} />
        <KpiCard title="Em Andamento" value={String(kpis.inProgress)} valueColor="text-teal-400" subtitle="Sendo tratados agora" icon={Clock} iconColor="text-teal-400" isDark={isDark} />
      </div>

      {/* filter bar — controlled */}
      <div className={`flex flex-wrap items-center gap-3 p-4 rounded-2xl border ${isDark ? 'bg-[#101018] border-[#1e1e2e]' : 'bg-gray-50 border-gray-200'}`}>
        <div className="relative flex-1 min-w-[160px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`w-full rounded-xl text-sm focus:outline-none focus:border-[#6c5ce7]/60 transition pl-9 pr-3 py-2.5 ${
              isDark ? 'bg-[#1a1a2e] border border-[#2a2a40] text-gray-300 placeholder:text-gray-600' : 'bg-white border border-gray-300 text-gray-700 placeholder:text-gray-400'
            }`}
            placeholder="Buscar cliente ou projeto"
          />
        </div>
        <FilterSelect placeholder="Status: Todos" options={['Em Andamento','Resolvido','Crítico','Pendente']} value={statusFilter} onChange={setStatusFilter} isDark={isDark} />
        <FilterSelect placeholder="Líder Responsável: Todos" options={['Carlos Mendes','Ana Lima','Rafael Torres']} value={leaderFilter} onChange={setLeaderFilter} isDark={isDark} />
        <button onClick={clearFilters} className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm text-gray-500 hover:text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20 transition-all">
          <X size={14} /> Limpar
        </button>
      </div>

      {/* feedbacks section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Feedbacks Recentes</h2>
            <span className={`text-xs px-2.5 py-1 rounded-full ${isDark ? 'bg-[#1a1a2e] border border-[#2a2a40] text-gray-500' : 'bg-gray-100 border border-gray-200 text-gray-500'}`}>
              {filtered.length} registros
            </span>
          </div>
          <div className={`flex items-center gap-1 p-1 rounded-xl border ${isDark ? 'bg-[#101018] border-[#1e1e2e]' : 'bg-gray-100 border-gray-200'}`}>
            <button onClick={() => setView('tabela')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${view === 'tabela' ? 'bg-[#6c5ce7] text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}>
              <Table2 size={13} /> Tabela
            </button>
            <button onClick={() => setView('kanban')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${view === 'kanban' ? 'bg-[#6c5ce7] text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}>
              <Kanban size={13} /> Kanban
            </button>
          </div>
        </div>

        {/* TABLE */}
        {view === 'tabela' && (
          <div className={`rounded-2xl border overflow-hidden ${isDark ? 'border-[#1e1e2e]' : 'border-gray-200'}`}>
            <table className="w-full">
              <thead>
                <tr className={`border-b ${isDark ? 'border-[#1e1e2e] bg-[#0f0f1a]' : 'border-gray-200 bg-gray-50'}`}>
                  {['Cliente / Projeto','Nota','Status','Responsável','Data'].map(h => (
                    <th key={h} className={`px-5 py-3.5 text-left text-[10px] tracking-[0.10em] uppercase font-semibold ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((row, i) => (
                  <tr key={row.id} className={`border-b transition-colors ${isDark
                    ? `border-[#1a1a2a] hover:bg-[#15151f] ${i%2===0?'bg-[#101018]':'bg-[#0d0d14]'}`
                    : `border-gray-100 hover:bg-gray-50 ${i%2===0?'bg-white':'bg-gray-50/50'}`}`}>
                    <td className="px-5 py-4">
                      <p className={`text-sm font-semibold ${isDark?'text-gray-200':'text-gray-800'}`}>{row.client}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{row.project}</p>
                    </td>
                    <td className="px-5 py-4"><StarRating value={row.nota} /></td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_BADGE[row.statusColor]}`}>{row.status}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#6c5ce7] to-[#a29bfe] flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0">
                          {row.responsible.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <span className={`text-sm ${isDark?'text-gray-300':'text-gray-700'}`}>{row.responsible}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-500">{row.date}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={5} className="px-5 py-10 text-center text-sm text-gray-500">Nenhum feedback encontrado com os filtros atuais.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* KANBAN */}
        {view === 'kanban' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label:'Em Andamento', color:'blue',  cards: filtered.filter(f=>f.statusColor==='blue')  },
              { label:'Crítico',      color:'red',   cards: filtered.filter(f=>f.statusColor==='red')   },
              { label:'Resolvido',    color:'green', cards: filtered.filter(f=>f.statusColor==='green') },
            ].map(col => (
              <div key={col.label} className={`rounded-2xl border p-4 ${isDark ? 'bg-[#101018] border-[#1e1e2e]' : 'bg-gray-50 border-gray-200'}`}>
                <div className="flex items-center gap-2 mb-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_BADGE[col.color]}`}>{col.label}</span>
                  <span className="text-xs text-gray-600 ml-auto">{col.cards.length}</span>
                </div>
                <div className="space-y-3">
                  {col.cards.map(c => (
                    <div key={c.id} className={`rounded-xl border p-4 hover:border-[#6c5ce7]/40 transition-all ${isDark ? 'bg-[#13131f] border-[#2a2a40]' : 'bg-white border-gray-200'}`}>
                      <p className={`text-sm font-semibold ${isDark?'text-gray-200':'text-gray-800'}`}>{c.client}</p>
                      <p className="text-xs text-gray-500 mt-0.5 mb-3">{c.project}</p>
                      <StarRating value={c.nota} />
                      <div className={`flex items-center justify-between mt-3 pt-3 border-t ${isDark?'border-[#1e1e2e]':'border-gray-100'}`}>
                        <span className="text-xs text-gray-500">{c.responsible}</span>
                        <span className="text-xs text-gray-500">{c.date}</span>
                      </div>
                    </div>
                  ))}
                  {col.cards.length === 0 && <p className="text-xs text-gray-500 text-center py-4">Sem registros</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
