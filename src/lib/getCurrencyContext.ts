// src/lib/getCurrencyContext.ts
import { headers, cookies } from "next/headers";
import {
  resolveCountry,
  currencyForCountry,
  DEFAULT_COUNTRY,
} from "./currency";

export async function getCurrencyContext(): Promise<{
  country: string;
  currency: ReturnType<typeof currencyForCountry>;
}> {
  const h = await headers();
  const jar = await cookies();

  const country =
    resolveCountry(h.get("x-country")) ??
    resolveCountry(jar.get("country")?.value) ??
    DEFAULT_COUNTRY;

  return { country, currency: currencyForCountry(country) };
}