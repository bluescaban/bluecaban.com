/**
 * Synthetic fixtures for the Trellis Partner Hub clean-room demo.
 * All entities, products, and pricing are invented (Build Plan §7) —
 * zero client IP, no Microsoft terminology or fictional-universe names.
 */

export interface TrellisProduct {
  id: string;
  name: string;
  pricePerSeatMo: number;
}

export const TRELLIS_PRODUCTS: TrellisProduct[] = [
  { id: "workspace-pro", name: "Trellis Workspace Pro", pricePerSeatMo: 18 },
  { id: "synth-ai", name: "Trellis Synth AI Add-on", pricePerSeatMo: 14 },
  { id: "shield", name: "Trellis Shield Enterprise", pricePerSeatMo: 11.5 },
  { id: "flex-bundle", name: "Trellis Flex Bundle", pricePerSeatMo: 28.5 },
];

export interface TrellisReseller {
  id: string;
  name: string;
  seats: number;
  currentArr: number;
  fitScore: number;
  recommendedProductId: string;
  signal: string;
}

export const TRELLIS_RESELLERS: TrellisReseller[] = [
  {
    id: "puget-sound-it",
    name: "Puget Sound IT",
    seats: 240,
    currentArr: 51840,
    fitScore: 92,
    recommendedProductId: "synth-ai",
    signal: "AI add-on attach rate is 2.1× the distributor median; renewal in 45 days.",
  },
  {
    id: "evergreen-retail",
    name: "Evergreen Retail Systems",
    seats: 180,
    currentArr: 38880,
    fitScore: 87,
    recommendedProductId: "flex-bundle",
    signal: "Expanding to 14 new stores; bundle closes the Workspace + Shield gap in one motion.",
  },
  {
    id: "rainier-logistics",
    name: "Rainier Logistics",
    seats: 125,
    currentArr: 27000,
    fitScore: 78,
    recommendedProductId: "shield",
    signal: "Security review flagged after RFP; Shield Enterprise directly answers compliance asks.",
  },
  {
    id: "cascade-manufacturing",
    name: "Cascade Manufacturing Co.",
    seats: 310,
    currentArr: 66960,
    fitScore: 64,
    recommendedProductId: "workspace-pro",
    signal: "Seat true-up overdue by one quarter; add seats now before renewal pricing resets.",
  },
  {
    id: "olympic-health",
    name: "Olympic Health IT",
    seats: 90,
    currentArr: 19440,
    fitScore: 58,
    recommendedProductId: "synth-ai",
    signal: "Small footprint, high intent — pilot cohort completed 11 of 12 enablement modules.",
  },
];

export interface BenefitPack {
  id: string;
  name: string;
  monthlyPrice: number;
  blurb: string;
  requiredTier: string;
  requiredRevenue: number;
}

export const BENEFIT_PACKS: BenefitPack[] = [
  {
    id: "launch",
    name: "Launch Pack",
    monthlyPrice: 499,
    blurb: "Co-marketing credits, enablement seats, and partner directory placement.",
    requiredTier: "Registered",
    requiredRevenue: 0,
  },
  {
    id: "growth",
    name: "Growth Pack",
    monthlyPrice: 999,
    blurb: "Launch benefits plus deal-registration desk, QBR analytics, and priority support.",
    requiredTier: "Silver",
    requiredRevenue: 100000,
  },
  {
    id: "scale",
    name: "Scale Pack",
    monthlyPrice: 2499,
    blurb: "Growth benefits plus dedicated alliance manager, custom pricing desk, and executive sponsorship.",
    requiredTier: "Gold",
    requiredRevenue: 250000,
  },
];

export const DEMO_PARTNER = {
  name: "Cascadia Channel Group",
  tier: "Silver",
  channelRevenue: 184000,
} as const;

export function packEligibility(pack: BenefitPack) {
  const tierRank: Record<string, number> = {
    Registered: 0,
    Silver: 1,
    Gold: 2,
  };
  const tierOk = (tierRank[DEMO_PARTNER.tier] ?? 0) >= (tierRank[pack.requiredTier] ?? 0);
  const revenueOk = DEMO_PARTNER.channelRevenue >= pack.requiredRevenue;
  return { eligible: tierOk && revenueOk, tierOk, revenueOk };
}

export const RECOMMENDER_SCRIPT =
  "Ranked by fit score across your five resellers. Puget Sound IT leads at 92 — the Synth AI attach signal is 2.1x the median and their renewal lands in 45 days, so this is the lowest-effort expansion. Evergreen Retail (87) is opening 14 stores and fits the Flex Bundle in a single motion. Rainier Logistics (78) needs Shield Enterprise to clear its security review. Select an opportunity below to price it in the deal calculator — nothing is committed until you approve the diff.";

export function eligibilityExplanation(pack: BenefitPack): string {
  const { tierOk, revenueOk } = packEligibility(pack);
  const unmet: string[] = [];
  if (!tierOk) {
    unmet.push(
      `Gold tier (Cascadia Channel Group is currently ${DEMO_PARTNER.tier})`
    );
  }
  if (!revenueOk) {
    unmet.push(
      `$${pack.requiredRevenue.toLocaleString()} annual channel revenue (currently $${DEMO_PARTNER.channelRevenue.toLocaleString()} — $${(
        pack.requiredRevenue - DEMO_PARTNER.channelRevenue
      ).toLocaleString()} short)`
    );
  }
  return (
    `The ${pack.name} requires ${unmet.join(" and ")}. ` +
    "Checking the three open Q1 goals: closing the Puget Sound IT Synth AI expansion and retaining the Flex Channel migration cohort would add roughly $71K in annualized channel revenue — the fastest credible path to the $250K threshold. " +
    "Next step: approve the Puget Sound IT quote below, then request a Gold-tier review once booked revenue crosses the threshold. No purchase was attempted and nothing was charged."
  );
}

export const usd = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: n % 1 === 0 ? 0 : 2,
  });
