import React, { useState } from 'react';
import { Star, ChevronDown, FileText, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { StarPicker } from '../components/common/RatingStars';

const inp = (d) => d
  ? 'w-full bg-[#0f0f1a] border border-[#2a2a40] rounded-xl text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-[#6c5ce7]/70 focus:ring-1 focus:ring-[#6c5ce7]/20 transition px-3.5 py-2.5'
  : 'w-full bg-white border border-gray-300 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#6c5ce7]/70 focus:ring-1 focus:ring-[#6c5ce7]/20 transition px-3.5 py-2.5';

function Lbl({ children, req, isDark }) {
  return (
    <label className={`block text-xs font-semibold mb-1.5 tracking-wide ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
      {children}{req && <span className="text-[#a29bfe] ml-0.5">*</span>}
    </label>
  );
}

function FInput({ label, required, name, value, onChange, isDark, ...p }) {
  return (<div><Lbl req={required} isDark={isDark}>{label}</Lbl>
    <input name={name} value={value} onChange={onChange} className={inp(isDark)} {...p} /></div>);
}

function FSelect({ label, required, name, value, onChange, options = [], placeholder, isDark }) {
  return (<div><Lbl req={required} isDark={isDark}>{label}</Lbl>
    <div className="relative">
      <select name={name} value={value} onChange={onChange} className={`${inp(isDark)} appearance-none pr-9 cursor-pointer`}>
        <option value="">{placeholder}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
    </div></div>);
}

function SectionHdr({ icon: Icon, title, isDark }) {
  return (<div className="mb-5"><div className="flex items-center gap-2 mb-3">
    <div className="p-1.5 rounded-lg bg-[#6c5ce7]/10 border border-[#6c5ce7]/20"><Icon size={14} className="text-[#a29bfe]" /></div>
    <span className={`text-[10px] font-bold tracking-[0.16em] uppercase ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{title}</span>
  </div><div className={`h-px bg-gradient-to-r ${isDark ? 'from-[#2a2a40] via-[#6c5ce7]/20 to-transparent' : 'from-gray-200 via-[#6c5ce7]/20 to-transparent'}`} /></div>);
}

const INIT = { tipoRegistro:'', cliente:'', projeto:'', pontoFocal:'', email:'', whatsapp:'', liderResponsavel:'', comentario:'', nota:0 };

export default function NewFeedback() {
  const { isDark } = useTheme();
  const [fd, setFd] = useState(INIT);
  const [ok, setOk] = useState(false);

  const ch = (e) => { const {name,value}=e.target; setFd(p=>({...p,[name]:value})); };
  const sr = (nota) => setFd(p=>({...p, nota}));

  function submit(e) {
    e.preventDefault();
    console.log('📋 Feedback data captured:', fd);
    setOk(true);
    setTimeout(() => { setOk(false); setFd(INIT); }, 3000);
  }

  return (
    <div className="flex-1 px-8 py-8">
      <div className="mb-6">
        <h1 className={`text-2xl font-extrabold mb-1 ${isDark?'text-white':'text-gray-900'}`}>Registrar Feedback</h1>
        <p className="text-sm text-gray-500">Preencha os dados abaixo para registrar uma nova avaliação de cliente.</p>
      </div>

      {ok && (<div className="flex items-center gap-3 mb-6 px-5 py-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium animate-pulse">
        <CheckCircle2 size={18} />Feedback registrado com sucesso!</div>)}

      <form onSubmit={submit}>
        <div className={`rounded-2xl border p-7 space-y-7 ${isDark?'border-[#1e1e2e] bg-[#13131f]':'border-gray-200 bg-white shadow-sm'}`}>
          <div>
            <SectionHdr icon={FileText} title="Dados do Cliente" isDark={isDark} />
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FSelect label="Tipo de Registro" required name="tipoRegistro" value={fd.tipoRegistro} onChange={ch} placeholder="Projeto Fechado" options={['Projeto Fechado','Contrato Recorrente','Suporte Avulso','Consultoria']} isDark={isDark} />
                <FInput label="Cliente" required name="cliente" value={fd.cliente} onChange={ch} placeholder="Ex: Nexus Telecom" isDark={isDark} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FInput label="Projeto" required name="projeto" value={fd.projeto} onChange={ch} placeholder="Ex: Migração Cloud AWS" isDark={isDark} />
                <FInput label="Nome do Ponto Focal" name="pontoFocal" value={fd.pontoFocal} onChange={ch} placeholder="Ex: João Silva" isDark={isDark} />
              </div>
              <FInput label="E-mail" type="email" name="email" value={fd.email} onChange={ch} placeholder="Ex: contato@email.com" isDark={isDark} />
              <FInput label="WhatsApp (Para liberar envio no card)" type="tel" name="whatsapp" value={fd.whatsapp} onChange={ch} placeholder="Ex: (11) 99999-9999" isDark={isDark} />
              <FSelect label="Atribuir Líder Responsável" name="liderResponsavel" value={fd.liderResponsavel} onChange={ch} placeholder="— Selecionar —" options={['Carlos Mendes','Ana Lima','Rafael Torres','Beatriz Souza']} isDark={isDark} />
              <div>
                <Lbl isDark={isDark}>Comentário do Cliente</Lbl>
                <textarea name="comentario" value={fd.comentario} onChange={ch} rows={5} placeholder="Descreva o feedback recebido do cliente com o máximo de detalhes..." className={`${inp(isDark)} resize-none leading-relaxed`} />
              </div>
            </div>
          </div>

          <div>
            <SectionHdr icon={Star} title="Avaliação" isDark={isDark} />
            <div className={`rounded-xl border p-5 ${isDark?'border-[#2a2a40] bg-[#0f0f1a]':'border-gray-200 bg-gray-50'}`}>
              <p className={`text-xs font-semibold mb-1 tracking-wide ${isDark?'text-gray-400':'text-gray-600'}`}>
                Avaliação (Nota do Cliente)<span className="text-[#a29bfe] ml-0.5">*</span>
              </p>
              <p className={`text-xs mb-4 ${isDark?'text-gray-600':'text-gray-400'}`}>Clique nas estrelas para registrar a nota recebida.</p>
              <StarPicker value={fd.nota} onChange={sr} />
              {fd.nota > 0 && (<p className="mt-3 text-xs text-gray-500">
                {fd.nota <= 2 ? '⚠️ Nota crítica — será marcada para ação imediata.' : fd.nota === 3 ? '🟡 Nota mediana — monitorar evolução.' : '✅ Boa avaliação — manter o padrão.'}
              </p>)}
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button type="button" onClick={()=>setFd(INIT)} className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all border ${isDark?'text-gray-500 hover:text-gray-300 border-[#2a2a40] hover:border-[#3a3a55] bg-transparent':'text-gray-500 hover:text-gray-700 border-gray-300 hover:border-gray-400 bg-transparent'}`}>Cancelar</button>
          <button type="submit" className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#6c5ce7] hover:bg-[#7d6ff5] text-white shadow-[0_0_20px_rgba(108,92,231,0.35)] hover:shadow-[0_0_28px_rgba(108,92,231,0.55)] border border-[#7d6ff5]/40 transition-all duration-200 active:scale-95">
            <CheckCircle2 size={16} />Registrar Feedback
          </button>
        </div>
      </form>
    </div>
  );
}
