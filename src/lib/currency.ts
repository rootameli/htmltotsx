// src/lib/currency.ts
// Option A : le montant 69.90 ne change jamais, seule la devise change.

export const DEFAULT_COUNTRY = "FR";

export const SUPPORTED_CURRENCIES = ["EUR", "CHF", "USD"] as const;
export type SupportedCurrency = (typeof SUPPORTED_CURRENCIES)[number];

export const DEFAULT_CURRENCY: SupportedCurrency = "EUR";

const EUROZONE = new Set([
  "FR","DE","ES","IT","BE","NL","PT","IE","AT","FI","GR","LU",
  "SK","SI","EE","LV","LT","CY","MT","HR",
  "MC","SM","VA","AD","ME","XK",
]);
const CHF_COUNTRIES = new Set(["CH", "LI"]);

/** Pays -> devise, restreint à EUR / CHF / USD. Tout pays hors zone euro/CHF -> USD. */
export function currencyForCountry(country: string | null | undefined): SupportedCurrency {
  if (!country) return DEFAULT_CURRENCY;
  const code = country.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return DEFAULT_CURRENCY;
  if (CHF_COUNTRIES.has(code)) return "CHF";
  if (EUROZONE.has(code)) return "EUR";
  return "USD";
}

export function resolveCountry(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const code = raw.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(code) ? code : null;
}

const formatterCache = new Map<SupportedCurrency, Intl.NumberFormat>();

export function getFormatter(currency: SupportedCurrency): Intl.NumberFormat {
  let fmt = formatterCache.get(currency);
  if (!fmt) {
    fmt = new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency,
      currencyDisplay: "code", // "69,90 EUR" / "69,90 CHF" / "69,90 USD"
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    formatterCache.set(currency, fmt);
  }
  return fmt;
}

/** 69.90 + "CHF" -> "69,90 CHF". Le montant est constant. */
export function formatMoney(amount: number, currency: SupportedCurrency): string {
  return getFormatter(currency).format(amount);
}