export interface MarketEvidence {
  closeDateUtc: string;
  catalyst: string;
  catalystCaveat: string;
  flushStartUsd: number;
  flushLowUsd: number;
  etfScope: string;
  etfOutflowUsdM: number;
  putVolumeVsCalls: number;
  costBasisUsd: number;
  wallVenue: string;
  wallSizeBtc: number;
  wallUsd: number;
  premiumOverWallUsd: number;
  roomUsd: number;
}

export const marketEvidence: MarketEvidence = {
  closeDateUtc: '6 Dec UTC',
  catalyst: 'NSA quantum scare',
  catalystCaveat: 'no exploit',
  flushStartUsd: 59640,
  flushLowUsd: 50114,
  etfScope: 'US spot ETFs',
  etfOutflowUsdM: 715.6,
  putVolumeVsCalls: 1.55,
  costBasisUsd: 52884,
  wallVenue: 'Binance',
  wallSizeBtc: 696,
  wallUsd: 50000,
  premiumOverWallUsd: 300,
  roomUsd: 700,
};
