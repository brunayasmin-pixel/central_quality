import React, { useState } from 'react';
import {
  MessageSquare,
  LayoutDashboard,
  PlusCircle,
  RefreshCcw,
  Users,
  LogOut,
  Sun,
  Star,
  Table2,
  Kanban,
  Search,
  ChevronDown,
  CalendarDays,
  X,
  UserCircle2,
  TrendingUp,
  AlertTriangle,
  Clock,
  Construction,
  FileText,
  CheckCircle2,
  CalendarClock,
  MessageCircle,
  Pencil,
  Trash2,
} from 'lucide-react';

// ─── helpers ─────────────────────────────────────────────────────────────────

const today = new Date();
const weekdays = [
  'domingo', 'segunda-feira', 'terça-feira', 'quarta-feira',
  'quinta-feira', 'sexta-feira', 'sábado',
];
const months = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];
const dateLabel = `${weekdays[today.getDay()]}, ${today.getDate()} de ${months[today.getMonth()]} de ${today.getFullYear()}`;
const hour = today.getHours();
const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';

// ─── mock data ────────────────────────────────────────────────────────────────

const FEEDBACKS = [
  {
    id: 1,
    client: 'Grupo Vortex',
    project: 'Migração Cloud AWS',
    nota: 2,
    status: 'Em Andamento',
    statusColor: 'blue',
    responsible: 'Carlos Mendes',
    date: '14/04/2026',
  },
  {
    id: 2,
    client: 'TechBR Solutions',
    project: 'ERP Integração',
    nota: 1,
    status: 'Crítico',
    statusColor: 'red',
    responsible: 'Ana Lima',
    date: '15/04/2026',
  },
  {
    id: 3,
    client: 'Nexus Telecom',
    project: 'NOC 24h Support',
    nota: 4,
    status: 'Resolvido',
    statusColor: 'green',
    responsible: 'Rafael Torres',
    date: '16/04/2026',
  },
];

const STATUS_BADGE = {
  blue: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
  red: 'bg-red-500/15  text-red-400  border border-red-500/30',
  green: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
};

const NAV_SECTIONS = [
  {
    title: 'Principal',
    items: [
      { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'novo-feedback', icon: PlusCircle, label: 'Novo Feedback' },
    ],
  },
  {
    title: 'Sustentação',
    items: [
      { id: 'recorrencias', icon: RefreshCcw, label: 'Recorrências' },
    ],
  },
  {
    title: 'Configurações',
    items: [
      { id: 'usuarios', icon: Users, label: 'Usuários' },
    ],
  },
];

const PAGE_TITLES = {
  'dashboard': 'Dashboard',
  'novo-feedback': 'Novo Feedback',
  'recorrencias': 'Recorrências',
  'usuarios': 'Usuários',
};

// ─── shared primitives ────────────────────────────────────────────────────────

function StarRating({ value, max = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < value ? 'fill-amber-400 text-amber-400' : 'text-gray-600'}
        />
      ))}
    </div>
  );
}

function NavSection({ title, children }) {
  return (
    <div className="mb-6">
      <p className="px-3 mb-2 text-[10px] font-semibold tracking-[0.12em] text-gray-500 uppercase">
        {title}
      </p>
      <ul className="space-y-1">{children}</ul>
    </div>
  );
}

