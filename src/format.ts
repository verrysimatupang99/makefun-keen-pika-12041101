export function usd(value: number): string {
  return `$${value.toLocaleString('en-US')}`;
}

export function compactUsd(value: number): string {
  if (value % 1000 === 0) return `$${value / 1000}K`;
  return usd(value);
}

export function integer(value: number): string {
  return value.toLocaleString('en-US');
}

export function multiple(value: number): string {
  return `${value.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')}×`;
}
