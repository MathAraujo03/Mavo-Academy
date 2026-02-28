import React, { useState } from 'react';
import { useAuth, Role, User } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Music, Mail, Lock, ChevronRight, Shield, Users, Instagram, GraduationCap } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export const LoginPage: React.FC = () => {
  const { user, login, register, setUser } = useAuth();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('student');
  const [polo, setPolo] = useState<'I' | 'II'>('I');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    if (isLogin) {
      // BYPASS PARA TESTES: Tenta o login real, mas se falhar ou se quisermos forçar, entra direto
      const result = await login(email, password);
      
      if (!result.success) {
        // Se o login real falhar, criamos um usuário de teste baseado no e-mail ou padrão admin
        console.log('Bypass de login ativado para testes');
        const roleFromEmail = email.split('@')[0] as Role;
        const validRoles: Role[] = ['admin', 'secretary', 'media', 'teacher', 'student'];
        const finalRole = validRoles.includes(roleFromEmail) ? roleFromEmail : 'admin';
        
        const mockUser: User = {
          id: Date.now(),
          name: `Teste ${finalRole.charAt(0).toUpperCase() + finalRole.slice(1)}`,
          email: email || `${finalRole}@mavoacademy.com`,
          role: finalRole,
          polo: polo || 'I'
        };
        
        setUser(mockUser);
        localStorage.setItem('mavo_user', JSON.stringify(mockUser));
      }
    } else {
      const result = await register({ name, email, password, role, polo });
      if (!result.success) {
        setError(result.message || 'Erro ao realizar cadastro.');
      }
    }
    setLoading(false);
  };

  const roles = [
    { id: 'admin', label: 'Administrador', icon: Shield, color: 'text-white' },
    { id: 'secretary', label: 'Secretária', icon: Users, color: 'text-white/80' },
    { id: 'media', label: 'Mídia', icon: Instagram, color: 'text-white/60' },
    { id: 'teacher', label: 'Professor', icon: Music, color: 'text-white/40' },
    { id: 'student', label: 'Aluno', icon: GraduationCap, color: 'text-white/20' },
  ];

  return (
    <div className="min-h-screen bg-bg-dark flex flex-col md:flex-row">
      {/* Left Side - Branding */}
      <div className="hidden md:flex md:w-1/2 bg-surface-dark items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px]" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center"
        >
          <div className="w-24 h-24 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl rotate-3 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop" 
              alt="MAVO Logo" 
              className="w-16 h-16 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="text-6xl font-display font-bold tracking-tighter mb-4">
            Mavo Academy
          </h1>
          <p className="text-xl text-white/60 font-medium max-w-md mx-auto">
            Excelência em Gestão Educacional: Transformando o Futuro da Academia com Inteligência.
          </p>
          
          <div className="mt-12 grid grid-cols-3 gap-4 opacity-40">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-1 bg-white/10 rounded-full" />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="md:hidden text-center mb-12">
            <h1 className="text-4xl font-display font-bold tracking-tighter">
              Mavo Academy
            </h1>
          </div>

          <div className="glass-card p-8 md:p-10">
            <div className="flex bg-white/5 p-1 rounded-xl mb-8 border border-white/10">
              <button 
                onClick={() => setIsLogin(true)}
                className={cn(
                  "flex-1 py-2 rounded-lg text-sm font-bold transition-all",
                  isLogin ? "bg-primary text-black" : "text-white/40 hover:text-white"
                )}
              >
                Login
              </button>
              <button 
                onClick={() => setIsLogin(false)}
                className={cn(
                  "flex-1 py-2 rounded-lg text-sm font-bold transition-all",
                  !isLogin ? "bg-primary text-black" : "text-white/40 hover:text-white"
                )}
              >
                Cadastro
              </button>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-2">{isLogin ? 'Bem-vindo de volta' : 'Crie sua conta'}</h2>
              <p className="text-white/40">{isLogin ? 'Excelência em Gestão Educacional: Transformando o Futuro da Academia com Inteligência.' : 'Preencha os dados para se juntar à Mavo.'}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {!isLogin && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2"
                >
                  <label className="text-sm font-semibold text-white/60 ml-1">Nome Completo</label>
                  <div className="input-field flex items-center gap-3 focus-within:border-primary px-4 py-0">
                    <Users className="text-white/20 shrink-0" size={20} />
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Seu nome"
                      className="bg-transparent border-none outline-none w-full py-3 text-white placeholder:text-white/20 focus:ring-0"
                    />
                  </div>
                </motion.div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-semibold text-white/60 ml-1">E-mail</label>
                <div className="input-field flex items-center gap-3 focus-within:border-primary px-4 py-0">
                  <Mail className="text-white/20 shrink-0" size={20} />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className="bg-transparent border-none outline-none w-full py-3 text-white placeholder:text-white/20 focus:ring-0"
                  />
                </div>
              </div>

              {!isLogin && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-2 gap-4"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-white/60 ml-1">Nível</label>
                    <select 
                      value={role}
                      onChange={(e) => setRole(e.target.value as Role)}
                      className="input-field w-full appearance-none bg-zinc-800 text-white border-white/10"
                    >
                      <option value="student" className="bg-zinc-800 text-white">Aluno</option>
                      <option value="teacher" className="bg-zinc-800 text-white">Professor</option>
                      <option value="media" className="bg-zinc-800 text-white">Mídia</option>
                      <option value="secretary" className="bg-zinc-800 text-white">Secretária</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-white/60 ml-1">Polo</label>
                    <select 
                      value={polo}
                      onChange={(e) => setPolo(e.target.value as 'I' | 'II')}
                      className="input-field w-full appearance-none bg-zinc-800 text-white border-white/10"
                    >
                      <option value="I" className="bg-zinc-800 text-white">Polo I</option>
                      <option value="II" className="bg-zinc-800 text-white">Polo II</option>
                    </select>
                  </div>
                </motion.div>
              )}

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-semibold text-white/60">Senha</label>
                  {isLogin && <button type="button" className="text-xs text-primary hover:underline">Esqueceu a senha?</button>}
                </div>
                <div className="input-field flex items-center gap-3 focus-within:border-primary px-4 py-0">
                  <Lock className="text-white/20 shrink-0" size={20} />
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="bg-transparent border-none outline-none w-full py-3 text-white placeholder:text-white/20 focus:ring-0"
                  />
                </div>
              </div>

              {error && (
                <motion.p 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-white/60 text-sm font-medium bg-white/5 p-3 rounded-lg border border-white/10"
                >
                  {error}
                </motion.p>
              )}

              <button 
                type="submit" 
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 group bg-white text-black font-bold border border-transparent hover:bg-zinc-300 hover:text-black hover:shadow-lg hover:shadow-white/5 transition-all duration-500 ease-in-out"
              >
                {loading ? (isLogin ? 'Entrando...' : 'Cadastrando...') : (isLogin ? 'Entrar no Sistema' : 'Criar minha Conta')}
                {!loading && <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>

            {isLogin && (
              <div className="mt-10">
              <p className="text-xs font-bold text-white/20 uppercase tracking-widest text-center mb-6">Níveis de Acesso</p>
              <div className="grid grid-cols-5 gap-2">
                {roles.map((role) => (
                  <div 
                    key={role.id} 
                    className="flex flex-col items-center gap-2 group cursor-pointer"
                    onClick={() => {
                      setEmail(`${role.id}@mavoacademy.com`);
                      setPassword(role.id === 'admin' ? 'admin123' : role.id === 'secretary' ? 'sec123' : role.id === 'media' ? 'midia123' : role.id === 'teacher' ? 'prof123' : 'aluno123');
                    }}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center transition-all group-hover:bg-white/10 group-hover:scale-110",
                      role.color
                    )}>
                      <role.icon size={18} />
                    </div>
                    <span className="text-[8px] font-bold uppercase text-white/40 text-center">{role.label}</span>
                  </div>
                ))}
              </div>
            </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
