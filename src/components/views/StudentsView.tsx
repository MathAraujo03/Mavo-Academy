import React from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  MoreVertical, 
  GraduationCap, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  FileText
} from 'lucide-react';
import { motion } from 'framer-motion';

export const StudentsView: React.FC<{ selectedPolo?: 'I' | 'II' }> = ({ selectedPolo = 'I' }) => {
  const allStudents = [
    { name: 'Gabriel Silva', instrument: 'Violão', teacher: 'Prof. Ricardo', status: 'Em dia', last: '25 Fev', late: false, polo: 'I' },
    { name: 'Ana Oliveira', instrument: 'Piano', teacher: 'Prof. Ana', status: 'Atrasado', last: '24 Fev', late: true, polo: 'I' },
    { name: 'Lucas Santos', instrument: 'Bateria', teacher: 'Prof. Marcos', status: 'Em dia', last: '26 Fev', late: false, polo: 'II' },
    { name: 'Juliana Lima', instrument: 'Canto', teacher: 'Prof. Sarah', status: 'Em dia', last: '23 Fev', late: false, polo: 'II' },
    { name: 'Pedro Rocha', instrument: 'Guitarra', teacher: 'Prof. Ricardo', status: 'Pendente', last: '20 Fev', late: true, polo: 'I' },
    { name: 'Mariana Costa', instrument: 'Violino', teacher: 'Prof. Sarah', status: 'Em dia', last: '27 Fev', late: false, polo: 'II' },
  ];

  const filteredStudents = allStudents.filter(student => student.polo === selectedPolo);

  const stats = selectedPolo === 'I' ? [
    { label: 'Total Alunos', val: '84', icon: Users, color: 'text-white' },
    { label: 'Ativos', val: '76', icon: CheckCircle2, color: 'text-white/80' },
    { label: 'Inadimplentes', val: '8', icon: AlertCircle, color: 'text-white/40' },
    { label: 'Novos (Mês)', val: '5', icon: GraduationCap, color: 'text-white/60' },
  ] : [
    { label: 'Total Alunos', val: '72', icon: Users, color: 'text-white' },
    { label: 'Ativos', val: '66', icon: CheckCircle2, color: 'text-white/80' },
    { label: 'Inadimplentes', val: '4', icon: AlertCircle, color: 'text-white/40' },
    { label: 'Novos (Mês)', val: '3', icon: GraduationCap, color: 'text-white/60' },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">Gestão de Alunos - Polo {selectedPolo}</h2>
          <p className="text-white/40 text-sm md:text-base">Controle de matrículas, instrumentos e status financeiro.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-primary py-2 px-4 text-xs md:text-sm flex items-center gap-2">
            <UserPlus size={18} />
            <span className="hidden sm:inline">Nova Matrícula</span>
            <span className="sm:hidden">Novo</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-4 flex flex-col sm:flex-row items-center sm:items-start gap-3 md:gap-4 text-center sm:text-left">
            <div className={`p-2 md:p-3 rounded-xl bg-white/5 ${stat.color}`}>
              <stat.icon size={18} md:size={20} />
            </div>
            <div>
              <p className="text-[8px] md:text-[10px] font-bold uppercase text-white/40 tracking-widest">{stat.label}</p>
              <p className="text-lg md:text-xl font-bold">{stat.val}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text" 
            placeholder="Buscar aluno por nome, CPF ou instrumento..." 
            className="input-field w-full pl-12 text-sm"
          />
        </div>
        <div className="flex gap-2">
          <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs md:text-sm text-white/60 focus:outline-none focus:border-primary">
            <option>Instrumentos</option>
            <option>Violão</option>
            <option>Piano</option>
            <option>Bateria</option>
          </select>
          <button className="bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all border border-white/10">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
            <thead>
              <tr className="bg-white/5 text-[10px] uppercase tracking-widest font-bold text-white/40">
                <th className="px-6 py-4">Aluno</th>
                <th className="px-6 py-4">Instrumento</th>
                <th className="px-6 py-4">Professor</th>
                <th className="px-6 py-4">Status Fin.</th>
                <th className="px-6 py-4">Última Aula</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredStudents.map((student, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                        {student.name.charAt(0)}
                      </div>
                      <span className="text-sm font-medium">{student.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-white/60">{student.instrument}</td>
                  <td className="px-6 py-4 text-sm text-white/60">{student.teacher}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[9px] md:text-[10px] font-bold uppercase px-2 py-1 rounded-full ${
                      student.late ? 'bg-white/10 text-white/60' : 'bg-white/20 text-white'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-white/40">
                    <div className="flex items-center gap-2">
                      <Clock size={14} />
                      {student.last}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 md:gap-2">
                      <button className="p-2 hover:bg-white/10 rounded-lg text-white/20 hover:text-primary transition-colors" title="Ver Contrato">
                        <FileText size={16} />
                      </button>
                      <button className="p-2 hover:bg-white/10 rounded-lg text-white/20 hover:text-white transition-colors">
                        <MoreVertical size={16} />
                      </button>
                    </div>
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
