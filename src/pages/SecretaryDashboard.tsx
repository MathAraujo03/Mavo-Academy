import React from 'react';
import { 
  Users, 
  UserCheck, 
  Calendar, 
  DollarSign, 
  FileText, 
  AlertTriangle,
  Search,
  Plus,
  Filter,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';

export const SecretaryDashboard: React.FC<{ selectedPolo?: 'I' | 'II' }> = ({ selectedPolo = 'I' }) => {
  const stats = selectedPolo === 'I' ? {
    totalStudents: 142,
    newStudents: 8,
    lateStudents: 12,
    lateAmount: 'R$ 4.200',
    todayClasses: 28,
    todayReschedules: 4,
    visits: 5
  } : {
    totalStudents: 98,
    newStudents: 5,
    lateStudents: 4,
    lateAmount: 'R$ 1.500',
    todayClasses: 18,
    todayReschedules: 2,
    visits: 3
  };

  const students = selectedPolo === 'I' ? [
    { name: 'Gabriel Silva', instrument: 'Violão', status: 'Em dia', polo: 'I' },
    { name: 'Ana Clara', instrument: 'Piano', status: 'Atrasado', polo: 'I' },
    { name: 'Beatriz Oliveira', instrument: 'Canto', status: 'Em débito', polo: 'I' },
    { name: 'Ricardo Santos', instrument: 'Violão', status: 'Em dia', polo: 'I' },
    { name: 'Paula Lima', instrument: 'Piano', status: 'Em dia', polo: 'I' },
  ] : [
    { name: 'Lucas Mendes', instrument: 'Bateria', status: 'Em dia', polo: 'II' },
    { name: 'Mariana Costa', instrument: 'Violino', status: 'Em dia', polo: 'II' },
    { name: 'Juliana Lima', instrument: 'Canto', status: 'Em dia', polo: 'II' },
    { name: 'Felipe Rocha', instrument: 'Bateria', status: 'Em dia', polo: 'II' },
    { name: 'Carla Souza', instrument: 'Violino', status: 'Atrasado', polo: 'II' },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">Secretaria - Polo {selectedPolo}</h2>
          <p className="text-white/40 text-sm md:text-base">Gestão de alunos e agendamentos.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <button className="bg-white/5 hover:bg-white/10 text-white px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all border border-white/10">
            Agendar Visita
          </button>
          <button className="btn-primary flex items-center gap-2 py-2 px-4 text-xs md:text-sm">
            <Plus size={18} />
            Nova Matrícula
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="glass-card p-5 md:p-6">
          <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1">Total de Alunos</p>
          <h3 className="text-xl md:text-3xl font-display font-bold">{stats.totalStudents}</h3>
          <div className="mt-4 flex items-center gap-2 text-white/60 text-[10px] md:text-xs font-bold">
            <Plus size={12} /> {stats.newStudents} este mês
          </div>
        </div>
        <div className="glass-card p-5 md:p-6 border-white/10">
          <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1">Inadimplentes</p>
          <h3 className="text-xl md:text-3xl font-display font-bold text-white">{stats.lateStudents}</h3>
          <div className="mt-4 flex items-center gap-2 text-white/60 text-[10px] md:text-xs font-bold">
            <AlertTriangle size={12} /> {stats.lateAmount} total
          </div>
        </div>
        <div className="glass-card p-5 md:p-6">
          <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1">Aulas do Dia</p>
          <h3 className="text-xl md:text-3xl font-display font-bold">{stats.todayClasses}</h3>
          <div className="mt-4 flex items-center gap-2 text-primary text-[10px] md:text-xs font-bold">
            <Calendar size={12} /> {stats.todayReschedules} reposições
          </div>
        </div>
        <div className="glass-card p-5 md:p-6">
          <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1">Visitas Agendadas</p>
          <h3 className="text-xl md:text-3xl font-display font-bold">{stats.visits}</h3>
          <div className="mt-4 flex items-center gap-2 text-white/40 text-[10px] md:text-xs font-bold">
            <ArrowRight size={12} /> Ver agenda
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Student List Column */}
        <div className="lg:col-span-2 glass-card p-5 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h3 className="text-lg md:text-xl font-bold">Controle de Alunos</h3>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:flex-none">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                <input 
                  type="text" 
                  placeholder="Buscar aluno..." 
                  className="bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-primary w-full sm:w-48"
                />
              </div>
              <button className="p-2 bg-white/5 rounded-lg text-white/40 hover:text-white transition-colors border border-white/10">
                <Filter size={18} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[500px]">
              <thead>
                <tr className="border-b border-white/5 text-white/40 text-[10px] font-bold uppercase tracking-widest">
                  <th className="pb-4 px-2">Aluno</th>
                  <th className="pb-4 px-2">Instrumento</th>
                  <th className="pb-4 px-2">Status Financeiro</th>
                  <th className="pb-4 px-2">Polo</th>
                  <th className="pb-4 px-2 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {students.map((student, i) => (
                  <tr key={i} className="group hover:bg-white/5 transition-colors">
                    <td className="py-4 px-2">
                      <p className="text-sm font-semibold">{student.name}</p>
                    </td>
                    <td className="py-4 px-2">
                      <span className="text-xs text-white/60">{student.instrument}</span>
                    </td>
                    <td className="py-4 px-2">
                      <span className={cn(
                        "text-[9px] md:text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full",
                        student.status === 'Em dia' ? "bg-white/10 text-white" : 
                        student.status === 'Atrasado' ? "bg-white/5 text-white/60" : "bg-white/5 text-white/40"
                      )}>
                        {student.status}
                      </span>
                    </td>
                    <td className="py-4 px-2">
                      <span className="text-xs font-bold text-white/40">Polo {student.polo}</span>
                    </td>
                    <td className="py-4 px-2 text-right">
                      <button className="text-primary text-xs font-bold hover:underline">Detalhes</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side Column */}
        <div className="space-y-6">
          <div className="glass-card p-5 md:p-8">
            <h3 className="text-lg md:text-xl font-bold mb-6">Ações Rápidas</h3>
            <div className="space-y-3">
              <button className="w-full p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-4 hover:bg-white/10 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform shrink-0">
                  <FileText size={20} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold">Gerar Contrato</p>
                  <p className="text-[10px] text-white/40 uppercase font-bold">PDF Automático</p>
                </div>
              </button>
              <button className="w-full p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-4 hover:bg-white/10 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform shrink-0">
                  <DollarSign size={20} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold">Cobrança WhatsApp</p>
                  <p className="text-[10px] text-white/40 uppercase font-bold">Link de Pagamento</p>
                </div>
              </button>
            </div>
          </div>

          <div className="glass-card p-5 md:p-8 border-white/10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <AlertTriangle className="text-white/60" size={18} />
              Inadimplência Crítica
            </h3>
            <div className="space-y-4">
              {(selectedPolo === 'I' ? [
                { name: 'Ana Clara', amount: 'R$ 450,00', days: '15 dias' },
                { name: 'Beatriz Oliveira', amount: 'R$ 320,00', days: '8 dias' },
              ] : [
                { name: 'Carla Souza', amount: 'R$ 380,00', days: '12 dias' },
              ]).map((item, i) => (
                <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-white/5">
                  <div>
                    <p className="text-sm font-bold">{item.name}</p>
                    <p className="text-[10px] text-white/40 font-bold uppercase">{item.days} atraso</p>
                  </div>
                  <span className="text-sm font-display font-bold">{item.amount}</span>
                </div>
              ))}
              <button className="w-full text-xs font-bold text-primary uppercase tracking-widest hover:underline mt-2">
                Ver Relatório Completo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
