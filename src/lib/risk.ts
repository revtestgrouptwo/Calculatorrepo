export type StressInput = {
  revenueShock: number;
  marginCompression: number;
  rateShock: number;
};
export type StressResult = {
  revenue: number;
  ebitda: number;
  leverage: number;
  coverage: number;
  liquidity: number;
  riskRating: string;
  breached: string[];
};

type Financial = {
  revenue: number;
  ebitda: number;
  netDebt: number;
  cash: number;
  interestExpense: number;
};
type Covenant = {
  name: string;
  metric: string;
  threshold: number;
  operator: string;
};

export function runStress(
  financial: Financial,
  covenants: Covenant[],
  input: StressInput,
): StressResult {
  const revenue = financial.revenue * (1 - input.revenueShock / 100);
  const baseMargin = financial.ebitda / financial.revenue;
  const ebitda = Math.max(
    0,
    revenue * Math.max(0, baseMargin - input.marginCompression / 100),
  );
  const interest =
    financial.interestExpense + financial.netDebt * (input.rateShock / 10000);
  const leverage = ebitda > 0 ? financial.netDebt / ebitda : 99;
  const coverage = interest > 0 ? ebitda / interest : 99;
  const liquidity = financial.cash - financial.netDebt * 0.02;
  const values: Record<string, number> = { leverage, coverage, liquidity };
  const breached = covenants
    .filter((covenant) => {
      const value = values[covenant.metric] ?? 0;
      return covenant.operator === "max"
        ? value > covenant.threshold
        : value < covenant.threshold;
    })
    .map((covenant) => covenant.name);
  const riskRating =
    breached.length >= 2
      ? "CCC"
      : breached.length === 1
        ? "B"
        : leverage > 4
          ? "BB-"
          : "BBB-";
  return {
    revenue,
    ebitda,
    leverage,
    coverage,
    liquidity,
    riskRating,
    breached,
  };
}
