import { GoogleGenAI } from "@google/genai";
import { CalculationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePricingAnalysis = async (result: CalculationResult): Promise<string> => {
  const prompt = `
    Atue como um consultor financeiro sênior para e-commerce.
    Analise os seguintes dados financeiros detalhados do produto "${result.input.name}":
    
    --- DADOS ---
    Preço de Venda: R$ ${result.sellingPrice.toFixed(2)}
    Custo Total Real (Produtos + Impostos + Taxas + Fixos): R$ ${result.realTotalCost.toFixed(2)}
    Lucro Líquido: R$ ${result.netProfit.toFixed(2)}
    Margem Real: ${result.realMarginPercent.toFixed(2)}%
    
    Regime Tributário: ${result.input.taxation.regime}
    Taxas Variáveis Totais (R$): R$ ${result.variableFeesAmount.toFixed(2)}
    Custos Fixos Rateados (R$): R$ ${result.fixedCostPerUnit.toFixed(2)}
    
    Avisos do Sistema: ${result.warnings.join(', ') || 'Nenhum aviso crítico.'}
    
    --- TAREFA ---
    Forneça uma análise curta, técnica e direta (Markdown):
    1. **Saúde da Margem**: A margem de ${result.realMarginPercent.toFixed(1)}% é saudável para a categoria ${result.input.category}?
    2. **Impacto de Taxas/Impostos**: Comente brevemente se os custos variáveis ou impostos estão consumindo muito do lucro.
    3. **Recomendação**: Se a margem for baixa, sugira onde cortar (negociar taxa, fornecedor, etc). Se for alta, sugira estratégias de escala.
    
    Não use floreios. Seja numérico e estratégico.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    
    return response.text || "Análise indisponível.";
  } catch (error) {
    console.error("Erro na IA:", error);
    return "Não foi possível gerar a análise de IA no momento.";
  }
};