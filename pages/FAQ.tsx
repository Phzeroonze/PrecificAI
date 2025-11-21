import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-800">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
      >
        <span className="text-lg font-medium text-white">{question}</span>
        {isOpen ? <ChevronUp className="text-primary" /> : <ChevronDown className="text-gray-500" />}
      </button>
      {isOpen && (
        <div className="pb-6 text-gray-400 leading-relaxed animate-fadeIn">
          {answer}
        </div>
      )}
    </div>
  );
};

const FAQ = () => {
  const questions = [
    { q: "A ferramenta é realmente gratuita?", a: "Sim. A versão inicial é totalmente gratuita e ilimitada para ajudar empreendedores." },
    { q: "A PrecifiqAI calcula taxas automaticamente?", a: "Sim. Ela estima as taxas padrões das plataformas Nuvemshop, Shopee e Mercado Livre automaticamente." },
    { q: "O preço sugerido é realmente confiável?", a: "A inteligência artificial utiliza um modelo estratégico baseado em custos, margem e análise de mercado para sugerir os valores mais eficientes." },
    { q: "Posso usar para qualquer tipo de produto?", a: "Sim. A ferramenta é universal e funciona para qualquer nicho de produto físico." },
    { q: "A PrecifiqAI salva meus cálculos?", a: "Sim. Existe um histórico com filtro e consulta rápida disponível no painel da plataforma." }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-heading font-bold mb-12 text-center">Perguntas Frequentes</h1>
      <div className="bg-surface border border-gray-800 rounded-2xl px-8 shadow-xl">
        {questions.map((item, index) => (
          <FAQItem key={index} question={item.q} answer={item.a} />
        ))}
      </div>
    </div>
  );
};

export default FAQ;