import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download, RefreshCw, Save, FileText, ArrowLeft, AlertTriangle, Info, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import ReactMarkdown from 'react-markdown';
import { ProductInput, CalculationResult, CalculationMode, TaxRegime } from '../types';
import { generatePricingAnalysis } from '../services/geminiService';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const input = location.state?.input as ProductInput;
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [saved, setSaved] = useState(false);
  const [aiLoading, setAiLoading] = useState(true);

  useEffect(() => {
    if (!input) {
      navigate('/painel');
      return;
    }

    // 1. CUSTO PRODUTO
    const acquisition = input.productCosts.acquisition;
    const freightIn = input.productCosts.freightInbound;
    const purchaseTax = input.productCosts.purchaseTaxes;
    const totalAcquisition = acquisition + freightIn + purchaseTax;

    // 2. CUSTOS FIXOS (Rateio)
    const fixedTotal = Object.values(input.fixedCosts).reduce((sum, val) => sum + (typeof val === 'number' && val !== input.fixedCosts.monthlySalesVolume ? val : 0), 0);
    const fixedPerUnit = input.fixedCosts.monthlySalesVolume > 0 ? fixedTotal / input.fixedCosts.monthlySalesVolume : 0;

    // 3. CUSTO BASE (CTR Parcial)
    // Includes packaging and outbound shipping if seller pays
    const packaging = input.variableCosts.packagingCost;
    const shippingOut = input.variableCosts.customerPaysShipping ? 0 : input.variableCosts.shippingCost;
    const baseCost = totalAcquisition + fixedPerUnit + packaging + shippingOut;

    // 4. VARIÁVEIS (Percentuais e Fixos)
    const feePercent = input.variableCosts.platformFeePercent / 100;
    const feeFixed = input.variableCosts.platformFeeFixed;
    const cardPercent = input.variableCosts.paymentFeePercent / 100;
    const commissionPercent = input.variableCosts.marketplaceCommissionPercent / 100;
    const anticipationPercent = input.variableCosts.anticipationFeePercent / 100;
    
    // Tributos sobre Venda
    let taxPercent = 0;
    if (input.taxation.includeInTotal) {
        if (input.taxation.regime === TaxRegime.SIMPLES) {
            taxPercent = input.taxation.simplesRate / 100;
        } else if (input.taxation.regime === TaxRegime.LUCRO_PRESUMIDO) {
            const { presumidoPis, presumidoCofins, presumidoCsll, presumidoIrpj, presumidoIss } = input.taxation;
            taxPercent = (presumidoPis + presumidoCofins + presumidoCsll + presumidoIrpj + presumidoIss) / 100;
        }
        // MEI is 0% on revenue (fixed DAS)
    }

    const totalVariablePercent = feePercent + cardPercent + commissionPercent + anticipationPercent + taxPercent;

    let finalPrice = 0;
    let netProfit = 0;
    let realMargin = 0;
    let warnings: string[] = [];

    // LÓGICA DE CÁLCULO
    if (input.mode === CalculationMode.TARGET_MARGIN) {
        const targetMargin = input.targetMarginPercent / 100;
        // Formula: Price = (BaseCost + FixedFees) / (1 - (TotalVar% + TargetMargin%))
        const divisor = 1 - (totalVariablePercent + targetMargin);
        
        if (divisor <= 0) {
            warnings.push("A soma das taxas + margem ultrapassa 100%. Impossível calcular preço positivo.");
            finalPrice = 0;
        } else {
            finalPrice = (baseCost + feeFixed) / divisor;
        }
    } else {
        // TARGET_PRICE mode
        finalPrice = input.targetPrice;
    }

    // Recalcular finais com o preço definido
    const taxesValue = finalPrice * taxPercent;
    const varFeesValue = (finalPrice * (feePercent + cardPercent + commissionPercent + anticipationPercent)) + feeFixed;
    
    // CTR Real = Base Cost + Taxes + Variable Fees
    const realTotalCost = baseCost + taxesValue + varFeesValue;
    
    netProfit = finalPrice - realTotalCost;
    realMargin = finalPrice > 0 ? (netProfit / finalPrice) * 100 : 0;

    // Validations
    if (realMargin < 10) warnings.push("Margem perigosamente baixa (<10%). Risco de prejuízo.");
    if (realMargin < 0) warnings.push("MARGEM NEGATIVA DETECTADA. Aumente o preço ou reduza custos.");
    if (input.variableCosts.platformFeePercent > 20) warnings.push("Taxas de marketplace acima de 20%. Avalie outras plataformas.");
    if (input.variableCosts.customerPaysShipping) warnings.push("Frete por conta do cliente: Verifique o SLA de envio para não ser penalizado.");

    // Price Points
    const minPrice = (baseCost + feeFixed) / (1 - totalVariablePercent); // Break even (Margin = 0)
    const suggested = finalPrice;
    const premium = suggested * 1.25;

    const calcResult: CalculationResult = {
        id: crypto.randomUUID(),
        input,
        timestamp: Date.now(),
        realTotalCost,
        fixedCostPerUnit: fixedPerUnit,
        sellingPrice: finalPrice,
        taxesAmount: taxesValue,
        variableFeesAmount: varFeesValue,
        netProfit,
        realMarginPercent: realMargin,
        minPrice,
        suggestedPrice: suggested,
        premiumPrice: premium,
        warnings
    };

    setResult(calcResult);

    generatePricingAnalysis(calcResult).then(analysis => {
        setResult(prev => prev ? { ...prev, aiAnalysis: analysis } : null);
        setAiLoading(false);
    });

  }, [input, navigate]);

  const handleSave = () => {
    if (!result) return;
    const history = JSON.parse(localStorage.getItem('precifiqai_history') || '[]');
    history.push(result);
    localStorage.setItem('precifiqai_history', JSON.stringify(history));
    setSaved(true);
  };

  if (!result) return (
    <div className="flex items-center justify-center min-h-screen">
        <div className="text-center animate-pulse">
            <RefreshCw className="w-10 h-10 text-primary mx-auto mb-4 animate-spin" />
            <h2 className="text-xl font-bold">Calculando com Precisão de IA...</h2>
            <p className="text-gray-400 mt-2">Analisando mais de 150 pontos de dados</p>
        </div>
    </div>
  );

  const dataDistribution = [
    { name: 'Produto', value: result.input.productCosts.acquisition, color: '#2E2E2E' },
    { name: 'Fixo Rateado', value: result.fixedCostPerUnit, color: '#555' },
    { name: 'Taxas/Variáveis', value: result.variableFeesAmount, color: '#6A00FF' },
    { name: 'Impostos', value: result.taxesAmount, color: '#FF9900' },
    { name: 'Lucro', value: result.netProfit > 0 ? result.netProfit : 0, color: '#00F0FF' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <button onClick={() => navigate('/painel', { state: { input: result.input } })} className="mb-6 flex items-center text-gray-400 hover:text-white no-print">
        <ArrowLeft className="w-4 h-4 mr-2" /> Voltar para Edição
      </button>

      {/* Warnings Section */}
      {result.warnings.length > 0 && (
        <div className="bg-red-900/20 border border-red-500/50 rounded-xl p-4 mb-8 animate-fadeIn">
           <h3 className="flex items-center text-red-400 font-bold mb-2"><AlertTriangle className="w-5 h-5 mr-2" /> Pontos de Atenção</h3>
           <ul className="list-disc list-inside text-red-200/80 text-sm space-y-1">
              {result.warnings.map((w, i) => <li key={i}>{w}</li>)}
           </ul>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Main Numbers & Report */}
        <div className="lg:col-span-2 space-y-8">
            
            {/* Hero Price Card */}
            <div className="bg-surface border border-gray-700 rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-glow-primary">
                 <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-accent"></div>
                 <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
                     <div>
                        <h2 className="text-gray-400 text-sm uppercase tracking-wider mb-1">Preço de Venda {result.input.mode === CalculationMode.TARGET_MARGIN ? 'Sugerido' : 'Definido'}</h2>
                        <div className="text-5xl md:text-6xl font-bold font-heading text-white drop-shadow-lg my-3">
                            R$ {result.sellingPrice.toFixed(2)}
                        </div>
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${result.realMarginPercent >= 10 ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
                            {result.realMarginPercent >= 10 ? <CheckCircle className="w-4 h-4 mr-2" /> : <AlertTriangle className="w-4 h-4 mr-2" />}
                            Margem Real: {result.realMarginPercent.toFixed(2)}%
                        </div>
                     </div>
                     <div className="text-left md:text-right p-4 bg-gray-900/40 rounded-xl md:bg-transparent md:p-0">
                        <p className="text-sm text-gray-500">Lucro Líquido / un</p>
                        <p className={`text-2xl md:text-3xl font-bold ${result.netProfit > 0 ? 'text-green-400' : 'text-red-500'}`}>R$ {result.netProfit.toFixed(2)}</p>
                     </div>
                 </div>
            </div>

            {/* Layered Report (DRE simplificada) */}
            <div className="bg-secondary border border-gray-800 rounded-2xl overflow-hidden shadow-lg">
                <div className="bg-gray-900/50 px-6 py-4 border-b border-gray-800 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <h3 className="font-bold flex items-center"><FileText className="w-4 h-4 mr-2 text-primary" /> Relatório de Composição (Unitário)</h3>
                    <span className="text-xs text-gray-500">Baseado em {result.input.fixedCosts.monthlySalesVolume} vendas/mês</span>
                </div>
                <div className="divide-y divide-gray-800 text-sm">
                    <div className="flex justify-between px-6 py-3 hover:bg-white/5">
                        <span>(+) Preço de Venda</span>
                        <span className="font-bold text-white">R$ {result.sellingPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between px-6 py-3 hover:bg-white/5 text-gray-400">
                        <span className="pl-4">(-) Custo Aquisição + Frete In + ST</span>
                        <span className="text-red-400/80">- R$ {(result.input.productCosts.acquisition + result.input.productCosts.freightInbound + result.input.productCosts.purchaseTaxes).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between px-6 py-3 hover:bg-white/5 text-gray-400">
                         <span className="pl-4">(-) Custos Fixos Rateados</span>
                         <span className="text-red-400/80">- R$ {result.fixedCostPerUnit.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between px-6 py-3 hover:bg-white/5 text-gray-400">
                         <span className="pl-4">(-) Embalagem + Envio</span>
                         <span className="text-red-400/80">- R$ {(result.input.variableCosts.packagingCost + (result.input.variableCosts.customerPaysShipping ? 0 : result.input.variableCosts.shippingCost)).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between px-6 py-3 hover:bg-white/5 text-gray-400">
                         <span className="pl-4">(-) Taxas Variáveis (Plataforma/Cartão)</span>
                         <span className="text-red-400/80">- R$ {result.variableFeesAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between px-6 py-3 hover:bg-white/5 text-gray-400">
                         <span className="pl-4">(-) Impostos ({result.input.taxation.regime})</span>
                         <span className="text-red-400/80">- R$ {result.taxesAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between px-6 py-4 bg-green-900/10 border-t border-gray-800">
                        <span className="font-bold text-green-400">(=) Lucro Líquido Real</span>
                        <span className="font-bold text-green-400 text-lg">R$ {result.netProfit.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            {/* AI Analysis */}
            <div className="bg-surface border border-gray-700 rounded-2xl p-6 shadow-lg">
                <h3 className="font-bold mb-4 text-accent flex items-center"><CheckCircle className="w-4 h-4 mr-2" /> Análise Estratégica IA</h3>
                <div className="prose prose-invert prose-sm max-w-none text-gray-300">
                    {aiLoading ? (
                      <div className="flex items-center space-x-2 animate-pulse text-gray-400">
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-100"></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200"></div>
                        <span>Gerando recomendações estratégicas...</span>
                      </div>
                    ) : (
                      <ReactMarkdown>{result.aiAnalysis || ''}</ReactMarkdown>
                    )}
                </div>
            </div>
        </div>

        {/* Right Column: Charts & Actions */}
        <div className="space-y-6">
            {/* Price Spectrum */}
            <div className="bg-secondary border border-gray-800 rounded-2xl p-6 shadow-lg">
                <h3 className="text-sm font-bold mb-4 text-gray-400 uppercase">Espectro de Preço</h3>
                <div className="space-y-4">
                    <div className="p-3 bg-red-900/10 rounded-lg border border-red-900/30">
                        <p className="text-xs text-red-400 mb-1">Preço Mínimo (Zero Lucro)</p>
                        <p className="text-lg font-bold text-gray-200">R$ {result.minPrice.toFixed(2)}</p>
                    </div>
                    <div className="p-3 bg-primary/10 rounded-lg border border-primary/30">
                        <p className="text-xs text-primary mb-1">Preço Ideal (Margem Alvo)</p>
                        <p className="text-lg font-bold text-white">R$ {result.suggestedPrice.toFixed(2)}</p>
                    </div>
                    <div className="p-3 bg-accent/10 rounded-lg border border-accent/30">
                        <p className="text-xs text-accent mb-1">Preço Premium (+25%)</p>
                        <p className="text-lg font-bold text-white">R$ {result.premiumPrice.toFixed(2)}</p>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="bg-surface border border-gray-800 rounded-2xl p-6 h-80 shadow-lg flex flex-col">
                <h3 className="text-xs text-center text-gray-500 mb-2">Destino da Receita</h3>
                <div className="flex-grow">
                  <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                          <Pie
                              data={dataDistribution}
                              cx="50%"
                              cy="50%"
                              innerRadius={50}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                          >
                              {dataDistribution.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0.2)" />
                              ))}
                          </Pie>
                          <Tooltip 
                             formatter={(value: number) => `R$ ${value.toFixed(2)}`}
                             contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px', color: '#fff' }}
                             itemStyle={{ color: '#fff' }}
                          />
                      </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-x-4 gap-y-2 flex-wrap mt-2">
                    {dataDistribution.map((d, i) => (
                        <div key={i} className="flex items-center text-[10px] text-gray-400">
                            <div className="w-2 h-2 rounded-full mr-1" style={{backgroundColor: d.color}}></div>
                            {d.name}
                        </div>
                    ))}
                </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 no-print">
                <button onClick={handleSave} disabled={saved} className={`w-full py-3 rounded-xl flex items-center justify-center font-medium transition-colors shadow-lg ${saved ? 'bg-green-900/30 text-green-500 border border-green-900/50' : 'bg-primary hover:bg-primary/80 text-white'}`}>
                    <Save className="w-4 h-4 mr-2" /> {saved ? 'Salvo no Histórico' : 'Salvar Cálculo'}
                </button>
                <button onClick={() => window.print()} className="w-full py-3 bg-secondary hover:bg-gray-800 border border-gray-700 text-gray-300 rounded-xl flex items-center justify-center transition-colors">
                    <FileText className="w-4 h-4 mr-2" /> Imprimir / PDF
                </button>
                <button onClick={() => navigate('/painel', { state: { input: result.input } })} className="w-full py-3 bg-secondary hover:bg-gray-800 border border-gray-700 text-gray-300 rounded-xl flex items-center justify-center transition-colors">
                    <RefreshCw className="w-4 h-4 mr-2" /> Editar Dados
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Results;