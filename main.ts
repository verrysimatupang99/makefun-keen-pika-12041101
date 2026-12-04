import { marketEvidence } from './src/marketEvidence.ts';
import { buildForecast } from './src/forecast.ts';
import { assertValidEntry } from './src/gate.ts';
import { writeEntry } from './src/output.ts';

const text = buildForecast(marketEvidence);
assertValidEntry(text);
writeEntry(text);
