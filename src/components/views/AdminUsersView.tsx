import React from 'react';
import { motion } from 'framer-motion';
import { Users, UserPlus, Search, Filter, MoreVertical, Mail, Phone, Shield } from 'lucide-react';

export const AdminUsersView: React.FC = () => {
  const users = [
    { id: 1, name: 'Ricardo Oliveira', email: 'ricardo@arenarp.com', role: 'teacher', polo: 'I', status: 'active' },
    { id: 2, name: 'Maria Silva', email: 'maria@arenarp.com', role: 'secretary', polo: 'I', status: 'active' },
    { id: 3, name: 'João Santos', email: 'joao@arenarp.com', role: 'media', polo: 'II', status: 'active' },
    { id: 4, name: 'Ana Costa', email: 'ana@gmail.com', role: 'student', polo: 'I', status: 'active' },
    { id: 5, name: 'Lucas Mendes', email: 'lucas@gmail.com', role: 'student', polo: 'II', status: 'inactive' },
  ];

  const getRoleBadge = (role: string) => {
    const styles: Record<string, string> = {
      admin: 'bg-white/20 text-white border-white/30',
      teacher: 'bg-white/15 text-white/90 border-white/20',
      secretary: 'bg-white/10 text-white/70 border-white/15',
      media: 'bg-white/5 text-white/50 border-white/10',
      student: 'bg-white/5 text-white/40 border-white/10',
    };
    return styles[role] || 'bg-white/10 text-white/60 border-white/20';
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold">Gestão de Usuários</h2>
          <p className="text-white/40">Administre todos os colaboradores e alunos do sistema.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <UserPlus size={20} />
          Novo Usuário
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Total</p>
            <p className="text-2xl font-bold">154</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white/80">
            <Shield size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Ativos</p>
            <p className="text-2xl font-bold">142</p>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/40">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Inativos</p>
            <p className="text-2xl font-bold">12</p>
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/2">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar por nome ou e-mail..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-white/60 transition-all">
              <Filter size={18} />
            </button>
            <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary">
              <option>Todos os Polos</option>
              <option>Polo I</option>
              <option>Polo II</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/2 text-[10px] font-bold uppercase tracking-widest text-white/40">
                <th className="px-6 py-4">Usuário</th>
                <th className="px-6 py-4">Nível</th>
                <th className="px-6 py-4">Polo</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-white/2 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold">{user.name}</p>
                        <p className="text-xs text-white/40">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase border ${getRoleBadge(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-white/60">Polo {user.polo}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'active' ? 'bg-white' : 'bg-white/20'}`} />
                      <span className="text-xs text-white/60 capitalize">{user.status === 'active' ? 'Ativo' : 'Inativo'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-primary transition-all">
                        <Mail size={16} />
                      </button>
                      <button className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-primary transition-all">
                        <Phone size={16} />
                      </button>
                      <button className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-white transition-all">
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
    </motion.div>
  );
};
