export const CURRENCIES = [
  { code: 'USD', symbol: '$', rate: 1 },
  { code: 'EUR', symbol: '€', rate: 0.92 },
  { code: 'AED', symbol: 'AED ', rate: 3.6725 },
];

export function convert(usd, currencyCode) {
  const c = CURRENCIES.find((item) => item.code === currencyCode) || CURRENCIES[0];
  return usd * c.rate;
}

export function formatMoney(usd, currencyCode) {
  const c = CURRENCIES.find((item) => item.code === currencyCode) || CURRENCIES[0];
  const value = convert(usd, c.code);
  return `${c.symbol}${Math.round(value).toLocaleString('en-US')}`;
}

export function formatCompact(usd, currencyCode) {
  const c = CURRENCIES.find((item) => item.code === currencyCode) || CURRENCIES[0];
  const value = convert(usd, c.code);
  if (value >= 1_000_000) return `${c.symbol}${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${c.symbol}${Math.round(value / 1_000)}K`;
  return `${c.symbol}${Math.round(value)}`;
}