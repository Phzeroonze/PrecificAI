import React from 'react';

const About = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl font-heading font-bold mb-8">Sobre a PrecifiqAI</h1>
      <div className="bg-surface border border-gray-800 p-8 rounded-2xl text-lg leading-relaxed text-gray-300 space-y-6">
        <p>
          A <strong>PrecifiqAI</strong> foi criada para facilitar a vida de empreendedores digitais que precisam definir preços corretos, competitivos e lucrativos.
        </p>
        <p>
          A plataforma utiliza inteligência artificial aplicada à realidade do e-commerce brasileiro, considerando: custos, taxas, margens, concorrência, comportamento de compra e preço psicológico.
        </p>
        <p>
          Nossa missão é transformar cálculos complexos em decisões simples e lucrativas, permitindo que você foque no crescimento do seu negócio enquanto nós cuidamos da matemática estratégica.
        </p>
        
        <div className="pt-8 mt-8 border-t border-gray-700">
            <h2 className="text-2xl font-heading font-bold text-white mb-2">Idealizado por Alex E-comm</h2>
            <p className="text-sm text-gray-400 mb-6">
                Especialista em alavancagem de e-commerce e estratégias de marketplace.
            </p>
            <div className="flex justify-center gap-6">
                <a href="https://www.instagram.com/alexecomm___/" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-purple-900/30 text-purple-400 hover:bg-purple-900/50 transition-colors font-bold text-sm border border-purple-500/30">
                    Seguir no Instagram
                </a>
                 <a href="https://wa.me/5588988505323" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-green-900/30 text-green-400 hover:bg-green-900/50 transition-colors font-bold text-sm border border-green-500/30">
                    Contato WhatsApp
                </a>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;