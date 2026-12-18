"use client";

import { useSyncExternalStore } from "react";

import { ALL_CALCULATORS } from "@/lib/calculators";

const STORAGE_KEY = "fc_recent_calculators";
const MAX_RECENT = 6;
const EMPTY: string[] = [];
const KNOWN_SLUGS = new Set(ALL_CALCULATORS.map((calculator) => calculator.slug));

const listeners = new Set<() => void>();
let cached: string[] | null = null;

function sanitize(raw: unknown): string[] {
  if (!Array.isArray(raw)) return EMPTY;
  const result: string[] = [];
  for (const value of raw) {
    if (typeof value !== "string" || !KNOWN_SLUGS.has(value) || result.includes(value)) continue;
    result.push(value);
    if (result.length >= MAX_RECENT) break;
  }
  return result;
}

function readStorage(): string[] {
  try {
    return sanitize(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]"));
  } catch {
    return EMPTY;
  }
}

function notify() {
  listeners.forEach((listener) => listener());
}

function onStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY) return;
  cached = null;
  notify();
}

export function subscribeRecentCalculators(listener: () => void): () => void {
  if (typeof window !== "undefined" && listeners.size === 0) {
    window.addEventListener("storage", onStorage);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined" && listeners.size === 0) {
      window.removeEventListener("storage", onStorage);
    }
  };
}

export function getRecentCalculatorSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY;
  if (cached === null) cached = readStorage();
  return cached;
}

export function getRecentCalculatorServerSnapshot(): string[] {
  return EMPTY;
}

export function rememberCalculatorSlug(slug: string): void {
  if (typeof window === "undefined" || !KNOWN_SLUGS.has(slug)) return;
  const current = readStorage();
  if (current[0] === slug) return;
  const next = [slug, ...current.filter((item) => item !== slug)].slice(0, MAX_RECENT);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    return;
  }
  cached = next;
  notify();
}

export function clearRecentCalculators(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // storage unavailable - still clear the in-memory snapshot
  }
  cached = EMPTY;
  notify();
}

export function useRecentCalculatorSlugs(): string[] {
  return useSyncExternalStore(
    subscribeRecentCalculators,
    getRecentCalculatorSnapshot,
    getRecentCalculatorServerSnapshot
  );
}
