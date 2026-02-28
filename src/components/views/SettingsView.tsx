import React from 'react';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Database, 
  Smartphone,
  Globe,
  Save,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

export const SettingsView: React.FC<{ selectedPolo?: 'I' | 'II' }> = ({ selectedPolo = 'I' }) => {
  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-display font-bold">Configurações - Polo {selectedPolo}</h2>
        <p className="text-white/40 text-sm md:text-base">Gerencie as preferências do sistema e sua conta.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
        <div className="space-y-2">
          {[
            { id: 'profile', label: 'Perfil', icon: User, active: true },
            { id: 'notifications', label: 'Notificações', icon: Bell },
            { id: 'security', label: 'Segurança', icon: Shield },
            { id: 'system', label: 'Sistema', icon: Database },
            { id: 'app', label: 'Aplicativo', icon: Smartphone },
            { id: 'integrations', label: 'Integrações', icon: Globe },
          ].map((item) => (
            <button
              key={item.id}
              className={`flex items-center justify-between w-full px-4 py-3 rounded-xl transition-all ${
                item.active ? 'bg-primary text-black font-bold' : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={18} />
                <span className="text-sm">{item.label}</span>
              </div>
              <ChevronRight size={16} className={item.active ? 'text-black' : 'text-white/20'} />
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="glass-card p-5 md:p-8">
            <h3 className="text-lg md:text-xl font-bold mb-8">Informações do Perfil</h3>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="relative group mx-auto md:mx-0">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                  <User size={48} className="text-white/20" />
                </div>
                <button className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center text-[10px] font-bold uppercase tracking-widest">
                  Alterar Foto
                </button>
              </div>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-white/40 tracking-widest ml-1">Nome Completo</label>
                  <input type="text" defaultValue="Administrador Arena" className="input-field w-full text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-white/40 tracking-widest ml-1">E-mail</label>
                  <input type="email" defaultValue="admin@arenarp.com" className="input-field w-full text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-white/40 tracking-widest ml-1">Telefone</label>
                  <input type="text" defaultValue="(16) 99876-5432" className="input-field w-full text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-white/40 tracking-widest ml-1">Polo Principal</label>
                  <select className="input-field w-full bg-surface-dark text-sm" defaultValue={selectedPolo === 'I' ? 'Polo I - Central' : 'Polo II - Norte'}>
                    <option>Polo I - Central</option>
                    <option>Polo II - Norte</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-5 md:p-8">
            <h3 className="text-lg md:text-xl font-bold mb-8">Preferências do Sistema</h3>
            <div className="space-y-6">
              {[
                { label: 'Modo Escuro Automático', desc: 'Sincronizar com as configurações do sistema operacional.', checked: true },
                { label: 'Notificações por E-mail', desc: 'Receber alertas de novas matrículas e pagamentos.', checked: true },
                { label: 'Backup Semanal', desc: 'Realizar backup automático do banco de dados todo domingo.', checked: selectedPolo === 'I' },
              ].map((pref, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="pr-4">
                    <p className="font-bold text-sm">{pref.label}</p>
                    <p className="text-[10px] md:text-xs text-white/40">{pref.desc}</p>
                  </div>
                  <div className={`w-10 h-5 md:w-12 md:h-6 rounded-full p-1 transition-all cursor-pointer shrink-0 ${pref.checked ? 'bg-primary' : 'bg-white/10'}`}>
                    <div className={`w-3 h-3 md:w-4 md:h-4 rounded-full bg-white transition-all ${pref.checked ? 'translate-x-5 md:translate-x-6' : 'translate-x-0'}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-4">
            <button className="px-8 py-3 rounded-xl text-sm font-bold text-white/40 hover:text-white transition-all">Descartar</button>
            <button className="btn-primary px-8 py-3 flex items-center justify-center gap-2">
              <Save size={18} />
              Salvar Alterações
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