function NavItem({ icon: Icon, label, active, onClick }) {
  return (
    <li>
      <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
          ${active
            ? 'bg-[#00b894]/15 text-[#00b894] border border-[#00b894]/25 shadow-[0_0_12px_rgba(0,184,148,0.12)]'
            : 'text-gray-400 hover:bg-[#1e1e30] hover:text-gray-200 border border-transparent'
          }`}
      >
        <Icon size={17} className={active ? 'text-[#00b894]' : ''} />
        {label}
      </button>
    </li>
  );
}

function KpiCard({ title, value, valueColor, subtitle, icon: Icon, iconColor, tint }) {
  return (
    <div
      className={`relative rounded-2xl border border-[#2a2a40] p-5 flex flex-col gap-3 overflow-hidden
        transition-all duration-300 hover:border-[#3a3a55] hover:shadow-lg
        ${tint ? 'bg-[#1f1016]' : 'bg-[#13131f]'}`}
    >
      <div className={`absolute inset-x-0 top-0 h-px ${tint
        ? 'bg-gradient-to-r from-transparent via-red-500/40 to-transparent'
        : 'bg-gradient-to-r from-transparent via-[#6c5ce7]/20 to-transparent'}`}
      />
      <div className="flex items-center justify-between">
        <span className="text-[10px] tracking-[0.12em] font-semibold uppercase text-gray-500">{title}</span>
        <div className={`p-2 rounded-lg bg-[#1a1a2e] ${iconColor}`}>
          <Icon size={15} />
        </div>
      </div>
      <div className={`text-4xl font-extrabold leading-none tracking-tight ${valueColor}`}>{value}</div>
      <p className="text-xs text-gray-500">{subtitle}</p>
    </div>
  );
}

function FilterSelect({ placeholder, options = [] }) {
  return (
    <div className="relative flex-1 min-w-[140px]">
      <select className="w-full appearance-none bg-[#1a1a2e] border border-[#2a2a40] rounded-xl
                         text-sm text-gray-400 focus:outline-none focus:border-[#6c5ce7]/60
                         transition px-3 py-2.5 pr-8 cursor-pointer">
        <option value="">{placeholder}</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
    </div>
  );
}

// ─── Form shared atoms ────────────────────────────────────────────────────────

const inputBase =
  'w-full bg-[#0f0f1a] border border-[#2a2a40] rounded-xl text-sm text-gray-200 ' +
  'placeholder:text-gray-600 focus:outline-none focus:border-[#6c5ce7]/70 focus:ring-1 ' +
  'focus:ring-[#6c5ce7]/20 transition px-3.5 py-2.5';

function Label({ children, required }) {
  return (
    <label className="block text-xs font-semibold text-gray-400 mb-1.5 tracking-wide">
      {children}
      {required && <span className="text-[#a29bfe] ml-0.5">*</span>}
    </label>
  );
}

function FormInput({ label, required, ...props }) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <input className={inputBase} {...props} />
    </div>
  );
}

function FormSelect({ label, required, options = [], placeholder }) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <div className="relative">
        <select className={`${inputBase} appearance-none pr-9 cursor-pointer`}>
          <option value="">{placeholder}</option>
          {options.map(o => <option key={o}>{o}</option>)}
        </select>
        <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
      </div>
    </div>
  );
}

function FormSectionHeader({ icon: Icon, title }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-3">
        <div className="p-1.5 rounded-lg bg-[#6c5ce7]/10 border border-[#6c5ce7]/20">
          <Icon size={14} className="text-[#a29bfe]" />
        </div>
        <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-gray-400">
          {title}
        </span>
      </div>
      <div className="h-px bg-gradient-to-r from-[#2a2a40] via-[#6c5ce7]/20 to-transparent" />
    </div>
  );
}

// ─── Interactive star rating for the form ────────────────────────────────────

function StarPicker({ value, onChange }) {
  const [hovered, setHovered] = useState(null);
  const displayed = hovered ?? value;

  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < displayed;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onChange(i + 1)}
            onMouseEnter={() => setHovered(i + 1)}
            onMouseLeave={() => setHovered(null)}
            className="transition-transform duration-100 hover:scale-110 focus:outline-none"
            aria-label={`Nota ${i + 1}`}
          >
            <Star
              size={30}
              className={`transition-colors duration-150 ${filled
                ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.5)]'
                : 'text-gray-600 hover:text-amber-400/50'
                }`}
            />
          </button>
        );
      })}
      {value > 0 && (
        <span className="ml-2 text-sm font-semibold text-amber-400">
          {value}/5
        </span>
      )}
    </div>
  );
}

// ─── Novo Feedback Form ───────────────────────────────────────────────────────

