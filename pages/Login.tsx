import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import { CREDENTIALS } from '../constants';

const Login = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Use trim to handle accidental spaces from copy/paste
    const cleanUser = user.trim();
    const cleanPass = pass.trim();

    if (cleanUser === CREDENTIALS.user && cleanPass === CREDENTIALS.pass) {
      const session = { user: cleanUser, expiresAt: Date.now() + 3600000 };
      localStorage.setItem('precifiqai_session', JSON.stringify(session));
      
      // Trigger custom event so App.tsx (Navbar) updates immediately without reload
      window.dispatchEvent(new Event('auth-change'));
      
      navigate('/painel');
    } else {
      setError('Acesso negado: Credenciais inválidas.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10"></div>

      <div className="bg-dark/80 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl w-full max-w-md relative group">
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-3xl pointer-events-none"></div>
        
        <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-glow-primary mb-6">
                 <Lock className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-heading font-bold text-center text-white">Painel do Cliente</h2>
            <p className="text-gray-400 text-sm mt-2 flex items-center">
                <ShieldCheck className="w-4 h-4 mr-1 text-green-400" /> Ambiente Seguro
            </p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-5 relative z-10">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Usuário</label>
            <div className="relative group/input">
                <User className="absolute left-4 top-3.5 text-gray-500 w-5 h-5 group-focus-within/input:text-primary transition-colors" />
                <input 
                    type="text" 
                    value={user}
                    onChange={e => setUser(e.target.value)}
                    className="w-full bg-secondary/50 border border-gray-700/50 rounded-xl py-3 pl-12 text-white focus:border-primary focus:bg-dark focus:ring-1 focus:ring-primary outline-none transition-all placeholder-gray-600"
                    placeholder="Identificação de acesso"
                />
            </div>
          </div>
          
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Senha</label>
            <div className="relative group/input">
                <Lock className="absolute left-4 top-3.5 text-gray-500 w-5 h-5 group-focus-within/input:text-primary transition-colors" />
                <input 
                    type="password" 
                    value={pass}
                    onChange={e => setPass(e.target.value)}
                    className="w-full bg-secondary/50 border border-gray-700/50 rounded-xl py-3 pl-12 text-white focus:border-primary focus:bg-dark focus:ring-1 focus:ring-primary outline-none transition-all placeholder-gray-600"
                    placeholder="••••••••••••"
                />
            </div>
          </div>
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-center animate-shake">
                <p className="text-red-400 text-sm font-medium">{error}</p>
            </div>
          )}

          <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-glow-primary transition-all mt-2 flex items-center justify-center group/btn">
            Acessar Plataforma
            <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </form>
        
        <div className="mt-8 pt-6 border-t border-gray-800/50 text-center space-y-2">
            <p className="text-xs text-gray-500 font-medium">Credenciais de Acesso (Demo):</p>
            <div className="inline-block text-left bg-black/30 p-3 rounded-lg border border-gray-800/50">
                <p className="text-xs text-gray-400">Usuário: <span className="text-accent font-mono">Precifiqaicliente</span></p>
                <p className="text-xs text-gray-400">Senha: <span className="text-accent font-mono">Precifiqai</span></p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Login;