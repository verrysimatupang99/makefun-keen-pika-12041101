export interface EntryInspection {
  bytes: number;
  hasText: boolean;
  hasDefinitePrice: boolean;
  hasInvalidation: boolean;
  hasRoom: boolean;
}

export function utf8Bytes(text: string): number {
  return new TextEncoder().encode(text).length;
}

export function inspectEntry(text: string): EntryInspection {
  return {
    bytes: utf8Bytes(text),
    hasText: text.trim().length > 0,
    hasDefinitePrice: /close:\s+\$\d[\d,]*(?:\.\d+)?/.test(text),
    hasInvalidation: /\bWrong\b/i.test(text),
    hasRoom: /±\$\d/.test(text),
  };
}

export function assertValidEntry(text: string): void {
  const inspection = inspectEntry(text);
  const failures: string[] = [];
  if (inspection.bytes < 1 || inspection.bytes > 280) {
    failures.push(`entry.txt must be 1-280 UTF-8 bytes; got ${inspection.bytes}`);
  }
  if (!inspection.hasText) failures.push('entry.txt must not be only white space');
  if (!inspection.hasDefinitePrice) failures.push('forecast must state one definite close price');
  if (!inspection.hasInvalidation) failures.push('forecast must name what proves it wrong');
  if (!inspection.hasRoom) failures.push('forecast must size its room for error');
  if (failures.length > 0) throw new Error(failures.join('; '));
}
