import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Music, 
  Calendar, 
  DollarSign, 
  Instagram, 
  Settings, 
  LogOut,
  FileText,
  UserCheck,
  Bell,
  Search,
  Menu,
  X,
  Mic,
  Activity,
  CreditCard
} from 'lucide-react';
import { useAuth, Role } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-200 group",
      active 
        ? "bg-primary text-black font-semibold shadow-lg shadow-primary/20" 
        : "text-white/60 hover:text-primary hover:bg-white/5"
    )}
  >
    <Icon size={20} className={cn("transition-transform group-hover:scale-110", active ? "text-black" : "text-white/40 group-hover:text-primary")} />
    <span className="text-sm">{label}</span>
  </button>
);

import { FinancialView } from './views/FinancialView';
import { UsersView } from './views/UsersView';
import { StudentsView } from './views/StudentsView';
import { PlannerView } from './views/PlannerView';
import { ScheduleView } from './views/ScheduleView';
import { SettingsView } from './views/SettingsView';
import { StaffPaymentsView } from './views/StaffPaymentsView';
import { ContractView } from './views/ContractView';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [selectedPolo, setSelectedPolo] = React.useState<'I' | 'II'>('I');

  const getMenuItems = (role: Role) => {
    const items = [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ];

    if (role === 'admin') {
      items.push(
        { id: 'users', label: 'Usuários', icon: Users },
        { id: 'financial', label: 'Financeiro', icon: DollarSign },
        { id: 'staff-payments', label: 'Pagamentos', icon: CreditCard },
        { id: 'reports', label: 'Relatórios', icon: FileText },
        { id: 'settings', label: 'Configurações', icon: Settings }
      );
    } else if (role === 'secretary') {
      items.push(
        { id: 'students', label: 'Alunos', icon: Users },
        { id: 'attendance', label: 'Presença', icon: UserCheck },
        { id: 'schedule', label: 'Agenda', icon: Calendar },
        { id: 'financial', label: 'Mensalidades', icon: DollarSign }
      );
    } else if (role === 'media') {
      items.push(
        { id: 'planner', label: 'Planejador', icon: Instagram },
        { id: 'calendar', label: 'Calendário', icon: Calendar },
        { id: 'assets', label: 'Artes/Mídia', icon: Music }
      );
    } else if (role === 'teacher') {
      items.push(
        { id: 'my-students', label: 'Meus Alunos', icon: Users },
        { id: 'my-schedule', label: 'Minha Agenda', icon: Calendar },
        { id: 'tools', label: 'Ferramentas', icon: Mic },
        { id: 'reports', label: 'Avaliações', icon: Activity }
      );
    } else if (role === 'student') {
      items.push(
        { id: 'my-classes', label: 'Minhas Aulas', icon: Calendar },
        { id: 'financial', label: 'Financeiro', icon: DollarSign },
        { id: 'contract', label: 'Contrato', icon: FileText }
      );
    }

    return items;
  };

  const renderContent = () => {
    if (activeTab === 'dashboard') {
      return React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, { selectedPolo } as any);
        }
        return child;
      });
    }
    
    switch (activeTab) {
      case 'financial': return <FinancialView selectedPolo={selectedPolo} />;
      case 'users': return <UsersView selectedPolo={selectedPolo} />;
      case 'staff-payments': return <StaffPaymentsView selectedPolo={selectedPolo} />;
      case 'students':
      case 'my-students': return <StudentsView selectedPolo={selectedPolo} />;
      case 'planner': return <PlannerView selectedPolo={selectedPolo} />;
      case 'schedule':
      case 'my-schedule':
      case 'my-classes':
      case 'calendar': return <ScheduleView selectedPolo={selectedPolo} />;
      case 'settings': return <SettingsView selectedPolo={selectedPolo} />;
      case 'contract': return <ContractView />;
      default: return (
        <div className="flex flex-col items-center justify-center h-full text-white/20">
          <Activity size={64} className="mb-4" />
          <h2 className="text-2xl font-bold">Em Desenvolvimento</h2>
          <p>A tela de {activeTab} está sendo preparada.</p>
        </div>
      );
    }
  };

  return (
    <div className="flex h-screen bg-bg-dark overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
          width: isSidebarOpen ? 280 : 0, 
          opacity: isSidebarOpen ? 1 : 0,
          x: isSidebarOpen ? 0 : -280 
        }}
        className={cn(
          "bg-surface-dark border-r border-white/5 flex flex-col z-50 fixed lg:relative h-full transition-all duration-300",
          !isSidebarOpen && "pointer-events-none lg:pointer-events-auto"
        )}
      >
        <div className="p-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop" 
                alt="MAVO Logo" 
                className="w-7 h-7 object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="overflow-hidden whitespace-nowrap">
              <h1 className="font-display font-bold text-xl tracking-tight">Mavo Academy</h1>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Tecnologia Inteligente</p>
            </div>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 hover:bg-white/5 rounded-lg text-white/60"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto custom-scrollbar">
          {user && getMenuItems(user.role).map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={activeTab === item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (window.innerWidth < 1024) setIsSidebarOpen(false);
              }}
            />
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden shrink-0">
              {user?.photo_url ? (
                <img src={user.photo_url} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <span className="text-primary font-bold">{user?.name.charAt(0)}</span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{user?.name}</p>
              <p className="text-[10px] text-white/40 uppercase font-bold truncate">{user?.role === 'teacher' ? 'Mavo' : user?.role}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all"
          >
            <LogOut size={20} />
            <span className="text-sm font-semibold">Sair</span>
          </button>
        </div>
      </motion.aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden w-full">
        {/* Topbar */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-4 md:px-8 bg-surface-dark/50 backdrop-blur-xl z-40">
          <div className="flex items-center gap-2 md:gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-lg text-white/60"
            >
              <Menu size={20} />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input 
                type="text" 
                placeholder="Pesquisar..." 
                className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-primary w-40 md:w-64 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-6">
            {user?.role === 'admin' && (
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                <button 
                  onClick={() => setSelectedPolo('I')}
                  className={cn(
                    "px-3 md:px-4 py-1 rounded-lg text-[10px] md:text-xs font-bold transition-all",
                    selectedPolo === 'I' ? "bg-primary text-black" : "text-white/40 hover:text-white"
                  )}
                >
                  Polo I
                </button>
                <button 
                  onClick={() => setSelectedPolo('II')}
                  className={cn(
                    "px-3 md:px-4 py-1 rounded-lg text-[10px] md:text-xs font-bold transition-all",
                    selectedPolo === 'II' ? "bg-primary text-black" : "text-white/40 hover:text-white"
                  )}
                >
                  Polo II
                </button>
              </div>
            )}
            <button className="relative p-2 hover:bg-white/5 rounded-lg text-white/60">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full border-2 border-bg-dark" />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};
