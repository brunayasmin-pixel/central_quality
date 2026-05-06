import React, { useState } from 'react';
import { Table2, Kanban, X, CalendarClock, MessageCircle, PlusCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { StarRating } from '../components/common/RatingStars';
import { RECURRENCES, STATUS_DOT } from '../data/mockData';

// ─── History Card ─────────────────────────────────────────────────────────────

function HistoryCard({ item, isDark }) {
  return (
    <div className={`rounded-xl border p-4 space-y-3 transition-all ${isDark ? 'bg-[#0d0d14] border-[#2a2a40] hover:border-[#3a3a55]' : 'bg-gray-50 border-gray-200 hover:border-gray-300'}`}>
      <div className="flex items-center gap-1.5">
        <CalendarClock size={12} className="text-gray-500" />
        <span className="text-[11px] text-gray-500">{item.date}</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#6c5ce7] to-[#a29bfe] flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">
            {item.evaluator.split(' ').map(n => n[0]).join('').toUpperCase()}
          </div>
          <span className={`text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{item.evaluator}</span>
        </div>
        <StarRating value={item.nota} />
      </div>
      {item.comment && (<>
        <div className={`h-px ${isDark ? 'bg-[#1e1e2e]' : 'bg-gray-200'}`} />
        <div className="flex items-start gap-2">
          <MessageCircle size={12} className="text-gray-500 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-gray-500 italic leading-relaxed">"{item.comment}"</p>
        </div>
      </>)}
    </div>
  );
}

// ─── Detail Card (Modal) ──────────────────────────────────────────────────────

function RecurrenceDetailCard({ item, onClose, onNavigate, isDark }) {
  return (
    <div className={`w-full rounded-2xl border overflow-hidden ${isDark ? 'border-[#2a2a40] bg-[#13131f]' : 'border-gray-200 bg-white'}`}>
      <div className="px-6 pt-6 pb-5">
        <div className="flex items-start justify-between">
          <div>
            <h2 className={`text-2xl font-extrabold leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.client}</h2>
            <p className="text-sm text-gray-500 mt-0.5">{item.project}</p>
          </div>
          <button onClick={onClose} className={`p-2 rounded-xl border transition-all ${isDark ? 'bg-[#0f0f1a] border-[#2a2a40] text-gray-500 hover:text-gray-200 hover:border-[#3a3a55]' : 'bg-gray-50 border-gray-200 text-gray-400 hover:text-gray-700 hover:border-gray-300'}`}>
            <X size={15} />
          </button>
        </div>
        <div className={`mt-5 h-px bg-gradient-to-r ${isDark ? 'from-[#2a2a40] via-[#6c5ce7]/15 to-transparent' : 'from-gray-200 via-[#6c5ce7]/15 to-transparent'}`} />
      </div>
      <div className="px-6 pb-5 grid grid-cols-2 gap-4">
        <div className={`rounded-xl border px-4 py-3 ${isDark ? 'bg-[#0f0f1a] border-[#2a2a40]' : 'bg-gray-50 border-gray-200'}`}>
          <p className="text-[9px] tracking-[0.14em] uppercase font-semibold text-gray-500 mb-1">Ponto Focal</p>
          <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.focalPoint}</p>
        </div>
        <div className={`rounded-xl border px-4 py-3 ${isDark ? 'bg-[#0f0f1a] border-[#2a2a40]' : 'bg-gray-50 border-gray-200'}`}>
          <p className="text-[9px] tracking-[0.14em] uppercase font-semibold text-gray-500 mb-1">Próximo Venc.</p>
          <p className="text-sm font-bold text-purple-400">{item.nextDue}</p>
        </div>
      </div>
      <div className="px-6 pb-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] tracking-[0.14em] uppercase font-semibold text-gray-500">Histórico de Avaliações</span>
          <span className="text-[10px] tracking-[0.10em] uppercase font-semibold text-[#6c5ce7]">{item.history.length} Registros</span>
        </div>
        <div className="space-y-3">
          {item.history.length > 0
            ? item.history.map(h => <HistoryCard key={h.id} item={h} isDark={isDark} />)
            : (<div className={`py-8 text-center text-xs border border-dashed rounded-xl ${isDark ? 'text-gray-700 border-[#2a2a40]' : 'text-gray-400 border-gray-300'}`}>Nenhum feedback registrado ainda.</div>)}
        </div>
        <button onClick={() => onNavigate('novo-feedback')} className="mt-2 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#6c5ce7] hover:bg-[#7d6ff5] text-white text-sm font-bold shadow-[0_0_20px_rgba(108,92,231,0.30)] hover:shadow-[0_0_28px_rgba(108,92,231,0.50)] border border-[#7d6ff5]/40 transition-all duration-200 active:scale-[0.98]">
          + Registrar Feedback do Mês
        </button>
      </div>
    </div>
  );
}

// ─── Kanban Card for Recurrences ──────────────────────────────────────────────

