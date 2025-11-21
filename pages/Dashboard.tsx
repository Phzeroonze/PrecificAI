import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calculator, DollarSign, Box, TrendingUp, FileText, 
  ShoppingBag, Truck, CreditCard, Percent, Target, 
  Package, AlertCircle, Check, Info
} from 'lucide-react';
import { Platform, TaxRegime, CalculationMode, ProductInput } from '../types';
import { DEFAULT_INPUT } from '../constants';

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<ProductInput>(DEFAULT_INPUT);

  // Helpers para classes visuais
  const INPUT_WRAPPER = "relative group";
  const LABEL_CLS = "block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide group-focus-within:text-primary transition-colors select-none";
  const INPUT_CLS = "w-full bg-dark/50 border border-gray-700/50 rounded-xl px-4 py-3.5 text-white focus:border-primary focus:ring-1 focus:ring-primary focus:bg-dark outline-none transition-all placeholder-gray-600 font-medium";
  const SECTION_CLS = "bg-surface/40 backdrop-blur-sm border border-white/5 rounded-2xl p-6 md:p-8 shadow-xl hover:border-white/10 transition-all duration-500";

  const updateField = (section: keyof ProductInput, field: string | null, value: any) => {
    setFormData(prev => {
      if (field && typeof prev[section] === 'object') {
        return {
          ...prev,
          [section]: {
            ...(prev[section] as object),
            [field]: value
          }
        };
      }
      return { ...prev, [section]: value };
    });
  };

  // Handle input changes allowing empty strings for better UX
  const handleNestedChange = (section: keyof ProductInput, field: string, e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    let value: any = e.target.value;
    
    if (e.target.type === 'number') {
        // Allow empty string to clear input
        if (value === '') {
            value = ''; 
        } else {
            value = parseFloat(value);
        }
    } else if (e.target.type === 'checkbox') {
        value = (e.target as HTMLInputElement).checked;
    }

    const finalValue = value === '' ? 0 : value;
    updateField(section, field, finalValue);
  };

  const handleRootChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const finalValue = type === 'number' ? (value === '' ? 0 : parseFloat(value)) : value;
    setFormData(prev => ({ ...prev, [name]: finalValue }));
  };

  // Helper para valor do input (evita mostrar 0 quando usuário quer limpar)
  const getDisplayValue = (val: number) => {
      return val === 0 ? '' : val;
  };

  const calculate = () => {
    if (!formData.name || formData.productCosts.acquisition <= 0) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    setLoading(true);
    // Simulate processing
    setTimeout(() => {
        navigate('/resultado', { state: { input: formData } });
    }, 800);
  };

  // Componente Visual para Seleção de Plataforma
  const PlatformCard = ({ p, icon: Icon, color }: { p: Platform, icon: any, color: string }) => (
    <div 
        onClick={() => setFormData(prev => ({ ...prev, platform: p }))}
        className={`
            cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center justify-center text-center transition-all duration-300 select-none
            ${formData.platform === p 
                ? `border-${color} bg-${color}/10 shadow-[0_0_20px_rgba(var(--color-${color}),0.2)] transform scale-105` 
                : 'border-gray-700 bg-dark/30 hover:border-gray-500 hover:bg-dark/50'
            }
        `}
    >
        <Icon className={`w-8 h-8 mb-2 ${formData.platform === p ? `text-${color}` : 'text-gray-500'}`} />
        <span className={`text-sm font-bold ${formData.platform === p ? 'text-white' : 'text-gray-400'}`}>{p}</span>
        {formData.platform === p && <div className="absolute top-2 right-2"><Check size={14} className={`text-${color}`} /></div>}
    </div>
  );

  const renderPlatformInfo = () => {
    switch(formData.platform) {
       case Platform.SHOPEE:
           return (
               <div className="mt-6 bg-orange-900/10 border border-orange-500/20 rounded-xl p-5 animate-fadeIn">
                   <h4 className="text-orange-400 font-bold flex items-center mb-3 text-sm uppercase tracking-wide">
                       <Info className="w-4 h-4 mr-2" />
                       Taxas Shopee (Brasil)
                   </h4>
                   <ul className="space-y-2 text-sm text-gray-300">
                       <li className="flex items-start">
                           <span className="mr-2 text-orange-500 font-bold">•</span>
                           <span><strong>Comissão Padrão:</strong> 14% sobre o valor do produto.</span>
                       </li>
                       <li className="flex items-start">
                           <span className="mr-2 text-orange-500 font-bold">•</span>
                           <span><strong>Programa Frete Grátis:</strong> Acréscimo de +6% (Total ~20%).</span>
                       </li>
                       <li className="flex items-start">
                           <span className="mr-2 text-orange-500 font-bold">•</span>
                           <span><strong>Taxa Fixa:</strong> Cerca de R$ 4,00 por item vendido (para PJ).</span>
                       </li>
                       <li className="flex items-start">
                            <span className="mr-2 text-orange-500 font-bold">•</span>
                            <span><strong>Limite:</strong> Comissão máxima de R$ 100/item (+ taxa fixa) em alguns casos.</span>
                       </li>
                   </ul>
                   <div className="mt-4 pt-3 border-t border-orange-500/10 text-xs text-gray-500 leading-relaxed">
                        * Estas taxas são apenas de comissão/transação. Para calcular o custo total e a margem real, considere também: frete, embalagem, devoluções e custos operacionais. As taxas podem mudar conforme políticas oficiais.
                   </div>
               </div>
           );
       case Platform.MERCADO_LIVRE:
            return (
               <div className="mt-6 bg-yellow-900/10 border border-yellow-500/20 rounded-xl p-5 animate-fadeIn">
                   <h4 className="text-yellow-400 font-bold flex items-center mb-3 text-sm uppercase tracking-wide">
                       <Info className="w-4 h-4 mr-2" />
                       Taxas Mercado Livre (Brasil)
                   </h4>
                   <ul className="space-y-2 text-sm text-gray-300">
                       <li className="flex items-start">
                           <span className="mr-2 text-yellow-500 font-bold">•</span>
                           <span><strong>Comissão:</strong> Varia de 11,5% a 19% dependendo da categoria e tipo de anúncio.</span>
                       </li>
                       <li className="flex items-start">
                           <span className="mr-2 text-yellow-500 font-bold">•</span>
                           <span><strong>Tipos:</strong> Clássico (~10% a 14%) vs Premium (~15% a 19%).</span>
                       </li>
                       <li className="flex items-start">
                           <span className="mr-2 text-yellow-500 font-bold">•</span>
                           <span><strong>Taxa Fixa:</strong> Para itens abaixo de R$ 79,00, há um custo fixo (ex: ~R$ 6,00/unidade).</span>
                       </li>
                   </ul>
                   <div className="mt-4 pt-3 border-t border-yellow-500/10 text-xs text-gray-500 leading-relaxed">
                        * Além da comissão e taxa fixa, pode haver custo de frete (Mercado Envios). As taxas podem mudar conforme políticas oficiais.
                   </div>
               </div>
           );
       case Platform.NUVEMSHOP:
            return (
               <div className="mt-6 bg-blue-900/10 border border-blue-500/20 rounded-xl p-5 animate-fadeIn">
                   <h4 className="text-blue-400 font-bold flex items-center mb-3 text-sm uppercase tracking-wide">
                       <Info className="w-4 h-4 mr-2" />
                       Taxas Nuvemshop
                   </h4>
                   <ul className="space-y-2 text-sm text-gray-300">
                       <li className="flex items-start">
                           <span className="mr-2 text-blue-500 font-bold">•</span>
                           <span><strong>Plataforma:</strong> Não há comissão de marketplace padrão (loja virtual própria).</span>
                       </li>
                       <li className="flex items-start">
                           <span className="mr-2 text-blue-500 font-bold">•</span>
                           <span><strong>Nuvem Pago:</strong> Ex: Plano Começo (Crédito) cobra 4,69% + R$ 0,35 por transação.</span>
                       </li>
                       <li className="flex items-start">
                           <span className="mr-2 text-blue-500 font-bold">•</span>
                           <span><strong>Planos Mensais:</strong> Essencial R$ 59 | Impulso R$ 139 | Escala R$ 389.</span>
                       </li>
                   </ul>
                   <div className="mt-4 pt-3 border-t border-blue-500/10 text-xs text-gray-500 leading-relaxed">
                        * Utilize a calculadora de taxas da Nuvemshop para simular descontos exatos de parcelamento.
                   </div>
               </div>
           );
       default:
           return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      
      {/* Header */}
      <div className="text-center mb-12 relative">
        <div className="inline-block p-2 rounded-full bg-white/5 border border-white/10 mb-4 animate-fadeIn">
            <span className="text-xs font-bold text-accent px-2">NOVA VERSÃO 2.0</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
            Centro de Precificação
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Preencha os dados abaixo e nossa IA calibrará matematicamente o preço perfeito para o seu negócio.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 relative">
        
        {/* 1. PRODUTO */}
        <section className={SECTION_CLS}>
          <div className="flex items-center mb-8 select-none">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary mr-4 shadow-glow-primary">
                <Box className="w-6 h-6" />
            </div>
            <div>
                <h2 className="text-2xl font-heading font-bold text-white">1. Produto & Custo Base</h2>
                <p className="text-sm text-gray-400">Qual item vamos precificar hoje?</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 space-y-6">
                <div className={INPUT_WRAPPER}>
                    <label className={LABEL_CLS}>Nome do Produto</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleRootChange}
                        className={INPUT_CLS}
                        placeholder="Ex: Fone Bluetooth Pro X"
                        autoFocus
                        autoComplete="off"
                    />
                </div>
                <div className={INPUT_WRAPPER}>
                    <label className={LABEL_CLS}>Categoria</label>
                    <input type="text" name="category" value={formData.category} onChange={handleRootChange} className={INPUT_CLS} placeholder="Ex: Eletrônicos" />
                </div>
            </div>

            <div className="md:col-span-4 bg-dark/30 rounded-xl p-6 border border-gray-800 flex flex-col justify-center space-y-4">
                 <div className={INPUT_WRAPPER}>
                    <label className={LABEL_CLS}>Custo de Aquisição (Unitário)</label>
                    <div className="relative">
                        <span className="absolute left-4 top-3.5 text-gray-500 select-none">R$</span>
                        <input 
                            type="number" 
                            step="0.01" 
                            value={getDisplayValue(formData.productCosts.acquisition)} 
                            onChange={(e) => handleNestedChange('productCosts', 'acquisition', e)} 
                            className={`${INPUT_CLS} pl-10 text-green-400 font-bold`} 
                            placeholder="0.00" 
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div className={INPUT_WRAPPER}>
                        <label className={LABEL_CLS}>Frete Compra</label>
                        <input type="number" step="0.01" value={getDisplayValue(formData.productCosts.freightInbound)} onChange={(e) => handleNestedChange('productCosts', 'freightInbound', e)} className={INPUT_CLS} placeholder="0.00" />
                    </div>
                    <div className={INPUT_WRAPPER}>
                        <label className={LABEL_CLS}>Impostos (ST)</label>
                        <input type="number" step="0.01" value={getDisplayValue(formData.productCosts.purchaseTaxes)} onChange={(e) => handleNestedChange('productCosts', 'purchaseTaxes', e)} className={INPUT_CLS} placeholder="0.00" />
                    </div>
                </div>
            </div>
          </div>
        </section>

        {/* 2. CUSTOS OPERACIONAIS */}
        <section className={SECTION_CLS}>
          <div className="flex items-center mb-8 select-none">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent mr-4 shadow-glow-accent">
                <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
                <h2 className="text-2xl font-heading font-bold text-white">2. Canal de Venda</h2>
                <p className="text-sm text-gray-400">Onde este produto será vendido?</p>
            </div>
          </div>

          <div className="mb-8">
              <label className={LABEL_CLS}>Selecione a Plataforma</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                  <div onClick={() => setFormData(prev => ({ ...prev, platform: Platform.SHOPEE }))} 
                       className={`cursor-pointer rounded-xl border p-4 flex flex-col items-center justify-center transition-all select-none ${formData.platform === Platform.SHOPEE ? 'bg-orange-500/20 border-orange-500 text-white' : 'bg-dark/30 border-gray-700 text-gray-500 hover:border-gray-500'}`}>
                       <ShoppingBag className="mb-2"/>
                       <span className="font-bold">Shopee</span>
                  </div>
                  <div onClick={() => setFormData(prev => ({ ...prev, platform: Platform.MERCADO_LIVRE }))} 
                       className={`cursor-pointer rounded-xl border p-4 flex flex-col items-center justify-center transition-all select-none ${formData.platform === Platform.MERCADO_LIVRE ? 'bg-yellow-400/20 border-yellow-400 text-white' : 'bg-dark/30 border-gray-700 text-gray-500 hover:border-gray-500'}`}>
                       <Truck className="mb-2"/>
                       <span className="font-bold">Mercado Livre</span>
                  </div>
                  <div onClick={() => setFormData(prev => ({ ...prev, platform: Platform.NUVEMSHOP }))} 
                       className={`cursor-pointer rounded-xl border p-4 flex flex-col items-center justify-center transition-all select-none ${formData.platform === Platform.NUVEMSHOP ? 'bg-blue-500/20 border-blue-500 text-white' : 'bg-dark/30 border-gray-700 text-gray-500 hover:border-gray-500'}`}>
                       <Box className="mb-2"/>
                       <span className="font-bold">Nuvemshop</span>
                  </div>
                  <div onClick={() => setFormData(prev => ({ ...prev, platform: Platform.OUTRA }))} 
                       className={`cursor-pointer rounded-xl border p-4 flex flex-col items-center justify-center transition-all select-none ${formData.platform === Platform.OUTRA ? 'bg-gray-500/20 border-white text-white' : 'bg-dark/30 border-gray-700 text-gray-500 hover:border-gray-500'}`}>
                       <Box className="mb-2"/>
                       <span className="font-bold">Outra</span>
                  </div>
              </div>
              
              {/* Informações detalhadas da plataforma selecionada */}
              {renderPlatformInfo()}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-dark/30 p-6 rounded-2xl border border-gray-800">
            <div className={INPUT_WRAPPER}>
              <label className={LABEL_CLS}>Comissão Plataforma (%)</label>
              <div className="relative">
                  <input type="number" step="0.01" value={getDisplayValue(formData.variableCosts.platformFeePercent)} onChange={(e) => handleNestedChange('variableCosts', 'platformFeePercent', e)} className={INPUT_CLS} placeholder="14" />
                  <Percent className="absolute right-4 top-3.5 text-gray-600 w-4 h-4 select-none" />
              </div>
            </div>
            <div className={INPUT_WRAPPER}>
              <label className={LABEL_CLS}>Taxa Fixa (R$)</label>
              <input type="number" step="0.01" value={getDisplayValue(formData.variableCosts.platformFeeFixed)} onChange={(e) => handleNestedChange('variableCosts', 'platformFeeFixed', e)} className={INPUT_CLS} placeholder="3.00" />
            </div>
            <div className={INPUT_WRAPPER}>
              <label className={LABEL_CLS}>Taxa Cartão (%)</label>
              <div className="relative">
                  <input type="number" step="0.01" value={getDisplayValue(formData.variableCosts.paymentFeePercent)} onChange={(e) => handleNestedChange('variableCosts', 'paymentFeePercent', e)} className={INPUT_CLS} placeholder="4.5" />
                  <CreditCard className="absolute right-4 top-3.5 text-gray-600 w-4 h-4 select-none" />
              </div>
            </div>
            <div className={INPUT_WRAPPER}>
              <label className={LABEL_CLS}>Embalagem (R$)</label>
              <div className="relative">
                  <input type="number" step="0.01" value={getDisplayValue(formData.variableCosts.packagingCost)} onChange={(e) => handleNestedChange('variableCosts', 'packagingCost', e)} className={INPUT_CLS} placeholder="1.50" />
                  <Package className="absolute right-4 top-3.5 text-gray-600 w-4 h-4 select-none" />
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-800">
               <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <label className="flex items-center space-x-3 cursor-pointer select-none bg-dark/50 p-3 rounded-xl border border-gray-700 hover:border-gray-500 transition-colors">
                    <div className={`w-5 h-5 rounded border flex items-center justify-center ${formData.variableCosts.customerPaysShipping ? 'bg-primary border-primary' : 'border-gray-500'}`}>
                        {formData.variableCosts.customerPaysShipping && <Check size={14} className="text-white"/>}
                    </div>
                    <input type="checkbox" checked={formData.variableCosts.customerPaysShipping} onChange={(e) => handleNestedChange('variableCosts', 'customerPaysShipping', e)} className="hidden" />
                    <span className="text-gray-300 text-sm">Frete pago pelo Cliente?</span>
                  </label>
                  
                  {!formData.variableCosts.customerPaysShipping && (
                    <div className="flex-1 animate-fadeIn">
                        <input type="number" step="0.01" value={getDisplayValue(formData.variableCosts.shippingCost)} onChange={(e) => handleNestedChange('variableCosts', 'shippingCost', e)} className={INPUT_CLS} placeholder="Custo Médio de Envio (R$)" />
                    </div>
                  )}
               </div>
            </div>
        </section>

        {/* 3. CUSTOS FIXOS */}
        <section className={SECTION_CLS}>
          <div className="flex items-center mb-8 select-none">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center text-green-500 mr-4">
                <DollarSign className="w-6 h-6" />
            </div>
            <div>
                <h2 className="text-2xl font-heading font-bold text-white">3. Estrutura & Fixos</h2>
                <p className="text-sm text-gray-400">Custo operacional mensal da sua empresa.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1 bg-green-900/10 border border-green-500/20 p-4 rounded-xl">
                 <label className="block text-xs font-bold text-green-400 mb-2 uppercase select-none">Vendas/Mês (Estimado)</label>
                 <input type="number" value={getDisplayValue(formData.fixedCosts.monthlySalesVolume)} onChange={(e) => handleNestedChange('fixedCosts', 'monthlySalesVolume', e)} className={`${INPUT_CLS} border-green-900/50 focus:border-green-500`} placeholder="100" />
                 <p className="text-[10px] text-gray-500 mt-2 leading-tight select-none">Essencial para ratear o custo fixo por unidade.</p>
            </div>
            
            <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-4">
                {['accounting', 'systems', 'staff', 'rent', 'utilities', 'other'].map((costKey) => (
                <div key={costKey} className={INPUT_WRAPPER}>
                    <label className={LABEL_CLS}>
                        {costKey === 'staff' ? 'Equipe' : costKey === 'rent' ? 'Aluguel' : costKey === 'utilities' ? 'Luz/Internet' : costKey === 'accounting' ? 'Contabilidade' : costKey === 'systems' ? 'Sistemas' : 'Outros'}
                    </label>
                    <input 
                        type="number" 
                        step="0.01"
                        value={getDisplayValue((formData.fixedCosts as any)[costKey])} 
                        onChange={(e) => handleNestedChange('fixedCosts', costKey, e)} 
                        className={`${INPUT_CLS} text-sm`} 
                        placeholder="0.00" 
                    />
                </div>
                ))}
            </div>
          </div>
        </section>

        {/* 4. TRIBUTAÇÃO */}
        <section className={SECTION_CLS}>
          <div className="flex items-center mb-8 select-none">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center text-yellow-500 mr-4">
                <FileText className="w-6 h-6" />
            </div>
            <div>
                <h2 className="text-2xl font-heading font-bold text-white">4. Impostos</h2>
                <p className="text-sm text-gray-400">Configure sua carga tributária.</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
             <div className="w-full md:w-1/3">
                <label className={LABEL_CLS}>Regime</label>
                <div className="relative">
                    <select value={formData.taxation.regime} onChange={(e) => updateField('taxation', 'regime', e.target.value)} className={`${INPUT_CLS} appearance-none cursor-pointer`}>
                    {Object.values(TaxRegime).map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                    <div className="absolute right-4 top-4 pointer-events-none text-gray-500">▼</div>
                </div>
             </div>
             
             <div className="w-full md:w-2/3 bg-dark/30 p-4 rounded-xl border border-gray-800 flex flex-col justify-center">
                 {formData.taxation.regime === TaxRegime.SIMPLES && (
                    <div className="animate-fadeIn">
                        <label className={LABEL_CLS}>Alíquota Simples (%)</label>
                        <input type="number" step="0.01" value={getDisplayValue(formData.taxation.simplesRate)} onChange={(e) => handleNestedChange('taxation', 'simplesRate', e)} className={`${INPUT_CLS} w-full`} placeholder="4.0" />
                    </div>
                 )}
                 
                 {formData.taxation.regime === TaxRegime.LUCRO_PRESUMIDO && (
                    <div className="grid grid-cols-3 gap-3 animate-fadeIn">
                       <div><label className={LABEL_CLS}>PIS/COFINS</label><input type="number" value={formData.taxation.presumidoPis + formData.taxation.presumidoCofins} disabled className={`${INPUT_CLS} opacity-50`} /></div>
                       <div><label className={LABEL_CLS}>IRPJ/CSLL</label><input type="number" value={formData.taxation.presumidoIrpj + formData.taxation.presumidoCsll} disabled className={`${INPUT_CLS} opacity-50`} /></div>
                    </div>
                 )}

                {formData.taxation.regime === TaxRegime.MEI && (
                    <div className="text-gray-400 text-sm flex items-center select-none">
                        <Check size={16} className="text-green-500 mr-2" /> MEI paga valor fixo mensal (DAS), não percentual sobre venda.
                    </div>
                 )}
             </div>
          </div>
        </section>

        {/* 5. ESTRATÉGIA FINAL */}
        <section className={`${SECTION_CLS} border-primary/30 shadow-glow-primary/20 relative overflow-hidden`}>
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10"></div>
          
           <div className="flex items-center mb-8 select-none">
             <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white mr-4 shadow-lg">
                <Target className="w-6 h-6" />
             </div>
             <div>
                <h2 className="text-2xl font-heading font-bold text-white">5. Definição de Preço</h2>
                <p className="text-sm text-gray-400">Como você quer fechar a conta?</p>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="space-y-4">
                 <div 
                    onClick={() => setFormData(p => ({...p, mode: CalculationMode.TARGET_MARGIN}))}
                    className={`cursor-pointer p-5 rounded-xl border transition-all flex items-center select-none ${formData.mode === CalculationMode.TARGET_MARGIN ? 'bg-primary/20 border-primary' : 'bg-dark/30 border-gray-700 hover:border-gray-500'}`}
                 >
                    <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${formData.mode === CalculationMode.TARGET_MARGIN ? 'border-primary' : 'border-gray-500'}`}>
                        {formData.mode === CalculationMode.TARGET_MARGIN && <div className="w-3 h-3 rounded-full bg-primary"></div>}
                    </div>
                    <div>
                        <h4 className="font-bold text-white">Margem Alvo (%)</h4>
                        <p className="text-xs text-gray-400">Eu digo quanto quero lucrar, a IA diz o preço.</p>
                    </div>
                 </div>

                 <div 
                    onClick={() => setFormData(p => ({...p, mode: CalculationMode.TARGET_PRICE}))}
                    className={`cursor-pointer p-5 rounded-xl border transition-all flex items-center select-none ${formData.mode === CalculationMode.TARGET_PRICE ? 'bg-primary/20 border-primary' : 'bg-dark/30 border-gray-700 hover:border-gray-500'}`}
                 >
                    <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${formData.mode === CalculationMode.TARGET_PRICE ? 'border-primary' : 'border-gray-500'}`}>
                        {formData.mode === CalculationMode.TARGET_PRICE && <div className="w-3 h-3 rounded-full bg-primary"></div>}
                    </div>
                    <div>
                        <h4 className="font-bold text-white">Preço Final (R$)</h4>
                        <p className="text-xs text-gray-400">Eu digo o preço de venda, a IA calcula o lucro real.</p>
                    </div>
                 </div>
             </div>

             <div className="flex items-center justify-center bg-dark/40 rounded-xl p-6 border border-white/5">
                {formData.mode === CalculationMode.TARGET_MARGIN ? (
                    <div className="w-full">
                        <label className={LABEL_CLS}>Margem de Lucro Desejada (%)</label>
                        <input type="number" name="targetMarginPercent" value={getDisplayValue(formData.targetMarginPercent)} onChange={handleRootChange} className={`${INPUT_CLS} text-2xl font-bold text-center`} placeholder="20" />
                    </div>
                ) : (
                    <div className="w-full">
                        <label className={LABEL_CLS}>Preço de Venda Pretendido (R$)</label>
                        <input type="number" step="0.01" name="targetPrice" value={getDisplayValue(formData.targetPrice)} onChange={handleRootChange} className={`${INPUT_CLS} text-2xl font-bold text-center`} placeholder="0.00" />
                    </div>
                )}
             </div>
          </div>

          <div className="mt-10">
            <button 
                onClick={calculate} 
                disabled={loading}
                className="w-full py-5 bg-primary hover:bg-primary/90 text-white text-xl font-bold rounded-xl shadow-glow-primary transition-all transform active:scale-95 flex items-center justify-center"
            >
                {loading ? (
                    <span className="flex items-center"><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></span> Calculando com IA...</span>
                ) : (
                    <>CALCULAR PREÇO IDEAL AGORA</>
                )}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;