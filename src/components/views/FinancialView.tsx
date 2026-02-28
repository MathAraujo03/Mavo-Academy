import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Filter, 
  Download, 
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  CreditCard,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { useAuth } from '../../context/AuthContext';

const dataPoloI = [
  { name: 'Seg', income: 400, expense: 240 },
  { name: 'Ter', income: 300, expense: 139 },
  { name: 'Qua', income: 200, expense: 980 },
  { name: 'Qui', income: 278, expense: 390 },
  { name: 'Sex', income: 189, expense: 480 },
  { name: 'Sáb', income: 239, expense: 380 },
  { name: 'Dom', income: 349, expense: 430 },
];

const dataPoloII = [
  { name: 'Seg', income: 200, expense: 140 },
  { name: 'Ter', income: 450, expense: 239 },
  { name: 'Qua', income: 600, expense: 380 },
  { name: 'Qui', income: 378, expense: 290 },
  { name: 'Sex', income: 589, expense: 380 },
  { name: 'Sáb', income: 439, expense: 180 },
  { name: 'Dom', income: 249, expense: 130 },
];

export const FinancialView: React.FC<{ selectedPolo?: 'I' | 'II' }> = ({ selectedPolo = 'I' }) => {
  const { user } = useAuth();
  const isStudent = user?.role === 'student';

  const chartData = selectedPolo === 'I' ? dataPoloI : dataPoloII;
  const stats = selectedPolo === 'I' ? {
    income: 'R$ 12.450,00',
    expense: 'R$ 4.120,00',
    balance: 'R$ 8.330,00',
    incomeTrend: '+8%',
    expenseTrend: '-2%'
  } : {
    income: 'R$ 9.820,00',
    expense: 'R$ 3.450,00',
    balance: 'R$ 6.370,00',
    incomeTrend: '+12%',
    expenseTrend: '+5%'
  };

  const transactions = selectedPolo === 'I' ? [
    { desc: 'Mensalidade - Gabriel Silva', cat: 'Matrícula', date: '27 Fev, 2026', status: 'Pago', val: 350, type: 'in' },
    { desc: 'Aluguel Polo I', cat: 'Infraestrutura', date: '25 Fev, 2026', status: 'Pago', val: 2500, type: 'out' },
    { desc: 'Compra de Cordas Violão', cat: 'Equipamento', date: '24 Fev, 2026', status: 'Pendente', val: 120, type: 'out' },
    { desc: 'Venda de Método Arena', cat: 'Material', date: '23 Fev, 2026', status: 'Pago', val: 85, type: 'in' },
    { desc: 'Mensalidade - Ana Oliveira', cat: 'Matrícula', date: '22 Fev, 2026', status: 'Atrasado', val: 350, type: 'in' },
  ] : [
    { desc: 'Mensalidade - Lucas Santos', cat: 'Matrícula', date: '27 Fev, 2026', status: 'Pago', val: 400, type: 'in' },
    { desc: 'Manutenção Ar Condicionado', cat: 'Infraestrutura', date: '26 Fev, 2026', status: 'Pago', val: 450, type: 'out' },
    { desc: 'Mensalidade - Juliana Lima', cat: 'Matrícula', date: '25 Fev, 2026', status: 'Pago', val: 400, type: 'in' },
    { desc: 'Marketing Local', cat: 'Publicidade', date: '24 Fev, 2026', status: 'Pago', val: 800, type: 'out' },
    { desc: 'Venda de Baquetas', cat: 'Material', date: '23 Fev, 2026', status: 'Pago', val: 65, type: 'in' },
  ];

  const studentPayments = [
    { id: 1, month: 'Fevereiro', year: 2026, val: 350, status: 'Pago', date: '10/02/2026', method: 'Cartão' },
    { id: 2, month: 'Janeiro', year: 2026, val: 350, status: 'Pago', date: '10/01/2026', method: 'Pix' },
    { id: 3, month: 'Dezembro', year: 2025, val: 320, status: 'Pago', date: '12/12/2025', method: 'Boleto' },
    { id: 4, month: 'Novembro', year: 2025, val: 320, status: 'Pago', date: '10/11/2025', method: 'Cartão' },
  ];

  if (isStudent) {
    return (
      <div className="space-y-6 md:space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white">Meu Financeiro</h2>
            <p className="text-white/40 text-sm md:text-base tracking-tight">Acompanhe seu histórico de mensalidades e pagamentos.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            <button className="bg-white/5 hover:bg-white/10 text-white px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-2 border border-white/10">
              <Download size={16} />
              <span className="hidden sm:inline">Recibos</span>
            </button>
            <button className="btn-primary py-2 px-4 text-xs md:text-sm flex items-center gap-2">
              <CreditCard size={16} />
              Pagar Próxima
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="glass-card p-5 md:p-6 border-l-4 border-l-white/20">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-2 md:p-3 bg-white/10 text-white rounded-xl">
                <CheckCircle2 size={20} md:size={24} />
              </div>
              <div>
                <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Status Atual</p>
                <h3 className="text-xl md:text-2xl font-bold">Em Dia</h3>
              </div>
            </div>
            <p className="text-[10px] md:text-xs text-white/60 font-medium">Próximo vencimento: 10/03/2026</p>
          </div>

          <div className="glass-card p-5 md:p-6 border-l-4 border-l-white/5">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-2 md:p-3 bg-white/5 text-white/40 rounded-xl">
                <Clock size={20} md:size={24} />
              </div>
              <div>
                <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Pendências</p>
                <h3 className="text-xl md:text-2xl font-bold">0</h3>
              </div>
            </div>
            <p className="text-[10px] md:text-xs text-white/20 font-medium">Nenhum pagamento atrasado</p>
          </div>

          <div className="glass-card p-5 md:p-6 border-l-4 border-l-primary sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-2 md:p-3 bg-primary/10 text-primary rounded-xl">
                <DollarSign size={20} md:size={24} />
              </div>
              <div>
                <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Valor Mensal</p>
                <h3 className="text-xl md:text-2xl font-bold">R$ 350,00</h3>
              </div>
            </div>
            <p className="text-[10px] md:text-xs text-primary font-medium">Plano Anual • Violão</p>
          </div>
        </div>

        <div className="glass-card overflow-hidden">
          <div className="p-5 md:p-6 border-b border-white/5">
            <h3 className="font-bold">Demonstrativo de Pagamentos</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="bg-white/5 text-[10px] uppercase tracking-widest font-bold text-white/40">
                  <th className="px-6 py-4">Mês/Referência</th>
                  <th className="px-6 py-4">Vencimento</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Método</th>
                  <th className="px-6 py-4 text-right">Valor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {studentPayments.map((p) => (
                  <tr key={p.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium">{p.month} {p.year}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-white/40">{p.date}</td>
                    <td className="px-6 py-4">
                      <span className="text-[10px] font-bold uppercase px-2 py-1 rounded-full bg-white/20 text-white">
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-white/40">{p.method}</td>
                    <td className="px-6 py-4 text-right font-bold text-sm text-white">
                      R$ {p.val.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">Gestão Financeira - Polo {selectedPolo}</h2>
          <p className="text-white/40 text-sm md:text-base">Controle de entradas, saídas e fluxo de caixa.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <button className="bg-white/5 hover:bg-white/10 text-white px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-2">
            <Filter size={16} />
            <span className="hidden sm:inline">Filtrar</span>
          </button>
          <button className="bg-white/5 hover:bg-white/10 text-white px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-2">
            <Download size={16} />
            <span className="hidden sm:inline">Exportar</span>
          </button>
          <button className="btn-primary py-2 px-4 text-xs md:text-sm flex items-center gap-2">
            <Plus size={16} />
            Nova Transação
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="glass-card p-5 md:p-6 border-l-4 border-l-white/20">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-2 md:p-3 bg-white/10 text-white rounded-xl">
              <TrendingUp size={20} md:size={24} />
            </div>
            <div>
              <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Receitas</p>
              <h3 className="text-xl md:text-2xl font-bold">{stats.income}</h3>
            </div>
          </div>
          <p className="text-[10px] md:text-xs text-white/60 font-medium">{stats.incomeTrend} em relação ao mês anterior</p>
        </div>

        <div className="glass-card p-5 md:p-6 border-l-4 border-l-white/5">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-2 md:p-3 bg-white/5 text-white/40 rounded-xl">
              <TrendingDown size={20} md:size={24} />
            </div>
            <div>
              <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Despesas</p>
              <h3 className="text-xl md:text-2xl font-bold">{stats.expense}</h3>
            </div>
          </div>
          <p className="text-[10px] md:text-xs text-white/20 font-medium">{stats.expenseTrend} em relação ao mês anterior</p>
        </div>

        <div className="glass-card p-5 md:p-6 border-l-4 border-l-primary sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-2 md:p-3 bg-primary/10 text-primary rounded-xl">
              <DollarSign size={20} md:size={24} />
            </div>
            <div>
              <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Saldo Líquido</p>
              <h3 className="text-xl md:text-2xl font-bold">{stats.balance}</h3>
            </div>
          </div>
          <p className="text-[10px] md:text-xs text-primary font-medium">Fluxo de caixa saudável</p>
        </div>
      </div>

      <div className="glass-card p-5 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h3 className="text-lg md:text-xl font-bold">Análise Semanal</h3>
          <div className="flex items-center gap-2 text-[10px] md:text-xs text-white/40">
            <Calendar size={14} />
            <span>20 Fev - 27 Fev, 2026</span>
          </div>
        </div>
        <div className="h-[250px] md:h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFFFFF" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#FFFFFF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis dataKey="name" stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#121212', border: '1px solid #ffffff10', borderRadius: '12px' }}
                itemStyle={{ color: '#FFFFFF' }}
              />
              <Area type="monotone" dataKey="income" stroke="#FFFFFF" fillOpacity={1} fill="url(#colorIncome)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-5 md:p-6 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="font-bold">Transações Recentes</h3>
          <button className="text-[10px] text-primary font-bold uppercase tracking-widest hover:underline text-left">Ver Histórico Completo</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead>
              <tr className="bg-white/5 text-[10px] uppercase tracking-widest font-bold text-white/40">
                <th className="px-6 py-4">Descrição</th>
                <th className="px-6 py-4">Categoria</th>
                <th className="px-6 py-4">Data</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {transactions.map((t, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${t.type === 'in' ? 'bg-white/10 text-white' : 'bg-white/5 text-white/40'}`}>
                        {t.type === 'in' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      </div>
                      <span className="text-sm font-medium">{t.desc}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-white/40">{t.cat}</td>
                  <td className="px-6 py-4 text-sm text-white/40">{t.date}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${
                      t.status === 'Pago' ? 'bg-white/20 text-white' : 
                      t.status === 'Pendente' ? 'bg-white/10 text-white/40' : 
                      'bg-white/5 text-white/20'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-right font-bold text-sm ${t.type === 'in' ? 'text-white' : 'text-white/40'}`}>
                    {t.type === 'in' ? '+' : '-'} R$ {t.val.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
