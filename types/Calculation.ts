export interface CalculationInput {
  desiredKg: number;
  brix: number;
  solids: number;
  proportion: number;
}

export interface CalculationResult {
  milkKg: number;
  milkLiters: number;
  sugarKg: number;
  evaporatedWater: number;
}