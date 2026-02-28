import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Download, 
  Filter, 
  ArrowUpRight, 
  ArrowDownRight, 
  Plus, 
  Search,
  MoreVertical,
  Trash2,
  Edit2,
  CheckCircle2,
  Clock,
  X
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Transaction {
  id: number;
  desc: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending';
  paymentMethod: string;
}

export const AdminFinancialView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'incomes' | 'expenses'>('dashboard');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    desc: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: '',
    paymentMethod: '',
    status: 'completed' as 'completed' | 'pending'
  });

  const chartData = [
    { name: 'Jan', receita: 45000, despesa: 32000 },
    { name: 'Fev', receita: 52000, despesa: 34000 },
    { name: 'Mar', receita: 48000, despesa: 31000 },
    { name: 'Abr', receita: 61000, despesa: 38000 },
    { name: 'Mai', receita: 55000, despesa: 35000 },
    { name: 'Jun', receita: 67000, despesa: 41000 },
  ];

  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, desc: 'Mensalidade - Ana Costa', type: 'income', category: 'Mensalidade', amount: 350, date: '2024-06-20', status: 'completed', paymentMethod: 'Cartão de Crédito' },
    { id: 2, desc: 'Aluguel Polo I', type: 'expense', category: 'Infraestrutura', amount: 4500, date: '2024-06-18', status: 'completed', paymentMethod: 'Boleto' },
    { id: 3, desc: 'Mensalidade - Lucas Mendes', type: 'income', category: 'Mensalidade', amount: 350, date: '2024-06-17', status: 'pending', paymentMethod: 'Pix' },
    { id: 4, desc: 'Energia Elétrica Polo II', type: 'expense', category: 'Utilidades', amount: 840, date: '2024-06-15', status: 'completed', paymentMethod: 'Débito Automático' },
    { id: 5, desc: 'Compra de Instrumentos', type: 'expense', category: 'Equipamentos', amount: 2100, date: '2024-06-12', status: 'completed', paymentMethod: 'Transferência' },
    { id: 6, desc: 'Venda de Apostilas', type: 'income', category: 'Material Didático', amount: 1200, date: '2024-06-10', status: 'completed', paymentMethod: 'Dinheiro' },
    { id: 7, desc: 'Internet Fibra', type: 'expense', category: 'Utilidades', amount: 250, date: '2024-06-08', status: 'completed', paymentMethod: 'Boleto' },
    { id: 8, desc: 'Patrocínio Evento', type: 'income', category: 'Marketing', amount: 5000, date: '2024-06-05', status: 'completed', paymentMethod: 'Transferência' },
  ]);

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.desc.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         t.category.toLowerCase().includes(searchTerm.toLowerCase());
    if (activeTab === 'dashboard') return matchesSearch;
    if (activeTab === 'incomes') return matchesSearch && t.type === 'income';
    if (activeTab === 'expenses') return matchesSearch && t.type === 'expense';
    return matchesSearch;
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalIncomes = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncomes - totalExpenses;

  const handleOpenAddModal = () => {
    setEditingTransaction(null);
    setFormData({
      desc: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      category: '',
      paymentMethod: '',
      status: 'completed'
    });
    setShowAddModal(true);
  };

  const handleEdit = (t: Transaction) => {
    setEditingTransaction(t);
    setFormData({
      desc: t.desc,
      amount: t.amount.toString(),
      date: t.date,
      category: t.category,
      paymentMethod: t.paymentMethod,
      status: t.status
    });
    setShowAddModal(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta transação?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTransaction: Transaction = {
      id: editingTransaction ? editingTransaction.id : Math.max(0, ...transactions.map(t => t.id)) + 1,
      desc: formData.desc,
      type: editingTransaction ? editingTransaction.type : (activeTab === 'expenses' ? 'expense' : 'income'),
      category: formData.category,
      amount: parseFloat(formData.amount),
      date: formData.date,
      status: formData.status,
      paymentMethod: formData.paymentMethod
    };

    if (editingTransaction) {
      setTransactions(prev => prev.map(t => t.id === editingTransaction.id ? newTransaction : t));
    } else {
      setTransactions(prev => [...prev, newTransaction]);
    }
    setShowAddModal(false);
  };

  const renderDashboard = () => (

    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-card p-6 border-l-4 border-white">
          <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Saldo Total</p>
          <p className="text-2xl font-bold">R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          <div className="flex items-center gap-1 text-white/60 text-xs mt-2">
            <TrendingUp size={14} />
            <span>+12.5% este mês</span>
          </div>
        </div>
        <div className="glass-card p-6 border-l-4 border-white/60">
          <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Receitas</p>
          <p className="text-2xl font-bold">R$ {totalIncomes.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          <div className="flex items-center gap-1 text-white/60 text-xs mt-2">
            <TrendingUp size={14} />
            <span>+8.2%</span>
          </div>
        </div>
        <div className="glass-card p-6 border-l-4 border-white/20">
          <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Despesas</p>
          <p className="text-2xl font-bold">R$ {totalExpenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          <div className="flex items-center gap-1 text-white/40 text-xs mt-2">
            <TrendingDown size={14} />
            <span>+4.1%</span>
          </div>
        </div>
        <div className="glass-card p-6 border-l-4 border-white/10">
          <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Inadimplência</p>
          <p className="text-2xl font-bold">8.4%</p>
          <div className="flex items-center gap-1 text-white/30 text-xs mt-2">
            <TrendingUp size={14} />
            <span>+1.2%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-8">
          <h3 className="text-lg font-bold mb-8">Fluxo de Caixa</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFFFFF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FFFFFF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `R$${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#151619', border: '1px solid #ffffff10', borderRadius: '12px' }}
                  itemStyle={{ color: '#FFFFFF' }}
                />
                <Area type="monotone" dataKey="receita" stroke="#FFFFFF" strokeWidth={3} fillOpacity={1} fill="url(#colorReceita)" />
                <Area type="monotone" dataKey="despesa" stroke="#ffffff40" strokeWidth={2} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold">Resumo por Categoria</h3>
          </div>
          <div className="space-y-6">
            {[
              { label: 'Mensalidades', value: 75, color: 'bg-white' },
              { label: 'Infraestrutura', value: 45, color: 'bg-white/60' },
              { label: 'Salários', value: 60, color: 'bg-white/40' },
              { label: 'Marketing', value: 25, color: 'bg-white/20' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/60">{item.label}</span>
                  <span className="font-bold">{item.value}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${item.color} transition-all duration-1000`} 
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderTransactionList = () => (
    <div className="glass-card overflow-hidden">
      <div className="p-6 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input 
            type="text"
            placeholder="Buscar transações..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-12 pr-4 text-sm focus:outline-none focus:border-white/20 transition-all"
          />
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all text-white/60">
            <Filter size={18} />
          </button>
          <button 
            onClick={handleOpenAddModal}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={18} />
            Nova {activeTab === 'incomes' ? 'Entrada' : 'Saída'}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/2 border-b border-white/5">
              <th className="px-6 py-4 text-xs font-bold text-white/40 uppercase tracking-widest">Descrição</th>
              <th className="px-6 py-4 text-xs font-bold text-white/40 uppercase tracking-widest">Categoria</th>
              <th className="px-6 py-4 text-xs font-bold text-white/40 uppercase tracking-widest">Data</th>
              <th className="px-6 py-4 text-xs font-bold text-white/40 uppercase tracking-widest">Valor</th>
              <th className="px-6 py-4 text-xs font-bold text-white/40 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-white/40 uppercase tracking-widest">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredTransactions.map((t) => (
              <tr key={t.id} className="hover:bg-white/2 transition-all group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${t.type === 'income' ? 'bg-white/10 text-white' : 'bg-white/5 text-white/40'}`}>
                      {t.type === 'income' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{t.desc}</p>
                      <p className="text-[10px] text-white/40">{t.paymentMethod}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs bg-white/5 px-2 py-1 rounded-md text-white/60">{t.category}</span>
                </td>
                <td className="px-6 py-4 text-sm text-white/60">{t.date}</td>
                <td className="px-6 py-4">
                  <p className={`text-sm font-bold ${t.type === 'income' ? 'text-white' : 'text-white/60'}`}>
                    {t.type === 'income' ? '+' : '-'} R$ {t.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {t.status === 'completed' ? (
                      <CheckCircle2 size={14} className="text-white/40" />
                    ) : (
                      <Clock size={14} className="text-white/60" />
                    )}
                    <span className={`text-[10px] font-bold uppercase ${t.status === 'completed' ? 'text-white/20' : 'text-white/60'}`}>
                      {t.status === 'completed' ? 'Concluído' : 'Pendente'}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                    <button 
                      onClick={() => handleEdit(t)}
                      className="p-1.5 hover:bg-white/10 rounded-lg text-white/40 hover:text-white transition-all"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button 
                      onClick={() => handleDelete(t.id)}
                      className="p-1.5 hover:bg-white/10 rounded-lg text-white/40 hover:text-white transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold">Gestão Financeira</h2>
          <p className="text-white/40">Controle total de receitas, despesas e fluxo de caixa.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2">
            <Calendar size={18} />
            Junho 2024
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Download size={18} />
            Exportar PDF
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 bg-white/5 rounded-2xl w-fit">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
          { id: 'incomes', label: 'Entradas', icon: ArrowUpRight },
          { id: 'expenses', label: 'Saídas', icon: ArrowDownRight },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === tab.id 
                ? 'bg-white text-black shadow-lg' 
                : 'text-white/40 hover:text-white hover:bg-white/5'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'dashboard' ? renderDashboard() : renderTransactionList()}

      {/* Add Transaction Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg glass-card p-8 border border-white/10"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold">
                  {editingTransaction ? 'Editar' : 'Nova'} {activeTab === 'incomes' ? 'Entrada' : 'Saída'}
                </h3>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-white/5 rounded-xl transition-all text-white/40"
                >
                  <X size={20} />
                </button>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Descrição</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ex: Mensalidade - João Silva"
                    value={formData.desc}
                    onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/20 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Valor (R$)</label>
                    <input 
                      type="number" 
                      required
                      step="0.01"
                      placeholder="0,00"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/20 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Data</label>
                    <input 
                      type="date" 
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Categoria</label>
                    <select 
                      required
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/20 transition-all appearance-none"
                    >
                      <option value="">Selecionar...</option>
                      <option value="Mensalidade">Mensalidade</option>
                      <option value="Infraestrutura">Infraestrutura</option>
                      <option value="Salário">Salário</option>
                      <option value="Utilidades">Utilidades</option>
                      <option value="Equipamentos">Equipamentos</option>
                      <option value="Material Didático">Material Didático</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Outros">Outros</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Método</label>
                    <select 
                      required
                      value={formData.paymentMethod}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/20 transition-all appearance-none"
                    >
                      <option value="">Selecionar...</option>
                      <option value="Pix">Pix</option>
                      <option value="Cartão de Crédito">Cartão de Crédito</option>
                      <option value="Boleto">Boleto</option>
                      <option value="Dinheiro">Dinheiro</option>
                      <option value="Transferência">Transferência</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Status</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="status" 
                        checked={formData.status === 'completed'}
                        onChange={() => setFormData({ ...formData, status: 'completed' })}
                        className="accent-white"
                      />
                      <span className="text-sm">Concluído</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="status" 
                        checked={formData.status === 'pending'}
                        onChange={() => setFormData({ ...formData, status: 'pending' })}
                        className="accent-white"
                      />
                      <span className="text-sm">Pendente</span>
                    </label>
                  </div>
                </div>

                <div className="pt-4">
                  <button type="submit" className="btn-primary w-full py-4 text-sm font-bold">
                    {editingTransaction ? 'Salvar Alterações' : 'Confirmar Lançamento'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

