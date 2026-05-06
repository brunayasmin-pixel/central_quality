import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function Login({ onLogin }) {
  return (
    <div className="min-h-screen bg-[#0d0d14] flex flex-col items-center justify-center p-6 text-gray-200 font-sans">
      <div className="w-full max-w-md bg-[#13131f] border border-[#2a2a40] rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#6c5ce7] blur-[120px] rounded-full opacity-20 pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-[#00b894] blur-[120px] rounded-full opacity-10 pointer-events-none"></div>

        <div className="flex flex-col items-center mb-8 relative z-10">
          <div className="p-3 bg-[#6c5ce7]/15 border border-[#6c5ce7]/30 rounded-2xl mb-4 shadow-[0_0_15px_rgba(108,92,231,0.2)]">
            <MessageSquare size={32} className="text-[#a29bfe]" />
          </div>
          <h1 className="text-2xl font-extrabold text-white text-center tracking-tight mb-1">
            Central de Feedbacks
          </h1>
          <p className="text-sm text-gray-500 text-center font-medium">Faça login para continuar</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-5 relative z-10">
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">E-mail</label>
            <input
              type="email"
              required
              placeholder="exemplo@empresa.com"
              className="w-full bg-[#0f0f1a] border border-[#2a2a40] rounded-xl text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-[#6c5ce7]/70 focus:ring-1 focus:ring-[#6c5ce7]/20 px-4 py-3 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">Senha</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full bg-[#0f0f1a] border border-[#2a2a40] rounded-xl text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-[#6c5ce7]/70 focus:ring-1 focus:ring-[#6c5ce7]/20 px-4 py-3 transition-all"
            />
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center py-3.5 rounded-xl text-sm font-bold bg-[#6c5ce7] hover:bg-[#7d6ff5] text-white shadow-[0_0_20px_rgba(108,92,231,0.3)] hover:shadow-[0_0_28px_rgba(108,92,231,0.5)] border border-[#7d6ff5]/40 transition-all duration-200 active:scale-[0.98] mt-2"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
