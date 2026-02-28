import React, { useState } from 'react';
import { 
  Users, 
  DollarSign, 
  Calendar, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ArrowUpRight,
  Download,
  CreditCard
} from 'lucide-react';
import { motion } from 'framer-motion';

interface StaffPaymentsViewProps {
  selectedPolo: 'I' | 'II';
}

export const StaffPaymentsView: React.FC<StaffPaymentsViewProps> = ({ selectedPolo }) => {
  const [filter, setFilter] = useState('all');

  const staffData = [
    { id: 1, name: 'Ricardo Almeida', role: 'Professor', salary: 3500, status: 'Pago', date: '25/02/2026', polo: 'I' },
    { id: 2, name: 'Maria Souza', role: 'Secretária', salary: 2800, status: 'Pendente', date: '-', polo: 'I' },
    { id: 3, name: 'João Mídia', role: 'Mídia', salary: 3200, status: 'Pago', date: '24/02/2026', polo: 'II' },
    { id: 4, name: 'Ana Paula', role: 'Professor', salary: 3800, status: 'Pago', date: '26/02/2026', polo: 'II' },
    { id: 5, name: 'Carlos Lima', role: 'Coordenador', salary: 5500, status: 'Atrasado', date: '-', polo: 'I' },
    { id: 6, name: 'Beatriz Costa', role: 'Secretária', salary: 2800, status: 'Pago', date: '27/02/2026', polo: 'II' },
    { id: 7, name: 'Marcos Oliveira', role: 'Professor', salary: 3400, status: 'Pago', date: '25/02/2026', polo: 'I' },
    { id: 8, name: 'Sarah Mendes', role: 'Professor', salary: 3600, status: 'Pago', date: '26/02/2026', polo: 'II' },
  ];

  const filteredStaff = staffData.filter(staff => 
    staff.polo === selectedPolo && 
    (filter === 'all' || staff.status.toLowerCase() === filter.toLowerCase())
  );

  const totalPayroll = filteredStaff.reduce((acc, curr) => acc + curr.salary, 0);
  const paidCount = filteredStaff.filter(s => s.status === 'Pago').length;

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold">Pagamentos de Funcionários - Polo {selectedPolo}</h2>
          <p className="text-white/40 text-sm md:text-base">Gestão de folha de pagamento e honorários.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <button className="bg-white/5 hover:bg-white/10 text-white px-3 md:px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center gap-2 border border-white/10">
            <Download size={16} />
            <span className="hidden sm:inline">Holerites</span>
          </button>
          <button className="btn-primary py-2 px-4 text-xs md:text-sm flex items-center gap-2">
            <CreditCard size={16} />
            Processar Lote
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="glass-card p-5 md:p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-2 md:p-3 bg-primary/10 text-primary rounded-xl">
              <DollarSign size={20} md:size={24} />
            </div>
            <div>
              <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Total Folha (Polo {selectedPolo})</p>
              <h3 className="text-xl md:text-2xl font-bold">R$ {totalPayroll.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h3>
            </div>
          </div>
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-primary" style={{ width: `${(paidCount / (filteredStaff.length || 1)) * 100}%` }} />
          </div>
          <p className="text-[10px] text-white/40 mt-2 font-bold uppercase tracking-widest">
            {paidCount} de {filteredStaff.length} pagamentos realizados
          </p>
        </div>

        <div className="glass-card p-5 md:p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-2 md:p-3 bg-white/10 text-white rounded-xl">
              <CheckCircle2 size={20} md:size={24} />
            </div>
            <div>
              <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Pagos</p>
              <h3 className="text-xl md:text-2xl font-bold">{paidCount}</h3>
            </div>
          </div>
          <p className="text-[10px] md:text-xs text-white/60 font-medium">Tudo em dia para estes funcionários</p>
        </div>

        <div className="glass-card p-5 md:p-6 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-2 md:p-3 bg-white/5 text-white/40 rounded-xl">
              <AlertCircle size={20} md:size={24} />
            </div>
            <div>
              <p className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-widest">Pendentes/Atrasados</p>
              <h3 className="text-xl md:text-2xl font-bold">{filteredStaff.length - paidCount}</h3>
            </div>
          </div>
          <p className="text-[10px] md:text-xs text-white/20 font-medium">Requer atenção imediata</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text" 
            placeholder="Buscar funcionário..." 
            className="input-field w-full pl-12 text-sm"
          />
        </div>
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 overflow-x-auto no-scrollbar">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 rounded-lg text-[10px] md:text-xs font-bold transition-all whitespace-nowrap ${filter === 'all' ? 'bg-primary text-black' : 'text-white/40 hover:text-white'}`}
          >
            Todos
          </button>
          <button 
            onClick={() => setFilter('pago')}
            className={`px-4 py-1.5 rounded-lg text-[10px] md:text-xs font-bold transition-all whitespace-nowrap ${filter === 'pago' ? 'bg-primary text-black' : 'text-white/40 hover:text-white'}`}
          >
            Pagos
          </button>
          <button 
            onClick={() => setFilter('pendente')}
            className={`px-4 py-1.5 rounded-lg text-[10px] md:text-xs font-bold transition-all whitespace-nowrap ${filter === 'pendente' ? 'bg-primary text-black' : 'text-white/40 hover:text-white'}`}
          >
            Pendentes
          </button>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[600px]">
            <thead>
              <tr className="bg-white/5 text-[10px] uppercase tracking-widest font-bold text-white/40">
                <th className="px-6 py-4">Funcionário</th>
                <th className="px-6 py-4">Cargo</th>
                <th className="px-6 py-4">Salário Base</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Data Pagto.</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredStaff.map((staff) => (
                <tr key={staff.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                        {staff.name.charAt(0)}
                      </div>
                      <span className="text-sm font-medium">{staff.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-white/60">{staff.role}</td>
                  <td className="px-6 py-4 text-sm font-bold">R$ {staff.salary.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[9px] md:text-[10px] font-bold uppercase px-2 py-1 rounded-full ${
                      staff.status === 'Pago' ? 'bg-white/20 text-white' : 
                      staff.status === 'Pendente' ? 'bg-white/10 text-white/60' : 
                      'bg-white/5 text-white/40'
                    }`}>
                      {staff.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-white/40">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} />
                      {staff.date}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="btn-primary py-1 px-3 text-[10px] opacity-0 group-hover:opacity-100 transition-all">
                      Pagar Agora
                    </button>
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
