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

export const dateLabel = `${weekdays[today.getDay()]}, ${today.getDate()} de ${months[today.getMonth()]} de ${today.getFullYear()}`;
const hour = today.getHours();
export const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
export const todayISO = today;

// ─── mock data ────────────────────────────────────────────────────────────────

export const FEEDBACKS = [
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

export const STATUS_BADGE = {
  blue:  'bg-blue-500/15 text-blue-400 border border-blue-500/30',
  red:   'bg-red-500/15  text-red-400  border border-red-500/30',
  green: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
};

export const NAV_SECTIONS = [
  {
    title: 'Principal',
    items: [
      { id: 'dashboard',     label: 'Dashboard'     },
      { id: 'novo-feedback', label: 'Novo Feedback' },
    ],
  },
  {
    title: 'Sustentação',
    items: [
      { id: 'recorrencias', label: 'Recorrências' },
    ],
  },
  {
    title: 'Configurações',
    items: [
      { id: 'usuarios', label: 'Usuários' },
    ],
  },
];

export const PAGE_TITLES = {
  'dashboard':     'Dashboard',
  'novo-feedback': 'Novo Feedback',
  'recorrencias':  'Recorrências',
  'usuarios':      'Usuários',
};

export const HISTORY_ITEMS = [
  { id: 1, date: '08/04/2026', evaluator: 'bruna',          nota: 2, comment: 'aaaa' },
  { id: 2, date: '08/04/2026', evaluator: 'Mateus Menezes', nota: 3, comment: null   },
];

export const RECURRENCES = [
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

export const STATUS_DOT = {
  orange: 'bg-orange-400 shadow-[0_0_6px_rgba(251,146,60,0.7)]',
  green:  'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]',
};

export const USUARIOS = [
  { id: 1, nome: 'Administrador', email: 'admin@empresa.com', funcao: 'Admin', status: 'Ativo' },
  { id: 2, nome: 'Mateus Menezes', email: 'mateus@empresa.com', funcao: 'Líder', status: 'Ativo' },
];
