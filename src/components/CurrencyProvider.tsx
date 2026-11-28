"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { getFormatter, type SupportedCurrency } from "@/lib/currency";

type Ctx = {
  country: string;
  currency: SupportedCurrency;
  format: (amount: number) => string;
};

const CurrencyContext = createContext<Ctx | null>(null);

export function CurrencyProvider({
  initialCountry,
  initialCurrency,
  children,
}: {
  initialCountry: string;
  initialCurrency: SupportedCurrency;
  children: ReactNode;
}) {
  const value = useMemo<Ctx>(
    () => ({
      country: initialCountry,
      currency: initialCurrency,
      format: (amount) => getFormatter(initialCurrency).format(amount),
    }),
    [initialCountry, initialCurrency],
  );
  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): Ctx {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within <CurrencyProvider>");
  return ctx;
}