import React from 'react';
import { 
  Calendar, 
  Clock, 
  DollarSign, 
  FileText, 
  Bell, 
  ChevronRight,
  Music,
  Star,
  Download
} from 'lucide-react';
import { motion } from 'framer-motion';

export const StudentDashboard: React.FC<{ selectedPolo?: 'I' | 'II' }> = ({ selectedPolo = 'I' }) => {
  const studentName = selectedPolo === 'I' ? 'Gabriel' : 'Mariana';
  const instrument = selectedPolo === 'I' ? 'Violão Popular' : 'Violino Clássico';
  const teacher = selectedPolo === 'I' ? 'Prof. Ricardo' : 'Prof. Sarah';
  const nextClassTime = selectedPolo === 'I' ? '14:00' : '09:00';

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">Olá, {studentName} - Polo {selectedPolo}</h2>
          <p className="text-white/40 text-sm md:text-base">Sua próxima aula de {instrument.split(' ')[0]} é hoje às {nextClassTime}.</p>
        </div>
        <button className="btn-primary flex items-center gap-2 py-2 px-4 text-xs md:text-sm">
          <Calendar size={20} />
          Solicitar Reposição
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          {/* Next Class Card */}
          <div className="glass-card p-6 md:p-8 bg-primary text-black relative overflow-hidden group">
            <Music className="absolute right-[-20px] bottom-[-20px] text-black/5 w-48 h-48 md:w-64 md:h-64 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
            <div className="relative z-10">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-black/10 px-2 py-1 rounded-full mb-4 inline-block">Próxima Aula</span>
              <h3 className="text-2xl md:text-4xl font-display font-bold mb-2">{instrument}</h3>
              <p className="text-black/60 font-medium mb-6 md:mb-8">Com {teacher} • Polo {selectedPolo}</p>
              
              <div className="flex flex-wrap items-center gap-6 md:gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-black/10 flex items-center justify-center shrink-0">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-black/40">Data</p>
                    <p className="font-bold text-sm md:text-base">Hoje, 27 Fev</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-black/10 flex items-center justify-center shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-black/40">Horário</p>
                    <p className="font-bold text-sm md:text-base">{nextClassTime} - {selectedPolo === 'I' ? '15:00' : '10:00'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* History */}
          <div className="glass-card p-6 md:p-8">
            <h3 className="text-lg md:text-xl font-bold mb-6">Histórico de Aulas</h3>
            <div className="space-y-4">
              {[
                { date: '20 Fev', title: selectedPolo === 'I' ? 'Escalas Maiores' : 'Postura e Arco', status: 'Realizada', rating: 5 },
                { date: '13 Fev', title: selectedPolo === 'I' ? 'Acordes com Sétima' : 'Primeira Posição', status: 'Realizada', rating: 4 },
                { date: '06 Fev', title: selectedPolo === 'I' ? 'Ritmos Brasileiros' : 'Afinação Básica', status: 'Realizada', rating: 5 },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="text-center min-w-[50px]">
                      <p className="text-[10px] font-bold text-white/40 uppercase">{item.date.split(' ')[1]}</p>
                      <p className="text-base md:text-lg font-display font-bold">{item.date.split(' ')[0]}</p>
                    </div>
                    <div className="w-px h-8 bg-white/10" />
                    <div>
                      <p className="font-bold text-sm md:text-base">{item.title}</p>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, star) => (
                          <Star key={star} size={10} className={star < item.rating ? "text-primary fill-primary" : "text-white/10"} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <button className="text-white/40 hover:text-primary transition-colors">
                    <ChevronRight size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side Column */}
        <div className="space-y-6">
          {/* Financial Status */}
          <div className="glass-card p-6 md:p-8">
            <h3 className="text-lg md:text-xl font-bold mb-6 flex items-center gap-2">
              <DollarSign className="text-primary" size={20} />
              Financeiro
            </h3>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/20 mb-6">
              <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest mb-1">Status</p>
              <p className="text-base md:text-lg font-bold text-white">Mensalidade em Dia</p>
              <p className="text-xs text-white/40 mt-1">Próximo vencimento: 10/03</p>
            </div>
            <button className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-xs md:text-sm font-bold hover:bg-white/10 transition-all">
              Ver Faturas
            </button>
          </div>

          {/* Contract */}
          <div className="glass-card p-6 md:p-8">
            <h3 className="text-lg md:text-xl font-bold mb-6 flex items-center gap-2">
              <FileText className="text-primary" size={20} />
              Documentos
            </h3>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 group cursor-pointer hover:border-primary/30 transition-all">
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-white/40 group-hover:text-primary transition-colors shrink-0" />
                <div>
                  <p className="text-sm font-bold">Contrato Digital</p>
                  <p className="text-[10px] text-white/40 font-bold uppercase">Assinado em 15/01</p>
                </div>
              </div>
              <Download size={18} className="text-white/20 group-hover:text-primary transition-colors shrink-0" />
            </div>
          </div>

          {/* Notifications */}
          <div className="glass-card p-5 md:p-6">
            <h3 className="text-[10px] md:text-xs font-bold text-white/40 uppercase tracking-widest mb-6 flex items-center justify-between">
              Avisos
              <Bell size={16} />
            </h3>
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                <p className="text-sm font-bold">Recesso de Carnaval</p>
                <p className="text-xs text-white/40">Não haverá aulas entre 01/03 e 05/03.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
