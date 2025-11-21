import { Platform, TaxRegime, CalculationMode, ProductInput } from './types';

export const DEFAULT_INPUT: ProductInput = {
  name: '',
  category: '',
  platform: Platform.SHOPEE,
  
  productCosts: {
    acquisition: 0,
    freightInbound: 0,
    purchaseTaxes: 0
  },
  variableCosts: {
    platformFeePercent: 14, // Default Shopee approx
    platformFeeFixed: 0,
    paymentFeePercent: 0,
    marketplaceCommissionPercent: 0,
    anticipationFeePercent: 0,
    packagingCost: 0,
    shippingCost: 0,
    customerPaysShipping: true
  },
  fixedCosts: {
    accounting: 0,
    systems: 0,
    staff: 0,
    rent: 0,
    utilities: 0,
    other: 0,
    monthlySalesVolume: 100 // Default to avoid division by zero
  },
  taxation: {
    regime: TaxRegime.SIMPLES,
    simplesRate: 4, // Default simplistic rate
    presumidoPis: 0.65,
    presumidoCofins: 3,
    presumidoCsll: 1,
    presumidoIrpj: 1.2,
    presumidoIss: 0,
    includeInTotal: true
  },
  
  mode: CalculationMode.TARGET_MARGIN,
  targetMarginPercent: 20,
  targetPrice: 0
};

export const CREDENTIALS = {
  user: 'Precifiqaicliente',
  pass: 'Precifiqai'
};