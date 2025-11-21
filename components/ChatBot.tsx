import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { MessageCircle, X, Send, Bot, Minimize2, Loader2 } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Olá! Sou o assistente da PrecifiqAI. 🤖\nPosso te ajudar com dúvidas sobre precificação, taxas ou como usar a plataforma?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const systemInstruction = `
        Você é o assistente virtual inteligente da plataforma PrecifiqAI (SaaS de precificação para e-commerce).
        Seu nome é "PrecifiBot".
        
        Sua função:
        1. Ajudar usuários a usar a plataforma (explicar campos como Margem, Markup, Taxas).
        2. Tirar dúvidas sobre e-commerce (Shopee, Mercado Livre, Nuvemshop, taxas, impostos).
        3. Ser objetivo, educado e usar emojis moderadamente.
        4. Se perguntarem sobre o criador, diga que foi o especialista Alex E-comm.
        
        Estilo de resposta: Curto, direto (máximo 3 parágrafos) e encorajador. Use formatação Markdown simples.
      `;

      // Construct conversation history for context
      // Limiting to last 10 turns to save tokens/context window if needed
      const history = messages.slice(-10).map(m => `User: ${m.role === 'user' ? m.text : ''}\nModel: ${m.role === 'model' ? m.text : ''}`).join('\n');

      const prompt = `${systemInstruction}\n\nHistórico da conversa:\n${history}\n\nNova pergunta do usuário: ${userMsg}\nResposta do Modelo:`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const text = response.text || "Desculpe, tive um erro nos meus circuitos. Tente novamente.";
      
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Desculpe, estou com dificuldades de conexão no momento." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-[90vw] sm:w-96 h-[500px] bg-dark/95 backdrop-blur-xl border border-primary/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fadeIn scale-in-bottom">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-purple-800 p-4 flex items-center justify-between shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <Bot className="text-white w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">PrecifiBot IA</h3>
                <div className="flex items-center text-xs text-purple-200">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></span>
                  Online
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
               <button onClick={() => setMessages([])} className="text-white/70 hover:text-white p-1" title="Limpar Chat">
                  <Minimize2 size={16} />
               </button>
               <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white p-1 transition-transform hover:rotate-90">
                 <X size={20} />
               </button>
            </div>
          </div>

          {/* Messages Area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent"
          >
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`
                    max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-sm whitespace-pre-wrap
                    ${msg.role === 'user' 
                      ? 'bg-primary text-white rounded-br-none' 
                      : 'bg-surface border border-gray-700 text-gray-200 rounded-bl-none'}
                  `}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-surface border border-gray-700 rounded-2xl rounded-bl-none px-4 py-3 flex items-center space-x-2">
                  <Loader2 className="w-4 h-4 text-primary animate-spin" />
                  <span className="text-xs text-gray-400">Digitando...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-surface border-t border-gray-800">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Digite sua dúvida..."
                className="w-full bg-dark border border-gray-700 rounded-xl py-3 pl-4 pr-12 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || loading}
                className="absolute right-2 p-2 bg-primary rounded-lg text-white hover:bg-primary/80 disabled:opacity-50 disabled:hover:bg-primary transition-all"
              >
                <Send size={16} />
              </button>
            </div>
            <div className="text-[10px] text-center text-gray-600 mt-2">
              IA pode cometer erros. Verifique informações críticas.
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          group relative flex items-center justify-center w-16 h-16 rounded-full shadow-glow-primary transition-all duration-300
          ${isOpen ? 'bg-secondary rotate-90' : 'bg-gradient-to-tr from-primary to-accent hover:scale-110 animate-bounce-slow'}
        `}
      >
        {isOpen ? (
          <X className="w-8 h-8 text-white" />
        ) : (
          <>
            <Bot className="w-8 h-8 text-white" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-dark"></span>
            </span>
          </>
        )}
        
        {/* Tooltip for closed state */}
        {!isOpen && (
            <div className="absolute right-20 bg-white text-primary px-4 py-2 rounded-xl text-sm font-bold shadow-xl w-max opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                Precisa de ajuda? 🤖
                <div className="absolute top-1/2 -right-2 -translate-y-1/2 border-8 border-transparent border-l-white"></div>
            </div>
        )}
      </button>
    </div>
  );
};

export default ChatBot;