import React, { useState } from 'react';
import { Pencil, Trash2, X, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { USUARIOS } from '../data/mockData';

export default function Users() {
  const { isDark } = useTheme();
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);

  return (
    <div className="flex-1 px-8 py-8">
      {/* page header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h1 className={`text-2xl font-extrabold mb-0.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>Gestão de Usuários</h1>
          <p className="text-sm text-gray-500">Controle quem pode acessar e gerenciar os feedbacks</p>
        </div>
        <button
          onClick={() => setIsUserModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6c5ce7] hover:bg-[#7d6ff5] text-white text-sm font-bold shadow-[0_0_20px_rgba(108,92,231,0.30)] hover:shadow-[0_0_28px_rgba(108,92,231,0.50)] transition-all active:scale-[0.98]"
        >
          + Novo Usuário
        </button>
      </div>

      {/* users table */}
      <div className={`rounded-2xl border overflow-hidden ${isDark ? 'border-[#1e1e2e]' : 'border-gray-200'}`}>
        <table className="w-full">
          <thead>
            <tr className={`border-b ${isDark ? 'border-[#1e1e2e] bg-[#0f0f1a]' : 'border-gray-200 bg-gray-50'}`}>
              {['Nome', 'E-mail', 'Função', 'Status', 'Ações'].map(h => (
                <th key={h} className={`px-5 py-3.5 text-left text-[10px] tracking-[0.10em] uppercase font-semibold ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {USUARIOS.map((row, i) => (
              <tr key={row.id} className={`border-b transition-colors ${isDark
                ? `border-[#1a1a2a] hover:bg-[#15151f] ${i % 2 === 0 ? 'bg-[#101018]' : 'bg-[#0d0d14]'}`
                : `border-gray-100 hover:bg-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}`}>
                <td className={`px-5 py-4 text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{row.nome}</td>
                <td className={`px-5 py-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{row.email}</td>
                <td className="px-5 py-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${row.funcao === 'Admin' ? 'bg-[#6c5ce7]/10 text-[#a29bfe] border-[#6c5ce7]/30' : 'bg-blue-500/10 text-blue-400 border-blue-500/30'}`}>
                    {row.funcao}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]" />
                    <span className={`text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{row.status}</span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 text-gray-500 hover:text-[#a29bfe] hover:bg-[#6c5ce7]/10 rounded-lg transition-all"><Pencil size={15} /></button>
                    <button className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* modal overlay */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm" onClick={(e) => { if (e.target === e.currentTarget) setIsUserModalOpen(false); }}>
          <div className={`w-full max-w-lg border rounded-2xl overflow-hidden animate-[fadeIn_0.15s_ease-out] ${isDark ? 'bg-[#13131f] border-[#2a2a40]' : 'bg-white border-gray-200 shadow-xl'}`}>
            <div className={`px-6 py-5 border-b flex items-center justify-between ${isDark ? 'border-[#1e1e2e] bg-[#0f0f1a]' : 'border-gray-200 bg-gray-50'}`}>
              <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Novo Usuário</h2>
              <button onClick={() => setIsUserModalOpen(false)} className={`p-1.5 rounded-lg transition-all ${isDark ? 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]' : 'text-gray-400 hover:text-gray-700 hover:bg-gray-100'}`}>
                <X size={16} />
              </button>
            </div>
            <form className="p-6 space-y-4" onSubmit={e => e.preventDefault()}>
              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Nome Completo</label>
                <input type="text" className={`w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6c5ce7]/50 transition-all ${isDark ? 'bg-[#1a1a2e] border border-[#2a2a40] text-white' : 'bg-gray-50 border border-gray-300 text-gray-800'}`} placeholder="Ex: João Silva" />
              </div>
              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>E-mail Corporativo</label>
                <input type="email" className={`w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6c5ce7]/50 transition-all ${isDark ? 'bg-[#1a1a2e] border border-[#2a2a40] text-white' : 'bg-gray-50 border border-gray-300 text-gray-800'}`} placeholder="Ex: joao.silva@empresa.com" />
              </div>
              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Senha</label>
                <input type="password" className={`w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6c5ce7]/50 transition-all ${isDark ? 'bg-[#1a1a2e] border border-[#2a2a40] text-white' : 'bg-gray-50 border border-gray-300 text-gray-800'}`} placeholder="••••••••" />
              </div>
              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Função</label>
                <div className="relative">
                  <select className={`appearance-none w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#6c5ce7]/50 transition-all ${isDark ? 'bg-[#1a1a2e] border border-[#2a2a40] text-white' : 'bg-gray-50 border border-gray-300 text-gray-800'}`}>
                    <option>Admin</option>
                    <option>Líder</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                </div>
              </div>
              <button className="mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#6c5ce7] hover:bg-[#7d6ff5] text-white text-sm font-bold shadow-[0_0_20px_rgba(108,92,231,0.30)] hover:shadow-[0_0_28px_rgba(108,92,231,0.50)] transition-all active:scale-[0.98]">
                Cadastrar Usuário
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
