import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign, 
  ArrowUpRight, 
  Calendar,
  PieChart as PieChartIcon,
  BarChart as BarChartIcon,
  ArrowRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion } from 'framer-motion';

const data = [
  { name: 'Jan', income: 4000, expense: 2400 },
  { name: 'Fev', income: 3000, expense: 1398 },
  { name: 'Mar', income: 2000, expense: 9800 },
  { name: 'Abr', income: 2780, expense: 3908 },
  { name: 'Mai', income: 1890, expense: 4800 },
  { name: 'Jun', income: 2390, expense: 3800 },
];

const pieData = [
  { name: 'Polo I', value: 400 },
  { name: 'Polo II', value: 300 },
];

const COLORS = ['#FFFFFF', '#666666', '#333333'];

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-card p-6"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-white/5 rounded-xl text-primary">
        <Icon size={24} />
      </div>
      <div className={cn(
        "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
        trend === 'up' ? "bg-white/10 text-white" : "bg-white/5 text-white/40"
      )}>
        {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {change}
      </div>
    </div>
    <p className="text-white/40 text-sm font-medium mb-1">{title}</p>
    <h3 className="text-3xl font-display font-bold">{value}</h3>
  </motion.div>
);

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

export const AdminDashboard: React.FC<{ selectedPolo?: 'I' | 'II' }> = ({ selectedPolo = 'I' }) => {
  const dataPoloI = [
    { name: 'Jan', income: 4000, expense: 2400 },
    { name: 'Fev', income: 3000, expense: 1398 },
    { name: 'Mar', income: 2000, expense: 9800 },
    { name: 'Abr', income: 2780, expense: 3908 },
    { name: 'Mai', income: 1890, expense: 4800 },
    { name: 'Jun', income: 2390, expense: 3800 },
  ];

  const dataPoloII = [
    { name: 'Jan', income: 2000, expense: 1400 },
    { name: 'Fev', income: 4500, expense: 2398 },
    { name: 'Mar', income: 6000, expense: 3800 },
    { name: 'Abr', income: 3780, expense: 2908 },
    { name: 'Mai', income: 5890, expense: 3800 },
    { name: 'Jun', income: 4390, expense: 1800 },
  ];

  const chartData = selectedPolo === 'I' ? dataPoloI : dataPoloII;

  const stats = selectedPolo === 'I' ? {
    revenue: 'R$ 45.231',
    revenueChange: '+12.5%',
    students: '24',
    studentsChange: '+4.2%',
    expenses: 'R$ 12.840',
    expensesChange: '-2.1%',
    late: '8.4%',
    lateChange: '+0.8%'
  } : {
    revenue: 'R$ 32.150',
    revenueChange: '+15.2%',
    students: '18',
    studentsChange: '+2.1%',
    expenses: 'R$ 9.450',
    expensesChange: '+3.4%',
    late: '5.2%',
    lateChange: '-1.2%'
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">Visão Geral - Polo {selectedPolo}</h2>
          <p className="text-white/40 text-sm md:text-base">Bem-vindo ao painel administrativo da Mavo.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <button className="bg-white/5 hover:bg-white/10 text-white px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-2">
            <Calendar size={18} />
            <span className="hidden sm:inline">Últimos 30 dias</span>
            <span className="sm:hidden">30 dias</span>
          </button>
          <button className="btn-primary py-2 px-4 text-xs md:text-sm">Exportar Relatório</button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard title="Receita Total" value={stats.revenue} change={stats.revenueChange} icon={DollarSign} trend="up" />
        <StatCard title="Novos Alunos" value={stats.students} change={stats.studentsChange} icon={Users} trend="up" />
        <StatCard title="Despesas" value={stats.expenses} change={stats.expensesChange} icon={TrendingDown} trend={selectedPolo === 'I' ? 'down' : 'up'} />
        <StatCard title="Inadimplência" value={stats.late} change={stats.lateChange} icon={TrendingUp} trend={selectedPolo === 'I' ? 'up' : 'down'} />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 glass-card p-5 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h3 className="text-lg md:text-xl font-bold flex items-center gap-2">
              <BarChartIcon className="text-primary" size={20} />
              Fluxo de Caixa
            </h3>
            <div className="flex items-center gap-4 text-[10px] md:text-xs font-bold uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-white/40">Entradas</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-white/10" />
                <span className="text-white/40">Saídas</span>
              </div>
            </div>
          </div>
          <div className="h-[250px] md:h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#121212', border: '1px solid #ffffff10', borderRadius: '12px' }}
                  itemStyle={{ color: '#FFFFFF' }}
                />
                <Bar dataKey="income" fill="#FFFFFF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="#ffffff20" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-5 md:p-8">
          <h3 className="text-lg md:text-xl font-bold flex items-center gap-2 mb-8">
            <PieChartIcon className="text-primary" size={20} />
            Alunos por Polo
          </h3>
          <div className="h-[200px] md:h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4 mt-4">
            {pieData.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-xs md:text-sm text-white/60">{item.name}</span>
                </div>
                <span className="text-xs md:text-sm font-bold">{item.value} alunos</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {/* Recent Activity */}
        <div className="glass-card p-5 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg md:text-xl font-bold">Atividade Recente</h3>
            <button className="text-primary text-xs md:text-sm font-semibold hover:underline flex items-center gap-1">
              Ver tudo <ArrowRight size={16} />
            </button>
          </div>
          <div className="space-y-6">
            {(selectedPolo === 'I' ? [
              { user: 'Gabriel Silva', action: 'Matrícula realizada', time: 'Há 2 horas', type: 'student' },
              { user: 'Prof. Ricardo', action: 'Relatório enviado', time: 'Há 4 horas', type: 'teacher' },
              { user: 'Maria Souza', action: 'Pagamento confirmado', time: 'Há 5 horas', type: 'payment' },
              { user: 'João Mídia', action: 'Post agendado', time: 'Ontem', type: 'media' },
            ] : [
              { user: 'Lucas Santos', action: 'Matrícula realizada', time: 'Há 1 hora', type: 'student' },
              { user: 'Prof. Sarah', action: 'Aula finalizada', time: 'Há 3 horas', type: 'teacher' },
              { user: 'Juliana Lima', action: 'Pagamento confirmado', time: 'Há 6 horas', type: 'payment' },
              { user: 'Beatriz Costa', action: 'Relatório gerado', time: 'Há 10 horas', type: 'secretary' },
            ]).map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center text-primary shrink-0">
                  <ArrowUpRight size={18} md:size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{item.user}</p>
                  <p className="text-xs text-white/40 truncate">{item.action}</p>
                </div>
                <span className="text-[10px] md:text-xs text-white/20 font-medium whitespace-nowrap">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Projections */}
        <div className="glass-card p-5 md:p-8 bg-primary/5 border-primary/20">
          <h3 className="text-lg md:text-xl font-bold mb-2">Projeções Inteligentes</h3>
          <p className="text-white/40 text-xs md:text-sm mb-8">Baseado no seu fluxo de caixa atual e histórico.</p>
          
          <div className="space-y-6">
            <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs md:text-sm font-semibold">Crescimento Estimado (Próx. Mês)</span>
                <span className="text-primary font-bold">{selectedPolo === 'I' ? '+15%' : '+12%'}</span>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: selectedPolo === 'I' ? '75%' : '60%' }} />
              </div>
            </div>

            <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
              <h4 className="text-[10px] md:text-xs font-bold text-primary mb-2 uppercase tracking-widest">Oportunidade de Investimento</h4>
              <p className="text-xs md:text-sm text-white/60 leading-relaxed">
                {selectedPolo === 'I' 
                  ? 'Seu saldo atual permite a aquisição de novos equipamentos para o Polo I, com ROI estimado em 6 meses.'
                  : 'O Polo II apresenta alta demanda para aulas de bateria. Considere abrir novos horários no período noturno.'}
              </p>
            </div>

            <button className="btn-primary w-full py-3 md:py-4 text-sm md:text-lg">Ver Análise Completa</button>
          </div>
        </div>
      </div>
    </div>
  );
};
