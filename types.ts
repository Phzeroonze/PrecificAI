export enum Platform {
  NUVEMSHOP = 'Nuvemshop',
  SHOPEE = 'Shopee',
  MERCADO_LIVRE = 'Mercado Livre',
  OUTRA = 'Outra / Própria'
}

export enum TaxRegime {
  MEI = 'MEI',
  SIMPLES = 'Simples Nacional',
  LUCRO_PRESUMIDO = 'Lucro Presumido'
}

export enum CalculationMode {
  TARGET_MARGIN = 'Definir Margem Desejada (%)',
  TARGET_PRICE = 'Definir Preço Final (R$)'
}

export interface ProductCosts {
  acquisition: number;
  freightInbound: number;
  purchaseTaxes: number; // ICMS-ST etc.
}

export interface VariableCosts {
  platformFeePercent: number;
  platformFeeFixed: number;
  paymentFeePercent: number;
  marketplaceCommissionPercent: number;
  anticipationFeePercent: number;
  packagingCost: number;
  shippingCost: number; // 0 if customer pays
  customerPaysShipping: boolean;
}

export interface FixedCosts {
  accounting: number;
  systems: number;
  staff: number;
  rent: number;
  utilities: number;
  other: number;
  monthlySalesVolume: number; // To prorate
}

export interface Taxation {
  regime: TaxRegime;
  simplesRate: number; // If Simples
  presumidoPis: number;
  presumidoCofins: number;
  presumidoCsll: number;
  presumidoIrpj: number;
  presumidoIss: number;
  includeInTotal: boolean;
}

export interface ProductInput {
  name: string;
  category: string;
  platform: Platform;
  
  productCosts: ProductCosts;
  variableCosts: VariableCosts;
  fixedCosts: FixedCosts;
  taxation: Taxation;
  
  mode: CalculationMode;
  targetMarginPercent: number;
  targetPrice: number;
}

export interface CalculationResult {
  id: string;
  input: ProductInput;
  timestamp: number;
  
  // Costs Breakdown
  realTotalCost: number; // CTR (Base + Fixed Prorated + Packaging + Shipping)
  fixedCostPerUnit: number;
  
  // Calculated Values
  sellingPrice: number; // The calculated ideal price or the manually set price
  taxesAmount: number;
  variableFeesAmount: number; // Platform + Cards + Commissions
  
  // Margins
  netProfit: number;
  realMarginPercent: number;
  
  // Price Points
  minPrice: number; // Break even
  suggestedPrice: number; // Ideal
  premiumPrice: number; // +15-30%
  
  aiAnalysis?: string;
  warnings: string[];
}