import React from 'react';
import { motion } from 'framer-motion';
import { Users, Search, Filter, Plus, MoreHorizontal, UserCheck, AlertCircle } from 'lucide-react';

export const SecretaryStudentsView: React.FC = () => {
  const students = [
    { id: 1, name: 'Ana Clara Silva', instrument: 'Piano', status: 'active', lastClass: '2024-06-18', payment: 'paid' },
    { id: 2, name: 'Lucas Mendes', instrument: 'Bateria', status: 'active', lastClass: '2024-06-19', payment: 'late' },
    { id: 3, name: 'Gabriel Santos', instrument: 'Violão', status: 'inactive', lastClass: '2024-05-12', payment: 'paid' },
    { id: 4, name: 'Beatriz Oliveira', instrument: 'Canto', status: 'active', lastClass: '2024-06-20', payment: 'paid' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold">Gestão de Alunos</h2>
          <p className="text-white/40">Controle de matrículas, instrumentos e status financeiro.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={20} />
          Matricular Aluno
        </button>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar aluno..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-white/60">
              <Filter size={18} />
            </button>
            <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm">
              <option>Todos os Instrumentos</option>
              <option>Piano</option>
              <option>Violão</option>
              <option>Bateria</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/2 text-[10px] font-bold uppercase tracking-widest text-white/40">
                <th className="px-6 py-4">Aluno</th>
                <th className="px-6 py-4">Instrumento</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Financeiro</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {students.map((s) => (
                <tr key={s.id} className="hover:bg-white/2 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {s.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{s.name}</p>
                        <p className="text-[10px] text-white/40 uppercase font-bold">Última aula: {s.lastClass}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-white/60">{s.instrument}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase border ${
                      s.status === 'active' ? 'bg-white/20 text-white border-white/30' : 'bg-white/10 text-white/40 border-white/20'
                    }`}>
                      {s.status === 'active' ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {s.payment === 'late' ? (
                        <div className="flex items-center gap-1 text-white/40 text-xs font-bold">
                          <AlertCircle size={14} />
                          Atrasado
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-white text-xs font-bold">
                          <UserCheck size={14} />
                          Em dia
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-white/10 rounded-lg text-white/40">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};
