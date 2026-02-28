import React from 'react';
import { 
  Instagram, 
  Calendar, 
  Plus, 
  Filter, 
  MoreVertical, 
  Image as ImageIcon, 
  Video, 
  MessageSquare,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';

export const PlannerView: React.FC<{ selectedPolo?: 'I' | 'II' }> = ({ selectedPolo = 'I' }) => {
  const postsPoloI = [
    { title: 'Dica do Prof: Postura no Violão', date: 'Hoje, 18:00', type: 'Reels', status: 'Pronto', img: 'https://picsum.photos/seed/guitar/800/400' },
    { title: 'Depoimento Aluno Gabriel', date: 'Amanhã, 10:00', type: 'Feed', status: 'Em Produção', img: 'https://picsum.photos/seed/student/800/400' },
    { title: 'Evento: Recital de Inverno', date: '02 Mar, 15:00', type: 'Stories', status: 'Pendente', img: 'https://picsum.photos/seed/concert/800/400' },
  ];

  const postsPoloII = [
    { title: 'Bastidores: Aula de Bateria', date: 'Hoje, 19:30', type: 'Stories', status: 'Pronto', img: 'https://picsum.photos/seed/drums/800/400' },
    { title: 'Novo Instrumento: Saxofone', date: 'Amanhã, 14:00', type: 'Feed', status: 'Pronto', img: 'https://picsum.photos/seed/sax/800/400' },
    { title: 'Workshop de Canto Popular', date: '05 Mar, 09:00', type: 'Reels', status: 'Em Produção', img: 'https://picsum.photos/seed/singing/800/400' },
  ];

  const ideasPoloI = [
    { title: 'Série: Evolução em 30 dias', icon: Video },
    { title: 'Playlist da Semana', icon: ImageIcon },
    { title: 'FAQ: Como escolher instrumento', icon: MessageSquare },
  ];

  const ideasPoloII = [
    { title: 'Tour pelo Polo II', icon: Video },
    { title: 'Destaque do Mês: Prof. Sarah', icon: ImageIcon },
    { title: 'Benefícios da Música na Infância', icon: MessageSquare },
  ];

  const posts = selectedPolo === 'I' ? postsPoloI : postsPoloII;
  const ideas = selectedPolo === 'I' ? ideasPoloI : ideasPoloII;
  const progress = selectedPolo === 'I' ? 80 : 60;
  const metaText = selectedPolo === 'I' ? 'Fevereiro: 12/15 publicações' : 'Fevereiro: 9/15 publicações';

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">Planejador de Mídia - Polo {selectedPolo}</h2>
          <p className="text-white/40 text-sm md:text-base">Gestão de conteúdo para redes sociais e marketing.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <button className="bg-white/5 hover:bg-white/10 text-white px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-2 border border-white/10">
            <Calendar size={18} />
            <span className="hidden sm:inline">Ver Calendário</span>
            <span className="sm:hidden">Calendário</span>
          </button>
          <button className="btn-primary py-2 px-4 text-xs md:text-sm flex items-center gap-2">
            <Plus size={18} />
            Novo Post
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg md:text-xl font-bold flex items-center gap-2">
            <Clock className="text-primary" size={20} />
            Próximas Publicações
          </h3>
          
          {posts.map((post, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card overflow-hidden group"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-48 h-32 relative overflow-hidden">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold uppercase text-primary">
                    {post.type}
                  </div>
                </div>
                <div className="flex-1 p-4 md:p-6 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-base md:text-lg mb-1">{post.title}</h4>
                      <p className="text-xs md:text-sm text-white/40 flex items-center gap-2">
                        <Calendar size={14} />
                        {post.date}
                      </p>
                    </div>
                    <button className="p-2 hover:bg-white/5 rounded-lg text-white/20">
                      <MoreVertical size={20} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <span className={`text-[9px] md:text-[10px] font-bold uppercase px-2 py-1 rounded-full ${
                      post.status === 'Pronto' ? 'bg-white/20 text-white' :
                      post.status === 'Em Produção' ? 'bg-white/10 text-white/80' :
                      'bg-white/5 text-white/40'
                    }`}>
                      {post.status}
                    </span>
                    <button className="text-[10px] md:text-xs text-primary font-bold uppercase tracking-widest flex items-center gap-1 hover:underline">
                      Editar <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6 md:space-y-8">
          <div className="glass-card p-5 md:p-6">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Instagram className="text-primary" size={20} />
              Ideias & Rascunhos
            </h3>
            <div className="space-y-4">
              {ideas.map((idea, i) => (
                <div key={i} className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-primary/20 transition-all cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/5 rounded-lg text-white/40 group-hover:text-primary transition-colors">
                      <idea.icon size={18} />
                    </div>
                    <span className="text-sm font-medium">{idea.title}</span>
                  </div>
                </div>
              ))}
              <button className="w-full py-3 border border-dashed border-white/10 rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-widest text-white/20 hover:text-white hover:border-white/20 transition-all">
                + Nova Ideia
              </button>
            </div>
          </div>

          <div className="glass-card p-5 md:p-6 bg-primary/5 border-primary/20">
            <h3 className="text-lg font-bold mb-2">Meta de Posts</h3>
            <p className="text-xs text-white/40 mb-6">{metaText}</p>
            <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
            <div className="flex items-center gap-2 text-xs text-white/60 font-bold">
              <CheckCircle2 size={14} />
              <span>{progress >= 70 ? 'No caminho certo!' : 'Quase lá!'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