function RecurrenceKanbanCard({ row, onClick, isDark }) {
  return (
    <div onClick={onClick} className={`rounded-xl border p-4 cursor-pointer hover:border-[#6c5ce7]/40 transition-all ${isDark ? 'bg-[#13131f] border-[#2a2a40]' : 'bg-white border-gray-200 shadow-sm'}`}>
      <div className="flex items-center justify-between mb-2">
        <p className={`text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{row.client}</p>
        <span className={`inline-block w-2.5 h-2.5 rounded-full ${STATUS_DOT[row.statusDot]}`} />
      </div>
      <p className="text-xs text-gray-500 mb-3">{row.project}</p>
      <div className={`flex items-center justify-between text-xs pt-3 border-t ${isDark ? 'border-[#1e1e2e]' : 'border-gray-100'}`}>
        <span className={`px-2 py-0.5 rounded-full ${isDark ? 'bg-[#1a1a2e] border border-[#2a2a40] text-gray-400' : 'bg-gray-100 border border-gray-200 text-gray-500'}`}>{row.frequency}</span>
        <span className="text-gray-500">{row.nextDue}</span>
      </div>
    </div>
  );
}

// ─── Recorrências View (Item 2 — Kanban toggle) ─────────────────────────────

export default function Recurrences({ onNavigate }) {
  const { isDark } = useTheme();
  const [selectedRecurrence, setSelectedRecurrence] = useState(null);
  const [viewMode, setViewMode] = useState('table');

  return (
    <div className="flex-1 px-8 py-8">
      {/* page header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h1 className={`text-2xl font-extrabold mb-0.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>Projetos Recorrentes</h1>
          <p className="text-sm text-gray-500">Acompanhe os feedbacks periódicos de sustentação</p>
        </div>
        <div className={`flex items-center gap-1 p-1 rounded-xl border flex-shrink-0 ${isDark ? 'bg-[#101018] border-[#1e1e2e]' : 'bg-gray-100 border-gray-200'}`}>
          <button onClick={() => setViewMode('table')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${viewMode === 'table' ? 'bg-[#6c5ce7] text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}>
            <Table2 size={13} /> Tabela
          </button>
          <button onClick={() => setViewMode('kanban')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${viewMode === 'kanban' ? 'bg-[#6c5ce7] text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}>
            <Kanban size={13} /> Kanban
          </button>
        </div>
      </div>

      {/* TABLE view */}
      {viewMode === 'table' && (
        <div className={`rounded-2xl border overflow-hidden ${isDark ? 'border-[#1e1e2e]' : 'border-gray-200'}`}>
          <table className="w-full">
            <thead>
              <tr className={`border-b ${isDark ? 'border-[#1e1e2e] bg-[#0f0f1a]' : 'border-gray-200 bg-gray-50'}`}>
                {['Cliente / Projeto','Frequência','Último Feedback','Próximo Vencimento','Status','Ação'].map(h => (
                  <th key={h} className={`px-5 py-3.5 text-left text-[10px] tracking-[0.10em] uppercase font-semibold ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RECURRENCES.map((row, i) => (
                <tr key={row.id} className={`border-b transition-colors ${isDark
                  ? `border-[#1a1a2a] hover:bg-[#15151f] ${i%2===0?'bg-[#101018]':'bg-[#0d0d14]'}`
                  : `border-gray-100 hover:bg-gray-50 ${i%2===0?'bg-white':'bg-gray-50/50'}`}`}>
                  <td className="px-5 py-4">
                    <p className={`text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{row.client}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{row.project}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full ${isDark ? 'bg-[#1a1a2e] border border-[#2a2a40] text-gray-400' : 'bg-gray-100 border border-gray-200 text-gray-500'}`}>{row.frequency}</span>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-500">{row.lastFeedback}</td>
                  <td className={`px-5 py-4 text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{row.nextDue}</td>
                  <td className="px-5 py-4"><span className={`inline-block w-2.5 h-2.5 rounded-full ${STATUS_DOT[row.statusDot]}`} /></td>
                  <td className="px-5 py-4">
                    <button onClick={() => setSelectedRecurrence(row)} className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-150 ${isDark ? 'border-[#2a2a40] text-gray-400 hover:text-[#a29bfe] hover:border-[#6c5ce7]/50 hover:bg-[#6c5ce7]/10' : 'border-gray-200 text-gray-500 hover:text-[#6c5ce7] hover:border-[#6c5ce7]/50 hover:bg-[#6c5ce7]/5'}`}>
                      Ver
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* KANBAN view — Item 2 */}
      {viewMode === 'kanban' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Próximo do Vencimento', dotKey: 'orange', cards: RECURRENCES.filter(r => r.statusDot === 'orange') },
            { label: 'Em dia', dotKey: 'green', cards: RECURRENCES.filter(r => r.statusDot === 'green') },
          ].map(col => (
            <div key={col.label} className={`rounded-2xl border p-4 ${isDark ? 'bg-[#101018] border-[#1e1e2e]' : 'bg-gray-50 border-gray-200'}`}>
              <div className="flex items-center gap-2 mb-4">
                <span className={`inline-block w-2.5 h-2.5 rounded-full ${STATUS_DOT[col.dotKey]}`} />
                <span className={`text-xs font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{col.label}</span>
                <span className="text-xs text-gray-500 ml-auto">{col.cards.length}</span>
              </div>
              <div className="space-y-3">
                {col.cards.map(r => (
                  <RecurrenceKanbanCard key={r.id} row={r} onClick={() => setSelectedRecurrence(r)} isDark={isDark} />
                ))}
                {col.cards.length === 0 && <p className="text-xs text-gray-500 text-center py-4">Sem registros</p>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* modal overlay */}
      {selectedRecurrence && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm" onClick={(e) => { if (e.target === e.currentTarget) setSelectedRecurrence(null); }}>
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl">
            <RecurrenceDetailCard item={selectedRecurrence} onClose={() => setSelectedRecurrence(null)} onNavigate={onNavigate} isDark={isDark} />
          </div>
        </div>
      )}
    </div>
  );
}
