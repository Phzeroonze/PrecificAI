import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Menu, X, Zap, Instagram, Mail, MessageCircle, ArrowRight, LogIn, LayoutDashboard, History as HistoryIcon, Info, HelpCircle, LogOut } from 'lucide-react';

// Pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Results from './pages/Results';
import History from './pages/History';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Login from './pages/Login';
import ChatBot from './components/ChatBot';

// --- Layout Components ---

interface NavLinkProps {
  to: string;
  children?: React.ReactNode;
}

const NavLink = ({ to, children }: NavLinkProps) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
      <Link 
          to={to} 
          className={`
              flex items-center text-sm font-medium transition-all duration-200 group
              ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}
          `}
      >
          {children}
          <span className={`block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-primary absolute bottom-0`}></span>
      </Link>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  
  // Check authentication on mount and listen for changes
  useEffect(() => {
    const checkAuth = () => {
      const session = localStorage.getItem('precifiqai_session');
      setIsAuthenticated(!!session);
    };

    checkAuth();
    window.addEventListener('auth-change', checkAuth);
    
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('auth-change', checkAuth);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('precifiqai_session');
    // Dispatch event to update UI immediately
    window.dispatchEvent(new Event('auth-change'));
    navigate('/login');
  };

  return (
    <nav className={`
      fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b
      ${scrolled 
        ? 'bg-dark/85 backdrop-blur-xl border-white/10 py-3 shadow-lg' 
        : 'bg-transparent border-transparent py-5'}
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* BRANDING */}
          <div className="flex items-center cursor-pointer group" onClick={() => navigate('/')}>
             <div className="relative">
                <div className="absolute inset-0 bg-primary/40 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow-primary group-hover:scale-105 transition-transform duration-300">
                    <Zap className="w-6 h-6 text-white" fill="currentColor" />
                </div>
             </div>
             <div className="ml-3 flex flex-col">
                <span className="text-xl md:text-2xl font-heading font-bold tracking-tight text-white leading-none">
                  Precifiq<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">AI</span>
                </span>
                <span className="hidden md:block text-[9px] text-gray-500 font-medium tracking-[0.2em] uppercase mt-1">Pricing Intelligence</span>
            </div>
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6 bg-white/5 px-6 py-2 rounded-full border border-white/5 backdrop-blur-sm">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/sobre">Sobre</NavLink>
                <NavLink to="/faq">FAQ</NavLink>
                <NavLink to="/contato">Contato</NavLink>
            </div>

            <div className="h-8 w-px bg-white/10 mx-2"></div>

            <div className="flex items-center space-x-4">
                {isAuthenticated ? (
                    <>
                       <Link to="/historico" className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all tooltip" title="Histórico">
                           <HistoryIcon size={20} />
                       </Link>
                       <Link to="/painel" className="flex items-center px-5 py-2.5 rounded-xl bg-primary text-white font-semibold shadow-glow-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300 ring-1 ring-white/20">
                           <LayoutDashboard size={18} className="mr-2" />
                           Meu Painel
                       </Link>
                       <button onClick={handleLogout} className="p-2 text-red-400 hover:text-red-300 hover:bg-white/10 rounded-full transition-all ml-2" title="Sair">
                           <LogOut size={20} />
                       </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="text-sm font-medium text-white hover:text-accent transition-colors px-3 py-2">
                            Entrar
                        </Link>
                        <Link to="/painel" className="group flex items-center px-5 py-2.5 rounded-xl bg-white text-dark font-bold hover:bg-gray-100 transition-all duration-300">
                            Começar
                            <ArrowRight size={16} className="ml-2 text-primary group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </>
                )}
            </div>
          </div>

          {/* MOBILE TOGGLE */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 focus:outline-none transition-colors"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-dark border-b border-white/10 shadow-2xl transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 py-6 space-y-3 flex flex-col">
          <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
            <LayoutDashboard className="w-5 h-5 mr-3 text-primary" /> Home
          </Link>
          <Link to="/sobre" onClick={() => setIsOpen(false)} className="flex items-center px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
            <Info className="w-5 h-5 mr-3 text-primary" /> Sobre
          </Link>
          <Link to="/faq" onClick={() => setIsOpen(false)} className="flex items-center px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
             <HelpCircle className="w-5 h-5 mr-3 text-primary" /> FAQ
          </Link>
          <Link to="/contato" onClick={() => setIsOpen(false)} className="flex items-center px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
             <Mail className="w-5 h-5 mr-3 text-primary" /> Contato
          </Link>
          
          <div className="h-px bg-white/10 my-2"></div>
          
          {isAuthenticated ? (
             <>
                <Link to="/historico" onClick={() => setIsOpen(false)} className="flex items-center px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                   <HistoryIcon className="w-5 h-5 mr-3 text-accent" /> Histórico de Cálculos
                </Link>
                <Link to="/painel" onClick={() => setIsOpen(false)} className="flex items-center justify-center px-4 py-4 rounded-xl bg-primary text-white font-bold shadow-glow-primary mt-2">
                    <LayoutDashboard size={20} className="mr-2" /> Acessar Painel
                </Link>
                <button onClick={() => { setIsOpen(false); handleLogout(); }} className="flex items-center justify-center px-4 py-3 rounded-xl text-red-400 hover:bg-red-900/20 w-full mt-2">
                   <LogOut size={20} className="mr-2" /> Sair
                </button>
             </>
          ) : (
             <>
                <Link to="/login" onClick={() => setIsOpen(false)} className="flex items-center px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                   <LogIn className="w-5 h-5 mr-3 text-accent" /> Área do Cliente
                </Link>
                <Link to="/painel" onClick={() => setIsOpen(false)} className="flex items-center justify-center px-4 py-4 rounded-xl bg-white text-dark font-bold mt-2">
                   Criar Preço Agora <ArrowRight size={18} className="ml-2" />
                </Link>
             </>
          )}
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-secondary border-t border-white/5 pt-16 pb-8 mt-auto relative z-10">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center mr-3">
                    <Zap className="w-4 h-4 text-white" fill="currentColor" />
                </div>
                <span className="text-xl font-heading font-bold text-white">PrecifiqAI</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
                A plataforma definitiva para precificação estratégica no e-commerce. 
                Transformamos dados complexos em lucro real utilizando inteligência artificial de ponta.
            </p>
            <div className="flex space-x-4">
                <a href="https://www.instagram.com/alexecomm___/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                    <Instagram size={18} />
                </a>
                <a href="https://wa.me/5588988505323" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-green-500 hover:text-white transition-all">
                    <MessageCircle size={18} />
                </a>
                <a href="mailto:ecommerceomniavirtual@gmail.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-blue-500 hover:text-white transition-all">
                    <Mail size={18} />
                </a>
            </div>
        </div>

        {/* Links Column */}
        <div>
            <h4 className="text-white font-bold mb-6">Plataforma</h4>
            <ul className="space-y-3 text-sm text-gray-400">
                <li><Link to="/painel" className="hover:text-accent transition-colors">Calculadora IA</Link></li>
                <li><Link to="/historico" className="hover:text-accent transition-colors">Meus Cálculos</Link></li>
                <li><Link to="/sobre" className="hover:text-accent transition-colors">Nossa Tecnologia</Link></li>
                <li><Link to="/faq" className="hover:text-accent transition-colors">Dúvidas Frequentes</Link></li>
            </ul>
        </div>

        {/* Contact Column */}
        <div>
            <h4 className="text-white font-bold mb-6">Contato</h4>
            <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start">
                    <span className="block">Suporte via WhatsApp</span>
                </li>
                <li>
                    <a href="https://wa.me/5588988505323" className="text-green-400 hover:underline flex items-center">
                        Iniciar conversa <ArrowRight size={12} className="ml-1"/>
                    </a>
                </li>
                <li className="pt-2 text-xs text-gray-600">
                    Horário de atendimento:<br/>Seg - Sex, 09h às 18h
                </li>
            </ul>
        </div>
      </div>

      <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
        <p>© 2024 PrecifiqAI. Todos os direitos reservados.</p>
        <div className="flex items-center mt-4 md:mt-0 space-x-2">
            <span>Desenvolvido por Alex E-comm</span>
            <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
            <span>Powered by Gemini 2.5</span>
        </div>
      </div>
    </div>
  </footer>
);

interface ProtectedRouteProps {
  children?: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const isAuthenticated = !!localStorage.getItem('precifiqai_session');
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// --- Main App ---

const App = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-dark text-white flex flex-col font-sans selection:bg-primary selection:text-white">
        <Navbar />
        <main className="flex-grow relative pt-20">
           {/* Global Background Glow */}
           <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
              <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]"></div>
              <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[120px]"></div>
           </div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/contato" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/login" element={<Login />} />
            
            {/* Protected Routes */}
            <Route path="/painel" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/resultado" element={
              <ProtectedRoute>
                <Results />
              </ProtectedRoute>
            } />
            <Route path="/historico" element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
        <ChatBot />
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;