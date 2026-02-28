import React from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  MapPin, 
  ChevronLeft, 
  ChevronRight,
  Plus,
  MoreVertical,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

export const ScheduleView: React.FC<{ selectedPolo?: 'I' | 'II' }> = ({ selectedPolo = 'I' }) => {
  const hours = Array.from({ length: 12 }, (_, i) => i + 8); // 8:00 to 19:00
  const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const classesPoloI = [
    { day: 'Seg', hour: 10, student: 'Gabriel Silva', instrument: 'Violão', room: 'Sala 02', color: 'white' },
    { day: 'Qua', hour: 14, student: 'Ana Oliveira', instrument: 'Piano', room: 'Sala 01', color: 'gray' },
    { day: 'Sex', hour: 16, student: 'Pedro Rocha', instrument: 'Guitarra', room: 'Sala 04', color: 'gray' },
  ];

  const classesPoloII = [
    { day: 'Ter', hour: 11, student: 'Lucas Santos', instrument: 'Bateria', room: 'Sala A', color: 'white' },
    { day: 'Qui', hour: 15, student: 'Juliana Lima', instrument: 'Canto', room: 'Sala B', color: 'gray' },
    { day: 'Sáb', hour: 9, student: 'Mariana Costa', instrument: 'Violino', room: 'Sala C', color: 'gray' },
  ];

  const classes = selectedPolo === 'I' ? classesPoloI : classesPoloII;

  const stats = selectedPolo === 'I' ? {
    confirmed: 42,
    absences: 3,
    free: 18
  } : {
    confirmed: 35,
    absences: 5,
    free: 24
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">Agenda de Aulas - Polo {selectedPolo}</h2>
          <p className="text-white/40 text-sm md:text-base">Controle de horários, salas e disponibilidades.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
            <button className="p-2 hover:bg-white/10 rounded-lg text-white/40"><ChevronLeft size={18} /></button>
            <div className="px-3 md:px-4 flex items-center text-xs md:text-sm font-bold">23 - 28 Fev, 2026</div>
            <button className="p-2 hover:bg-white/10 rounded-lg text-white/40"><ChevronRight size={18} /></button>
          </div>
          <button className="btn-primary py-2 px-4 text-xs md:text-sm flex items-center gap-2">
            <Plus size={18} />
            Novo Horário
          </button>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header */}
            <div className="grid grid-cols-7 border-b border-white/5">
              <div className="p-4 border-r border-white/5" />
              {days.map(day => (
                <div key={day} className="p-4 text-center border-r border-white/5 last:border-r-0">
                  <p className="text-[10px] font-bold uppercase text-white/40 tracking-widest mb-1">{day}</p>
                  <p className="text-sm font-bold">2{days.indexOf(day) + 3}</p>
                </div>
              ))}
            </div>

            {/* Grid */}
            <div className="relative">
              {hours.map(hour => (
                <div key={hour} className="grid grid-cols-7 border-b border-white/5 last:border-b-0 h-20">
                  <div className="p-2 border-r border-white/5 flex items-start justify-center">
                    <span className="text-[10px] font-bold text-white/20">{hour}:00</span>
                  </div>
                  {days.map(day => {
                    const classItem = classes.find(c => c.day === day && c.hour === hour);
                    return (
                      <div key={`${day}-${hour}`} className="p-1 border-r border-white/5 last:border-r-0 relative group">
                        {classItem && (
                            <div className={`absolute inset-1 rounded-lg p-2 z-10 cursor-pointer transition-all ${
                              classItem.color === 'white' ? 'bg-white/20 border border-white/30 hover:bg-white/30' :
                              'bg-white/5 border border-white/10 hover:bg-white/15'
                            }`}>
                              <p className={`text-[10px] font-bold truncate ${
                                classItem.color === 'white' ? 'text-white' : 'text-white/60'
                              }`}>{classItem.student}</p>
                              <p className="text-[8px] text-white/40 truncate">{classItem.instrument} • {classItem.room}</p>
                            </div>
                        )}
                        <button className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 bg-white/5 flex items-center justify-center transition-all">
                          <Plus size={16} className="text-white/20" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        <div className="glass-card p-5 md:p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2 text-sm md:text-base">
            <CheckCircle2 className="text-white" size={18} />
            Aulas Confirmadas
          </h3>
          <p className="text-xl md:text-2xl font-bold">{stats.confirmed}</p>
          <p className="text-[10px] md:text-xs text-white/40">Nesta semana</p>
        </div>
        <div className="glass-card p-5 md:p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2 text-sm md:text-base">
            <XCircle className="text-white/40" size={18} />
            Faltas/Cancelamentos
          </h3>
          <p className="text-xl md:text-2xl font-bold">{stats.absences}</p>
          <p className="text-[10px] md:text-xs text-white/40">Nesta semana</p>
        </div>
        <div className="glass-card p-5 md:p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2 text-sm md:text-base">
            <Clock className="text-primary" size={18} />
            Horários Livres
          </h3>
          <p className="text-xl md:text-2xl font-bold">{stats.free}</p>
          <p className="text-[10px] md:text-xs text-white/40">Disponíveis para matrícula</p>
        </div>
      </div>
    </div>
  );
};
