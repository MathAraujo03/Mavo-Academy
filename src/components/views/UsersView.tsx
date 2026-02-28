import React from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  MoreVertical, 
  Mail, 
  Phone, 
  Shield, 
  MapPin,
  Filter
} from 'lucide-react';
import { motion } from 'framer-motion';

export const UsersView: React.FC<{ selectedPolo?: 'I' | 'II' }> = ({ selectedPolo = 'I' }) => {
  const allUsers = [
    { name: 'Ricardo Almeida', role: 'Professor', email: 'ricardo@mavoacademy.com', polo: 'I', status: 'Ativo' },
    { name: 'Maria Souza', role: 'Secretária', email: 'maria@mavoacademy.com', polo: 'I', status: 'Ativo' },
    { name: 'João Mídia', role: 'Mídia', email: 'joao@mavoacademy.com', polo: 'II', status: 'Ativo' },
    { name: 'Ana Paula', role: 'Professor', email: 'ana@mavoacademy.com', polo: 'II', status: 'Férias' },
    { name: 'Carlos Lima', role: 'Admin', email: 'carlos@mavoacademy.com', polo: 'I', status: 'Ativo' },
    { name: 'Beatriz Costa', role: 'Secretária', email: 'beatriz@mavoacademy.com', polo: 'II', status: 'Inativo' },
    { name: 'Marcos Oliveira', role: 'Professor', email: 'marcos@mavoacademy.com', polo: 'I', status: 'Ativo' },
    { name: 'Sarah Mendes', role: 'Professor', email: 'sarah@mavoacademy.com', polo: 'II', status: 'Ativo' },
  ];

  const filteredUsers = allUsers.filter(user => user.polo === selectedPolo);

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">Gestão de Usuários - Polo {selectedPolo}</h2>
          <p className="text-white/40 text-sm md:text-base">Gerencie administradores, professores e funcionários.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-primary py-2 px-4 text-xs md:text-sm flex items-center gap-2">
            <UserPlus size={18} />
            <span className="hidden sm:inline">Novo Usuário</span>
            <span className="sm:hidden">Novo</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por nome, e-mail ou cargo..." 
            className="input-field w-full pl-12 text-sm"
          />
        </div>
        <button className="bg-white/5 hover:bg-white/10 text-white px-6 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 border border-white/10">
          <Filter size={18} />
          Filtros
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {filteredUsers.map((user, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-5 md:p-6 group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full -mr-6 -mt-6 transition-all group-hover:bg-primary/10" />
            
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary font-bold text-xl md:text-2xl border border-primary/20">
                {user.name.charAt(0)}
              </div>
              <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
                <MoreVertical size={18} />
              </button>
            </div>

            <div className="mb-6">
              <h3 className="text-base md:text-lg font-bold mb-1 truncate">{user.name}</h3>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-[9px] md:text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  user.role === 'Admin' ? 'bg-white/20 text-white' :
                  user.role === 'Professor' ? 'bg-white/10 text-white/80' :
                  user.role === 'Secretária' ? 'bg-white/5 text-white/60' :
                  'bg-white/5 text-white/40'
                }`}>
                  {user.role}
                </span>
                <span className="text-[9px] md:text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-white/5 text-white/40">
                  Polo {user.polo}
                </span>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-3 text-xs md:text-sm text-white/40 truncate">
                <Mail size={14} />
                <span className="truncate">{user.email}</span>
              </div>
              <div className="flex items-center gap-3 text-xs md:text-sm text-white/40">
                <Phone size={14} />
                <span>(16) 99876-5432</span>
              </div>
            </div>

            <div className="pt-4 md:pt-6 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  user.status === 'Ativo' ? 'bg-white' : 
                  user.status === 'Férias' ? 'bg-white/40' : 
                  'bg-white/10'
                }`} />
                <span className="text-[10px] md:text-xs font-semibold text-white/40">{user.status}</span>
              </div>
              <button className="text-[10px] md:text-xs text-primary font-bold uppercase tracking-widest hover:underline">Ver Perfil</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
