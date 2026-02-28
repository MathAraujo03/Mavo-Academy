import React from 'react';
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle2, 
  XCircle, 
  Bell, 
  Mic, 
  Play, 
  Square,
  ChevronRight,
  Star,
  BookOpen,
  Music,
  UserCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

export const TeacherDashboard: React.FC<{ selectedPolo?: 'I' | 'II' }> = ({ selectedPolo = 'I' }) => {
  const [isRecording, setIsRecording] = React.useState(false);
  const [time, setTime] = React.useState(0);

  const teacherName = selectedPolo === 'I' ? 'Prof. Ricardo' : 'Prof. Sarah';
  const agenda = selectedPolo === 'I' ? [
    { time: '14:00', student: 'Gabriel Silva', instrument: 'Violão', status: 'next' },
    { time: '15:00', student: 'Ana Clara', instrument: 'Piano', status: 'pending' },
    { time: '16:30', student: 'Lucas Mendes', instrument: 'Bateria', status: 'pending' },
    { time: '18:00', student: 'Beatriz Oliveira', instrument: 'Canto', status: 'pending' },
  ] : [
    { time: '10:00', student: 'Mariana Costa', instrument: 'Violino', status: 'next' },
    { time: '11:00', student: 'Juliana Lima', instrument: 'Canto', status: 'pending' },
    { time: '13:30', student: 'Felipe Rocha', instrument: 'Bateria', status: 'pending' },
    { time: '15:00', student: 'Carla Souza', instrument: 'Violino', status: 'pending' },
  ];

  React.useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => setTime(t => t + 1), 1000);
    } else {
      setTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">Olá, {teacherName} - Polo {selectedPolo}</h2>
          <p className="text-white/40 text-sm md:text-base">Você tem {agenda.length} aulas agendadas para hoje.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="glass-card px-4 py-2 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs md:text-sm font-bold">Próxima aula em 15min</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Agenda Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-5 md:p-8">
            <h3 className="text-lg md:text-xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="text-primary" size={20} />
              Agenda do Dia
            </h3>
            <div className="space-y-4">
              {agenda.map((item, i) => (
                <div key={i} className={cn(
                  "flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl border transition-all",
                  item.status === 'next' ? "bg-primary/10 border-primary/30" : "bg-white/5 border-white/5 hover:border-white/10"
                )}>
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-center min-w-[60px]">
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Início</p>
                      <p className="text-base md:text-lg font-display font-bold">{item.time}</p>
                    </div>
                    <div className="w-px h-10 bg-white/10" />
                    <div className="flex-1">
                      <p className="font-bold text-sm md:text-base">{item.student}</p>
                      <p className="text-xs text-white/40">{item.instrument}</p>
                    </div>
                  </div>
                  <button className={cn(
                    "w-full sm:w-auto px-4 py-2 rounded-xl text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all",
                    item.status === 'next' ? "bg-primary text-black" : "bg-white/5 text-white/60 hover:bg-white/10"
                  )}>
                    Iniciar Aula
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="glass-card p-5 md:p-6">
              <h4 className="text-[10px] md:text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Última Aula Realizada</h4>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="font-bold text-sm md:text-base">{selectedPolo === 'I' ? 'Mariana Costa' : 'Gabriel Silva'}</p>
                  <p className="text-xs text-white/40">Finalizada às 13:00</p>
                </div>
              </div>
            </div>
            <div className="glass-card p-5 md:p-6">
              <h4 className="text-[10px] md:text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Aulas a Repor</h4>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 flex items-center justify-center text-white/40 shrink-0">
                  <XCircle size={24} />
                </div>
                <div>
                  <p className="font-bold text-sm md:text-base">{selectedPolo === 'I' ? '2 Pendentes' : '1 Pendente'}</p>
                  <p className="text-xs text-white/40">Clique para agendar</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tools & Notifications Column */}
        <div className="space-y-6">
          {/* Recorder Tool */}
          <div className="glass-card p-5 md:p-8 bg-surface-dark border-primary/20">
            <h3 className="text-lg md:text-xl font-bold mb-6 flex items-center gap-2">
              <Mic className="text-primary" size={20} />
              Gravador de Aula
            </h3>
            <div className="flex flex-col items-center gap-6">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white/5 flex items-center justify-center relative">
                {isRecording && (
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="absolute inset-0 rounded-full bg-primary/20"
                  />
                )}
                <span className="text-xl md:text-2xl font-display font-bold z-10">{formatTime(time)}</span>
              </div>
              <button 
                onClick={() => setIsRecording(!isRecording)}
                className={cn(
                  "w-full py-3 md:py-4 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all text-sm md:text-base",
                  isRecording ? "bg-white/20 text-white" : "bg-primary text-black"
                )}
              >
                {isRecording ? <Square size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                {isRecording ? 'Parar Gravação' : 'Iniciar Gravação'}
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="glass-card p-5 md:p-6">
            <h3 className="text-[10px] md:text-xs font-bold text-white/40 uppercase tracking-widest mb-6 flex items-center justify-between">
              Notificações
              <Bell size={16} />
            </h3>
            <div className="space-y-4">
              {(selectedPolo === 'I' ? [
                { title: 'Nova Matrícula', desc: 'Aluno Lucas Mendes (Bateria)', type: 'new' },
                { title: 'Aviso da Escola', desc: 'Reunião pedagógica amanhã às 10h', type: 'info' },
                { title: 'Troca de Turma', desc: 'Ana Clara mudou para Piano II', type: 'change' },
              ] : [
                { title: 'Nova Matrícula', desc: 'Aluno Carla Souza (Violino)', type: 'new' },
                { title: 'Aviso da Escola', desc: 'Workshop de Canto no Sábado', type: 'info' },
              ]).map((notif, i) => (
                <div key={i} className="flex gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                  <div>
                    <p className="text-sm font-bold">{notif.title}</p>
                    <p className="text-xs text-white/40">{notif.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tools */}
          <div className="grid grid-cols-2 gap-4">
            <button className="glass-card p-4 flex flex-col items-center gap-2 hover:bg-white/10 transition-all group border border-white/10">
              <Music className="text-primary group-hover:scale-110 transition-transform" />
              <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest">Metrônomo</span>
            </button>
            <button className="glass-card p-4 flex flex-col items-center gap-2 hover:bg-white/10 transition-all group border border-white/10">
              <UserCheck className="text-primary group-hover:scale-110 transition-transform" />
              <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest">Presença QR</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
