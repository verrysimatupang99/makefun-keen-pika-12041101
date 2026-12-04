import type { MarketEvidence } from './marketEvidence.ts';
import { compactUsd, integer, multiple, usd } from './format.ts';

export function targetPrice(evidence: MarketEvidence): number {
  return evidence.wallUsd + evidence.premiumOverWallUsd;
}

export function buildForecast(evidence: MarketEvidence): string {
  const wall = compactUsd(evidence.wallUsd);
  return `BTC's ${evidence.closeDateUtc} close: ${usd(targetPrice(evidence))}. ${evidence.catalyst} (${evidence.catalystCaveat}) cut ${usd(evidence.flushStartUsd)}→${usd(evidence.flushLowUsd)}; ${evidence.etfScope} lost $${evidence.etfOutflowUsdM}M and puts traded ${multiple(evidence.putVolumeVsCalls)} calls. Broken ${usd(evidence.costBasisUsd)} cost basis caps upside, but ${evidence.wallVenue}'s ${integer(evidence.wallSizeBtc)}-BTC ${wall} wall holds, pinning spot $${evidence.premiumOverWallUsd} higher. Wrong if ${wall} breaks; ±${usd(evidence.roomUsd)} room.`;
}
