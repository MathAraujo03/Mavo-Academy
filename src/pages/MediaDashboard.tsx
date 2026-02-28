import React from 'react';
import { 
  Instagram, 
  Calendar, 
  Clock, 
  Plus, 
  Filter, 
  MoreVertical, 
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  BarChart3
} from 'lucide-react';
import { motion } from 'framer-motion';

export const MediaDashboard: React.FC<{ selectedPolo?: 'I' | 'II' }> = ({ selectedPolo = 'I' }) => {
  const stats = selectedPolo === 'I' ? {
    posts: '12 / 20',
    engagement: '+18.4%',
    campaign: 'Workshop'
  } : {
    posts: '8 / 15',
    engagement: '+12.1%',
    campaign: 'Inauguração'
  };

  const planning = selectedPolo === 'I' ? [
    { day: 'Segunda', title: 'Dica Técnica: Palhetada', status: 'posted', time: '10:00' },
    { day: 'Terça', title: 'Bastidores: Aula de Piano', status: 'pending', time: '14:30' },
    { day: 'Quarta', title: 'Depoimento Aluno Polo I', status: 'pending', time: '18:00' },
    { day: 'Quinta', title: 'Live: Teoria Musical', status: 'rescheduled', time: '19:00' },
  ] : [
    { day: 'Segunda', title: 'Tour Polo II', status: 'posted', time: '09:00' },
    { day: 'Quarta', title: 'Destaque: Prof. Sarah', status: 'pending', time: '15:00' },
    { day: 'Sexta', title: 'Promoção Novos Alunos', status: 'pending', time: '11:00' },
    { day: 'Sábado', title: 'Evento de Abertura', status: 'pending', time: '14:00' },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">Marketing & Mídia - Polo {selectedPolo}</h2>
          <p className="text-white/40 text-sm md:text-base">Planejamento estratégico Mavo.</p>
        </div>
        <button className="btn-primary flex items-center gap-2 py-2 px-4 text-xs md:text-sm">
          <Plus size={20} />
          Novo Post
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="glass-card p-5 md:p-6 flex items-center gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0">
            <Instagram size={24} />
          </div>
          <div>
            <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Posts este mês</p>
            <h4 className="text-xl md:text-2xl font-display font-bold">{stats.posts}</h4>
          </div>
        </div>
        <div className="glass-card p-5 md:p-6 flex items-center gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <BarChart3 size={24} />
          </div>
          <div>
            <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Engajamento</p>
            <h4 className="text-xl md:text-2xl font-display font-bold">{stats.engagement}</h4>
          </div>
        </div>
        <div className="glass-card p-5 md:p-6 flex items-center gap-4">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Próxima Campanha</p>
            <h4 className="text-xl md:text-2xl font-display font-bold">{stats.campaign}</h4>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Planner Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-5 md:p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg md:text-xl font-bold flex items-center gap-2">
                <Calendar className="text-primary" size={20} />
                Planejamento Semanal
              </h3>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-white/5 rounded-lg text-white/40 border border-white/10"><Filter size={18} /></button>
                <button className="p-2 hover:bg-white/5 rounded-lg text-white/40 border border-white/10"><MoreVertical size={18} /></button>
              </div>
            </div>

            <div className="space-y-4">
              {planning.map((post, i) => (
                <div key={i} className="group flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all">
                  <div className="text-left sm:text-center min-w-[80px]">
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{post.day}</p>
                    <p className="text-sm font-bold text-primary">{post.time}</p>
                  </div>
                  <div className="hidden sm:block w-px h-8 bg-white/10" />
                  <div className="flex-1">
                    <h4 className="font-bold group-hover:text-primary transition-colors text-sm md:text-base">{post.title}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={cn(
                        "text-[9px] md:text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full",
                        post.status === 'posted' ? "bg-white/20 text-white" : 
                        post.status === 'rescheduled' ? "bg-white/10 text-white/60" : "bg-white/5 text-white/40"
                      )}>
                        {post.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-2">
                    <button className="p-2 hover:bg-white/10 rounded-lg text-white/40"><ImageIcon size={18} /></button>
                    <button className="btn-primary py-1.5 px-4 text-[10px] md:text-xs">Editar</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content Details Column */}
        <div className="space-y-6">
          <div className="glass-card p-5 md:p-8">
            <h3 className="text-lg md:text-xl font-bold mb-6">Próximo Conteúdo</h3>
            <div className="aspect-square rounded-2xl bg-white/5 border border-white/10 mb-6 flex items-center justify-center group cursor-pointer overflow-hidden relative">
              <ImageIcon size={48} className="text-white/10 group-hover:scale-110 transition-transform" />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-black font-bold text-sm">Upload de Arte</span>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2 block">Descrição / Legenda</label>
                <textarea 
                  className="input-field w-full h-32 resize-none text-sm"
                  placeholder="Escreva a legenda aqui..."
                />
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Status</span>
                <div className="flex items-center gap-2 text-white/60">
                  <AlertCircle size={14} />
                  <span className="text-xs font-bold">Pendente</span>
                </div>
              </div>
              <button className="btn-primary w-full py-3 text-sm">Salvar Planejamento</button>
            </div>
          </div>

          <div className="glass-card p-5 md:p-6 bg-primary/5 border-primary/20">
            <h4 className="text-[10px] md:text-xs font-bold text-primary uppercase tracking-widest mb-4">Dica de Engajamento</h4>
            <p className="text-xs md:text-sm text-white/60 leading-relaxed">
              {selectedPolo === 'I' 
                ? 'Vídeos curtos (Reels) mostrando a evolução dos alunos têm tido 40% mais alcance que fotos estáticas.'
                : 'O público do Polo II reage melhor a conteúdos de bastidores e depoimentos de professores.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