function NovoFeedbackView() {
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <div className="flex-1 px-8 py-8">
      {/* page heading */}
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-white mb-1">Registrar Feedback</h1>
        <p className="text-sm text-gray-500">
          Preencha os dados abaixo para registrar uma nova avaliação de cliente.
        </p>
      </div>

      {/* success toast */}
      {submitted && (
        <div className="flex items-center gap-3 mb-6 px-5 py-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium animate-pulse">
          <CheckCircle2 size={18} />
          Feedback registrado com sucesso!
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* ── card ── */}
        <div className="rounded-2xl border border-[#1e1e2e] bg-[#13131f] p-7 space-y-7">

          {/* ── Section: Dados do Cliente ── */}
          <div>
            <FormSectionHeader icon={FileText} title="Dados do Cliente" />

            <div className="space-y-5">
              {/* Row 1 — 2 cols */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FormSelect
                  label="Tipo de Registro"
                  required
                  placeholder="Projeto Fechado"
                  options={['Projeto Fechado', 'Contrato Recorrente', 'Suporte Avulso', 'Consultoria']}
                />
                <FormInput label="Cliente" required placeholder="Ex: Nexus Telecom" />
              </div>

              {/* Row 2 — 2 cols */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FormInput label="Projeto" required placeholder="Ex: Migração Cloud AWS" />
                <FormInput label="Nome do Ponto Focal" placeholder="Ex: João Silva" />
              </div>

              {/* Row 3 — full */}
              <FormInput
                label="E-mail"
                type="email"
                placeholder="Ex: contato@email.com"
              />

              {/* Row 4 — full */}
              <FormInput
                label="WhatsApp (Para liberar envio no card)"
                type="tel"
                placeholder="Ex: (11) 99999-9999"
              />

              {/* Row 5 — full */}
              <FormSelect
                label="Atribuir Líder Responsável"
                placeholder="— Selecionar —"
                options={['Carlos Mendes', 'Ana Lima', 'Rafael Torres', 'Beatriz Souza']}
              />

              {/* Row 6 — textarea */}
              <div>
                <Label>Comentário do Cliente</Label>
                <textarea
                  rows={5}
                  placeholder="Descreva o feedback recebido do cliente com o máximo de detalhes..."
                  className={`${inputBase} resize-none leading-relaxed`}
                />
              </div>
            </div>
          </div>

          {/* ── Section: Avaliação ── */}
          <div>
            <FormSectionHeader icon={Star} title="Avaliação" />

            <div className="rounded-xl border border-[#2a2a40] bg-[#0f0f1a] p-5">
              <p className="text-xs font-semibold text-gray-400 mb-1 tracking-wide">
                Avaliação (Nota do Cliente)
                <span className="text-[#a29bfe] ml-0.5">*</span>
              </p>
              <p className="text-xs text-gray-600 mb-4">
                Clique nas estrelas para registrar a nota recebida.
              </p>
              <StarPicker value={rating} onChange={setRating} />

              {/* rating label hint */}
              {rating > 0 && (
                <p className="mt-3 text-xs text-gray-500">
                  {rating <= 2
                    ? '⚠️ Nota crítica — será marcada para ação imediata.'
                    : rating === 3
                      ? '🟡 Nota mediana — monitorar evolução.'
                      : '✅ Boa avaliação — manter o padrão.'}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ── Submit ── */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-gray-500
                       hover:text-gray-300 border border-[#2a2a40] hover:border-[#3a3a55]
                       bg-transparent transition-all"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold
                       bg-[#6c5ce7] hover:bg-[#7d6ff5] text-white
                       shadow-[0_0_20px_rgba(108,92,231,0.35)]
                       hover:shadow-[0_0_28px_rgba(108,92,231,0.55)]
                       border border-[#7d6ff5]/40 transition-all duration-200 active:scale-95"
          >
            <CheckCircle2 size={16} />
            Registrar Feedback
          </button>
        </div>
      </form>
    </div>
  );
}

// ─── Recorrências view ────────────────────────────────────────────────────────

const HISTORY_ITEMS = [
  { id: 1, date: '08/04/2026', evaluator: 'bruna', nota: 2, comment: 'aaaa' },
  { id: 2, date: '08/04/2026', evaluator: 'Mateus Menezes', nota: 3, comment: null },
];

function HistoryCard({ item }) {
  return (
    <div className="rounded-xl bg-[#0d0d14] border border-[#2a2a40] p-4 space-y-3 hover:border-[#3a3a55] transition-all">
      <div className="flex items-center gap-1.5">
        <CalendarClock size={12} className="text-gray-600" />
        <span className="text-[11px] text-gray-600">{item.date}</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#6c5ce7] to-[#a29bfe] flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">
            {item.evaluator.split(' ').map(n => n[0]).join('').toUpperCase()}
          </div>
          <span className="text-sm font-semibold text-gray-200">{item.evaluator}</span>
        </div>
        <StarRating value={item.nota} />
      </div>
      {item.comment && (
        <>
          <div className="h-px bg-[#1e1e2e]" />
          <div className="flex items-start gap-2">
            <MessageCircle size={12} className="text-gray-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-gray-500 italic leading-relaxed">"{item.comment}"</p>
          </div>
        </>
      )}
    </div>
  );
}

// ─── Recurrence mock rows ─────────────────────────────────────────────────────

const RECURRENCES = [
  {
    id: 1,
    client: 'bruna',
    project: 'bruna',
    frequency: '15 dias',
    lastFeedback: '08/04/2026',
    nextDue: '23/04/2026',
    statusDot: 'orange',
    focalPoint: 'brunaaa',
    history: HISTORY_ITEMS,
  },
  {
    id: 2,
    client: 'brunaaaaa',
    project: 'bruna',
    frequency: '30 dias',
    lastFeedback: 'Nunca',
    nextDue: '09/05/2026',
    statusDot: 'green',
    focalPoint: 'Ana Lima',
    history: [],
  },
];

const STATUS_DOT = {
  orange: 'bg-orange-400 shadow-[0_0_6px_rgba(251,146,60,0.7)]',
  green: 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]',
};

// ─── Detail card — rendered inside the Modal ──────────────────────────────────

function RecurrenceDetailCard({ item, onClose, onNavigate }) {
  return (
    <div className="w-full rounded-2xl border border-[#2a2a40] bg-[#13131f] overflow-hidden">

      {/* header */}
      <div className="px-6 pt-6 pb-5">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-white leading-tight">{item.client}</h2>
            <p className="text-sm text-gray-500 mt-0.5">{item.project}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#0f0f1a] border border-[#2a2a40] text-gray-500
                       hover:text-gray-200 hover:border-[#3a3a55] transition-all"
          >
            <X size={15} />
          </button>
        </div>
        <div className="mt-5 h-px bg-gradient-to-r from-[#2a2a40] via-[#6c5ce7]/15 to-transparent" />
      </div>

      {/* metadata */}
      <div className="px-6 pb-5 grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#0f0f1a] border border-[#2a2a40] px-4 py-3">
          <p className="text-[9px] tracking-[0.14em] uppercase font-semibold text-gray-600 mb-1">Ponto Focal</p>
          <p className="text-sm font-bold text-white">{item.focalPoint}</p>
        </div>
        <div className="rounded-xl bg-[#0f0f1a] border border-[#2a2a40] px-4 py-3">
          <p className="text-[9px] tracking-[0.14em] uppercase font-semibold text-gray-600 mb-1">Próximo Venc.</p>
          <p className="text-sm font-bold text-purple-400">{item.nextDue}</p>
        </div>
      </div>

      {/* history */}
      <div className="px-6 pb-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] tracking-[0.14em] uppercase font-semibold text-gray-500">
            Histórico de Avaliações
          </span>
          <span className="text-[10px] tracking-[0.10em] uppercase font-semibold text-[#6c5ce7]">
            {item.history.length} Registros
          </span>
        </div>

        <div className="space-y-3">
          {item.history.length > 0
            ? item.history.map(h => <HistoryCard key={h.id} item={h} />)
            : (
              <div className="py-8 text-center text-xs text-gray-700 border border-dashed border-[#2a2a40] rounded-xl">
                Nenhum feedback registrado ainda.
              </div>
            )
          }
        </div>

        <button
          onClick={() => onNavigate('novo-feedback')}
          className="mt-2 w-full flex items-center justify-center gap-2 py-3 rounded-xl
                     bg-[#6c5ce7] hover:bg-[#7d6ff5] text-white text-sm font-bold
                     shadow-[0_0_20px_rgba(108,92,231,0.30)]
                     hover:shadow-[0_0_28px_rgba(108,92,231,0.50)]
                     border border-[#7d6ff5]/40 transition-all duration-200 active:scale-[0.98]"
        >
          + Registrar Feedback do Mês
        </button>
      </div>
    </div>
  );
}

// ─── RecorrenciasView — Master table + Modal detail ───────────────────────────

function RecorrenciasView({ onNavigate }) {
  const [selectedRecurrence, setSelectedRecurrence] = useState(null);
  const [tableView, setTableView] = useState('tabela');

  return (
    <div className="flex-1 px-8 py-8">

      {/* page header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white mb-0.5">Projetos Recorrentes</h1>
          <p className="text-sm text-gray-500">Acompanhe os feedbacks periódicos de sustentação</p>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#101018] border border-[#1e1e2e] flex-shrink-0">
          <button
            onClick={() => setTableView('tabela')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
              ${tableView === 'tabela' ? 'bg-[#6c5ce7] text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Table2 size={13} /> Tabela
          </button>
          <button
            onClick={() => setTableView('kanban')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
              ${tableView === 'kanban' ? 'bg-[#6c5ce7] text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Kanban size={13} /> Kanban
          </button>
        </div>
      </div>

      {/* recurrences table */}
      <div className="rounded-2xl border border-[#1e1e2e] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1e1e2e] bg-[#0f0f1a]">
              {['Cliente / Projeto', 'Frequência', 'Último Feedback', 'Próximo Vencimento', 'Status', 'Ação'].map(h => (
                <th key={h} className="px-5 py-3.5 text-left text-[10px] tracking-[0.10em] uppercase font-semibold text-gray-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RECURRENCES.map((row, i) => (
              <tr
                key={row.id}
                className={`border-b border-[#1a1a2a] transition-colors hover:bg-[#15151f]
                  ${i % 2 === 0 ? 'bg-[#101018]' : 'bg-[#0d0d14]'}`}
              >
                <td className="px-5 py-4">
                  <p className="text-sm font-semibold text-gray-200">{row.client}</p>
                  <p className="text-xs text-gray-600 mt-0.5">{row.project}</p>
                </td>
                <td className="px-5 py-4">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#1a1a2e] border border-[#2a2a40] text-gray-400">
                    {row.frequency}
                  </span>
                </td>
                <td className="px-5 py-4 text-sm text-gray-500">{row.lastFeedback}</td>
                <td className="px-5 py-4 text-sm font-semibold text-white">{row.nextDue}</td>
                <td className="px-5 py-4">
                  <span className={`inline-block w-2.5 h-2.5 rounded-full ${STATUS_DOT[row.statusDot]}`} />
                </td>
                <td className="px-5 py-4">
                  <button
                    onClick={() => setSelectedRecurrence(row)}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-[#2a2a40]
                               text-gray-400 hover:text-[#a29bfe] hover:border-[#6c5ce7]/50
                               hover:bg-[#6c5ce7]/10 transition-all duration-150"
                  >
                    Ver
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* modal overlay */}
      {selectedRecurrence && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedRecurrence(null); }}
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl">
            <RecurrenceDetailCard
              item={selectedRecurrence}
              onClose={() => setSelectedRecurrence(null)}
              onNavigate={onNavigate}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Usuários view ───────────────────────────────────────────────────────────

const USUARIOS = [
  { id: 1, nome: 'Administrador', email: 'admin@empresa.com', funcao: 'Admin', status: 'Ativo' },
  { id: 2, nome: 'Mateus Menezes', email: 'mateus@empresa.com', funcao: 'Líder', status: 'Ativo' },
];

function UsuariosView() {
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);

  return (
    <div className="flex-1 px-8 py-8">
      {/* page header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white mb-0.5">Gestão de Usuários</h1>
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
      <div className="rounded-2xl border border-[#1e1e2e] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1e1e2e] bg-[#0f0f1a]">
              {['Nome', 'E-mail', 'Função', 'Status', 'Ações'].map(h => (
                <th key={h} className="px-5 py-3.5 text-left text-[10px] tracking-[0.10em] uppercase font-semibold text-gray-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {USUARIOS.map((row, i) => (
              <tr
                key={row.id}
                className={`border-b border-[#1a1a2a] transition-colors hover:bg-[#15151f]
                  ${i % 2 === 0 ? 'bg-[#101018]' : 'bg-[#0d0d14]'}`}
              >
                <td className="px-5 py-4 text-sm font-semibold text-gray-200">
                  {row.nome}
                </td>
                <td className="px-5 py-4 text-sm text-gray-400">
                  {row.email}
                </td>
                <td className="px-5 py-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full border ${row.funcao === 'Admin' ? 'bg-[#6c5ce7]/10 text-[#a29bfe] border-[#6c5ce7]/30' : 'bg-blue-500/10 text-blue-400 border-blue-500/30'} font-semibold`}>
                    {row.funcao}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]" />
                    <span className="text-sm font-semibold text-gray-300">{row.status}</span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 text-gray-500 hover:text-[#a29bfe] hover:bg-[#6c5ce7]/10 rounded-lg transition-all">
                      <Pencil size={15} />
                    </button>
                    <button className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* modal overlay */}
      {isUserModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) setIsUserModalOpen(false); }}
        >
          <div className="w-full max-w-lg bg-[#13131f] border border-[#2a2a40] rounded-2xl overflow-hidden animate-[fadeIn_0.15s_ease-out]">
            <div className="px-6 py-5 border-b border-[#1e1e2e] flex items-center justify-between bg-[#0f0f1a]">
              <h2 className="text-xl font-bold text-white">Novo Usuário</h2>
              <button
                onClick={() => setIsUserModalOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[#1a1a2e] transition-all"
              >
                <X size={16} />
              </button>
            </div>

            <form className="p-6 space-y-4" onSubmit={e => e.preventDefault()}>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Nome Completo</label>
                <input type="text" className="w-full bg-[#1a1a2e] border border-[#2a2a40] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#6c5ce7]/50 transition-all" placeholder="Ex: João Silva" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">E-mail Corporativo</label>
                <input type="email" className="w-full bg-[#1a1a2e] border border-[#2a2a40] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#6c5ce7]/50 transition-all" placeholder="Ex: joao.silva@empresa.com" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Senha</label>
                <input type="password" className="w-full bg-[#1a1a2e] border border-[#2a2a40] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#6c5ce7]/50 transition-all" placeholder="••••••••" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Função</label>
                <div className="relative">
                  <select className="appearance-none w-full bg-[#1a1a2e] border border-[#2a2a40] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#6c5ce7]/50 transition-all">
                    <option>Admin</option>
                    <option>Líder</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                </div>
              </div>

              <button
                className="mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#6c5ce7] hover:bg-[#7d6ff5] text-white text-sm font-bold shadow-[0_0_20px_rgba(108,92,231,0.30)] hover:shadow-[0_0_28px_rgba(108,92,231,0.50)] transition-all active:scale-[0.98]"
              >
                Cadastrar Usuário
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Dashboard view ───────────────────────────────────────────────────────────

function DashboardView() {
  const [view, setView] = useState('tabela');

  return (
    <div className="flex-1 px-8 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white mb-1">{greeting}, Administrador 👋</h1>
        <p className="text-sm text-gray-500">Aqui está o resumo de hoje — {dateLabel}</p>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard title="Feedbacks Hoje" value="0" valueColor="text-blue-400" subtitle="Atualizado agora" icon={TrendingUp} iconColor="text-blue-400" />
        <KpiCard title="Nota Média" value="2.8" valueColor="text-amber-400" subtitle="Geral cadastrada" icon={Star} iconColor="text-amber-400" />
        <KpiCard title="Abaixo de 4" value="4" valueColor="text-red-400" subtitle="Requerem ação imediata" icon={AlertTriangle} iconColor="text-red-400" tint />
        <KpiCard title="Em Andamento" value="1" valueColor="text-teal-400" subtitle="Sendo tratados agora" icon={Clock} iconColor="text-teal-400" />
      </div>

      {/* filter bar */}
      <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-[#101018] border border-[#1e1e2e]">
        <div className="relative flex-1 min-w-[160px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            className="w-full bg-[#1a1a2e] border border-[#2a2a40] rounded-xl text-sm text-gray-300
                       placeholder:text-gray-600 focus:outline-none focus:border-[#6c5ce7]/60
                       transition pl-9 pr-3 py-2.5"
            placeholder="Buscar cliente ou projeto"
          />
        </div>
        <FilterSelect placeholder="Status: Todos" options={['Em Andamento', 'Resolvido', 'Crítico', 'Pendente']} />
        <FilterSelect placeholder="Líder Responsável: Todos" options={['Carlos Mendes', 'Ana Lima', 'Rafael Torres']} />
        <div className="relative min-w-[140px]">
          <CalendarDays size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="month"
            defaultValue={`${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`}
            className="w-full bg-[#1a1a2e] border border-[#2a2a40] rounded-xl text-sm text-gray-400
                       focus:outline-none focus:border-[#6c5ce7]/60 transition pl-9 pr-3 py-2.5
                       [color-scheme:dark]"
          />
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm text-gray-500
                           hover:text-red-400 hover:bg-red-400/10 border border-transparent
                           hover:border-red-400/20 transition-all">
          <X size={14} /> Limpar
        </button>
      </div>

      {/* feedbacks section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-white">Feedbacks Recentes</h2>
            <span className="text-xs px-2.5 py-1 rounded-full bg-[#1a1a2e] border border-[#2a2a40] text-gray-500">
              {FEEDBACKS.length} registros
            </span>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#101018] border border-[#1e1e2e]">
            <button
              onClick={() => setView('tabela')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                ${view === 'tabela' ? 'bg-[#6c5ce7] text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <Table2 size={13} /> Tabela
            </button>
            <button
              onClick={() => setView('kanban')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                ${view === 'kanban' ? 'bg-[#6c5ce7] text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <Kanban size={13} /> Kanban
            </button>
          </div>
        </div>

        {/* TABLE */}
        {view === 'tabela' && (
          <div className="rounded-2xl border border-[#1e1e2e] overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1e1e2e] bg-[#0f0f1a]">
                  {['Cliente / Projeto', 'Nota', 'Status', 'Responsável', 'Data'].map(h => (
                    <th key={h} className="px-5 py-3.5 text-left text-[10px] tracking-[0.10em] uppercase font-semibold text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEEDBACKS.map((row, i) => (
                  <tr key={row.id} className={`border-b border-[#1a1a2a] transition-colors hover:bg-[#15151f] ${i % 2 === 0 ? 'bg-[#101018]' : 'bg-[#0d0d14]'}`}>
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-gray-200">{row.client}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{row.project}</p>
                    </td>
                    <td className="px-5 py-4"><StarRating value={row.nota} /></td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_BADGE[row.statusColor]}`}>{row.status}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#6c5ce7] to-[#a29bfe] flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0">
                          {row.responsible.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm text-gray-300">{row.responsible}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-500">{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* KANBAN */}
        {view === 'kanban' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: 'Em Andamento', color: 'blue', cards: FEEDBACKS.filter(f => f.statusColor === 'blue') },
              { label: 'Crítico', color: 'red', cards: FEEDBACKS.filter(f => f.statusColor === 'red') },
              { label: 'Resolvido', color: 'green', cards: FEEDBACKS.filter(f => f.statusColor === 'green') },
            ].map(col => (
              <div key={col.label} className="rounded-2xl bg-[#101018] border border-[#1e1e2e] p-4">
                <div className="flex items-center gap-2 mb-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_BADGE[col.color]}`}>{col.label}</span>
                  <span className="text-xs text-gray-600 ml-auto">{col.cards.length}</span>
                </div>
                <div className="space-y-3">
                  {col.cards.map(c => (
                    <div key={c.id} className="rounded-xl bg-[#13131f] border border-[#2a2a40] p-4 hover:border-[#6c5ce7]/40 transition-all">
                      <p className="text-sm font-semibold text-gray-200">{c.client}</p>
                      <p className="text-xs text-gray-600 mt-0.5 mb-3">{c.project}</p>
                      <StarRating value={c.nota} />
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#1e1e2e]">
                        <span className="text-xs text-gray-500">{c.responsible}</span>
                        <span className="text-xs text-gray-600">{c.date}</span>
                      </div>
                    </div>
                  ))}
                  {col.cards.length === 0 && <p className="text-xs text-gray-700 text-center py-4">Sem registros</p>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

function Sidebar({ activeView, setActiveView, onLogout }) {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[240px] flex flex-col bg-[#0f0f1a] border-r border-[#1e1e2e] z-10">
      <div className="px-4 pt-6 pb-5 border-b border-[#1e1e2e]">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="p-2 rounded-xl bg-[#6c5ce7]/15 border border-[#6c5ce7]/25">
            <MessageSquare size={18} className="text-[#a29bfe]" />
          </div>
          <span className="text-[15px] font-bold text-gray-100 leading-tight">
            Central de<br />Feedbacks
          </span>
        </div>
        <p className="text-[9px] tracking-[0.18em] text-[#6c5ce7] font-semibold uppercase mt-2 pl-0.5">
          GESTÃO DE QUALIDADE
        </p>
      </div>

      <nav className="flex-1 px-3 pt-5 overflow-y-auto">
        {NAV_SECTIONS.map(section => (
          <NavSection key={section.title} title={section.title}>
            {section.items.map(item => (
              <NavItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={activeView === item.id}
                onClick={() => setActiveView(item.id)}
              />
            ))}
          </NavSection>
        ))}
      </nav>

      <div className="px-3 pb-5 pt-3 border-t border-[#1e1e2e]">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-[#13131f] border border-[#2a2a40]">
          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-[#6c5ce7] to-[#a29bfe] flex items-center justify-center">
            <UserCircle2 size={20} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-200 truncate">Administrador</p>
            <p className="text-[10px] text-gray-500">Admin</p>
          </div>
          <button onClick={onLogout} className="flex-shrink-0 p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition-all">
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}

// ─── Login Screen ─────────────────────────────────────────────────────────────

function LoginScreen({ onLogin }) {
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

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [theme, setTheme] = useState('dark');

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  const isScrollable = activeView === 'dashboard' || activeView === 'novo-feedback';

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${theme === 'light' ? 'bg-gray-50 text-gray-900' : 'bg-[#0d0d14] text-gray-200'}`}>
      <Sidebar activeView={activeView} setActiveView={setActiveView} onLogout={() => setIsLoggedIn(false)} />

      <div className={`ml-[240px] flex flex-col ${isScrollable ? 'min-h-screen' : 'h-screen'}`}>
        {/* top header */}
        <header className={`sticky top-0 z-10 flex items-center justify-between px-8 py-4 backdrop-blur-md border-b transition-colors duration-300 ${theme === 'light' ? 'bg-white/80 border-gray-200' : 'bg-[#0d0d14]/80 border-[#1e1e2e]'}`}>
          <p className={`text-base font-semibold ${theme === 'light' ? 'text-gray-800' : 'text-gray-300'}`}>{PAGE_TITLES[activeView]}</p>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm transition-all ${theme === 'light'
              ? 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              : 'bg-[#1a1a2e] border-[#2a2a40] text-gray-400 hover:text-gray-200 hover:border-[#6c5ce7]/50'
              }`}
          >
            <Sun size={15} /> {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </header>

        {/* content */}
        <main className="flex-1 flex flex-col">
          {activeView === 'dashboard' && <DashboardView />}
          {activeView === 'novo-feedback' && <NovoFeedbackView />}
          {activeView === 'recorrencias' && <RecorrenciasView onNavigate={setActiveView} />}
          {activeView === 'usuarios' && <UsuariosView />}
        </main>
      </div>
    </div>
  );
}
