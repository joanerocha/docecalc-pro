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

const MILK_DENSITY = 1.032;

export function calculate(
  input: CalculationInput
): CalculationResult {

  const brix = input.brix / 100;
  const solids = input.solids / 100;

  /*
      Equação:

      Leite = (KgDoce × Brix)
               -------------------
      ST + (Brix / Proporção)

  */

  const milkKg =
    (input.desiredKg * brix) /
    (solids + (brix / input.proportion));

  const sugarKg =
    milkKg / input.proportion;

  const milkLiters =
    milkKg / MILK_DENSITY;

  /*
      Água evaporada

      Massa inicial
      menos
      massa final
  */

  const evaporatedWater =
    (milkKg + sugarKg) -
    input.desiredKg;

  return {

    milkKg,

    milkLiters,

    sugarKg,

    evaporatedWater,

  };

}