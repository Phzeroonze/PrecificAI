import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Target, Shield, CheckCircle2 } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1a0b2e] via-dark to-dark -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight mb-6 leading-tight">
            PrecifiqAI — O Preço Perfeito<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">para Seus Produtos</span>, em Segundos.
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-3xl mx-auto font-light">
            Calcule automaticamente o preço ideal com IA avançada, de forma rápida, gratuita e estratégica. Maximize seus lucros sem perder competitividade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/painel" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl text-white bg-primary hover:bg-primary/90 shadow-glow-primary transition-all group">
              Calcular Preço Agora
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/historico" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl text-gray-300 bg-surface border border-gray-700 hover:bg-gray-800 transition-all">
              Meus Cálculos
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4">Como funciona</h2>
            <p className="text-gray-400">Em apenas 3 passos simples você revoluciona sua precificação</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "1. Insira os Dados", desc: "Cadastre custos, categoria e plataforma de venda." },
              { icon: Target, title: "2. Defina a Estratégia", desc: "Escolha entre lucro, competitividade ou volume." },
              { icon: Shield, title: "3. IA Calcula", desc: "Receba o preço ideal, psicológico e análise completa." }
            ].map((item, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-surface/50 border border-gray-800 hover:border-primary/50 transition-colors">
                <item.icon className="w-12 h-12 text-accent mb-6" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features/Why Use */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-6">Por que usar a PrecifiqAI?</h2>
              <ul className="space-y-4">
                {[
                  "Cálculo automático de taxas (Shopee, ML, Nuvemshop)",
                  "Sugestão de preço psicológico (.90, .99)",
                  "Análise de margem de lucro real",
                  "Prevenção de prejuízos operacionais",
                  "Tecnologia 100% Gratuita"
                ].map((feature, i) => (
                  <li key={i} className="flex items-center space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                    <span className="text-lg text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary blur-[100px] opacity-20 rounded-full"></div>
              <div className="relative bg-surface border border-gray-700 p-8 rounded-2xl shadow-2xl">
                 <div className="flex justify-between items-center border-b border-gray-700 pb-4 mb-4">
                    <span className="font-mono text-sm text-gray-400">Resultado_IA.pdf</span>
                    <span className="text-accent text-xs font-bold px-2 py-1 bg-accent/10 rounded">PREMIUM</span>
                 </div>
                 <div className="space-y-3">
                    <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-700 rounded w-1/2"></div>
                    <div className="h-12 bg-gray-800 rounded w-full mt-4 border-l-4 border-primary flex items-center px-4">
                        <span className="text-primary font-bold">R$ 149,90</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 bg-secondary border-t border-gray-900">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-heading font-bold mb-8">Quem utiliza?</h2>
          <p className="text-gray-400 mb-12">
            Ideal para vendedores do Mercado Livre, Shopee, Dropshippers e Lojistas de E-commerce que desejam profissionalizar sua gestão financeira.
          </p>
          <div className="inline-block bg-primary/10 border border-primary/30 rounded-full px-6 py-2 text-primary font-medium">
            Ferramenta 100% Gratuita
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;