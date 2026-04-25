import { PRICING } from './constants';

export interface PriceConfig {
  type: string;
  rooms: string;
  extras: string[];
}

export function calculatePrice(config: PriceConfig): number {
  const roomData = PRICING.rooms.find((r) => r.id === config.rooms);
  const basePrice = roomData?.price ?? 2500;

  let multiplier = 1;
  if (config.type === 'renovation') {
    multiplier = PRICING.renovationMultiplier;
  } else if (config.type === 'house') {
    multiplier = PRICING.generalMultiplier;
  }

  const extrasTotal = config.extras.reduce((sum, extraId) => {
    const extra = PRICING.extras.find((e) => e.id === extraId);
    return sum + (extra?.price ?? 0);
  }, 0);

  return Math.round(basePrice * multiplier + extrasTotal);
}
