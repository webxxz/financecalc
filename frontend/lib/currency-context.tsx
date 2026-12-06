"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { DEFAULT_CURRENCY, currencyFromLocale, isCurrencyCode, type CurrencyCode } from "@/lib/currency";

type CurrencyContextValue = {
  currency: CurrencyCode;
  locale: string;
  setCurrency: (value: CurrencyCode) => void;
};

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

const STORAGE_KEY = "fc_currency";
const CURRENCY_COOKIE = "fc_currency";
const LOCALE_COOKIE = "fc_locale";

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`));
  if (!match) return undefined;
  return decodeURIComponent(match.slice(name.length + 1));
}

function resolveBrowserLocale(): string {
  if (typeof navigator === "undefined") return "en-US";
  return readCookie(LOCALE_COOKIE) || navigator.language || "en-US";
}

function persistCurrency(value: CurrencyCode) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); ignore.
  }
  document.cookie = `${CURRENCY_COOKIE}=${value}; path=/; max-age=31536000; samesite=lax`;
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  // Start deterministic so server and first client render agree; resolve in an effect.
  const [currency, setCurrencyState] = useState<CurrencyCode>(DEFAULT_CURRENCY);
  const [locale, setLocale] = useState<string>("en-US");

  useEffect(() => {
    const resolvedLocale = resolveBrowserLocale();
    // Post-hydration sync from cookies/navigator; cannot run during render without a mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLocale(resolvedLocale);

    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY) ?? readCookie(CURRENCY_COOKIE) ?? null;
    } catch {
      stored = readCookie(CURRENCY_COOKIE) ?? null;
    }

    setCurrencyState(isCurrencyCode(stored) ? stored.toUpperCase() : currencyFromLocale(resolvedLocale));
  }, []);

  const setCurrency = useCallback((value: CurrencyCode) => {
    setCurrencyState(value);
    persistCurrency(value);
  }, []);

  const value = useMemo(() => ({ currency, locale, setCurrency }), [currency, locale, setCurrency]);
  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within CurrencyProvider");
  }
  return context;
}
