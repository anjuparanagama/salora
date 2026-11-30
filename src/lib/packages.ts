import { PRICING_TIERS, type PricingTier } from '../data/landing';

export interface ApiPricingPlan {
  id: string;
  name: string;
  code: string;
  description?: string | null;
  price_monthly: number | string;
  price_yearly: number | string;
  currency?: string;
  max_branches?: number;
  max_staff?: number;
  max_services?: number;
  max_products?: number;
  features?: string[];
  is_active?: boolean;
  is_popular?: boolean;
}

export interface NormalizedPlan {
  id: string;
  name: string;
  subtitle: string;
  priceMonthly: number;
  priceYearly: number;
  currency: string;
  badge?: string;
  featured: boolean;
  ctaLabel: string;
  features: string[];
}

export function formatCurrency(amount: number, currency = 'LKR'): string {
  if (!Number.isFinite(amount) || amount <= 0) {
    return 'Free';
  }
  return `${currency} ${Math.round(amount).toLocaleString('en-US')}`;
}

export function normalizeApiPlan(plan: ApiPricingPlan): NormalizedPlan {
  const monthly = Number(plan.price_monthly ?? 0);
  const yearly = Number(plan.price_yearly ?? 0);
  const currency = plan.currency || 'LKR';

  const limits: string[] = [];
  if (plan.max_branches) limits.push(`Up to ${plan.max_branches} ${plan.max_branches === 1 ? 'Branch' : 'Branches'}`);
  if (plan.max_staff) limits.push(`Up to ${plan.max_staff} Staff Members`);
  if (plan.max_services) limits.push(`Up to ${plan.max_services} Services`);
  if (plan.max_products) limits.push(`Up to ${plan.max_products} Products`);

  const features =
    Array.isArray(plan.features) && plan.features.length > 0
      ? plan.features
      : limits;

  return {
    id: plan.id,
    name: plan.name,
    subtitle: plan.description || 'Complete salon POS & appointment tools',
    priceMonthly: monthly,
    priceYearly: yearly > 0 ? yearly : monthly * 12,
    currency,
    badge: plan.is_popular ? 'Most Popular' : undefined,
    featured: Boolean(plan.is_popular),
    ctaLabel: monthly === 0 ? 'Start Free' : 'Get Started Now',
    features,
  };
}

export function fallbackNormalizedPlans(): NormalizedPlan[] {
  return PRICING_TIERS.map((tier: PricingTier, idx: number) => {
    const numericPrice = Number(tier.price.replace(/[^0-9.]/g, '')) || 0;
    return {
      id: `fallback-${idx}`,
      name: tier.name,
      subtitle: tier.subtitle,
      priceMonthly: numericPrice,
      priceYearly: numericPrice > 0 ? numericPrice * 10 : 0,
      currency: 'LKR',
      badge: tier.badge,
      featured: Boolean(tier.featured),
      ctaLabel: tier.ctaLabel,
      features: tier.features,
    };
  });
}

export async function fetchSalonPackages(apiUrl: string | undefined): Promise<NormalizedPlan[]> {
  if (!apiUrl) {
    return fallbackNormalizedPlans();
  }

  try {
    const response = await fetch(apiUrl, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return fallbackNormalizedPlans();
    }

    const data = (await response.json()) as { plans?: ApiPricingPlan[] };
    const activePlans = (data.plans || []).filter((p) => p.is_active !== false);

    if (activePlans.length === 0) {
      return fallbackNormalizedPlans();
    }

    return activePlans.map(normalizeApiPlan);
  } catch {
    return fallbackNormalizedPlans();
  }
}
