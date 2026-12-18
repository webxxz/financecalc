"use client";

import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";

import { useRouter } from "@/i18n/navigation";
import { CALCULATOR_GROUPS, calculatorHref } from "@/lib/calculators";
import { useRecentCalculatorSlugs } from "@/lib/recent-calculators";

type SearchItem = {
  slug: string;
  title: string;
  description: string;
  group: string;
};

const SEARCH_ITEMS: SearchItem[] = CALCULATOR_GROUPS.flatMap((group) =>
  group.items.map((item) => ({
    slug: item.slug,
    title: item.title,
    description: item.description,
    group: group.name,
  }))
);

const MAX_RESULTS = 16;

type CalculatorSearchProps = {
  variant?: "header" | "menu";
  enableShortcut?: boolean;
  onOpen?: () => void;
};

export default function CalculatorSearch({
  variant = "header",
  enableShortcut = variant === "header",
  onOpen,
}: CalculatorSearchProps) {
  const t = useTranslations("Nav");
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const recentSlugs = useRecentCalculatorSlugs();

  useEffect(() => {
    if (!enableShortcut) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setQuery("");
        setActiveIndex(0);
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enableShortcut]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      if (recentSlugs.length === 0) return SEARCH_ITEMS.slice(0, 10);
      const recent = recentSlugs.flatMap((slug) => {
        const item = SEARCH_ITEMS.find((entry) => entry.slug === slug);
        return item ? [item] : [];
      });
      const recentSet = new Set(recent.map((item) => item.slug));
      return [...recent, ...SEARCH_ITEMS.filter((item) => !recentSet.has(item.slug))].slice(0, 10);
    }
    const terms = normalized.split(/\s+/);
    return SEARCH_ITEMS.filter((item) => {
      const haystack = `${item.title} ${item.description} ${item.group} ${item.slug}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    }).slice(0, MAX_RESULTS);
  }, [query, recentSlugs]);

  const safeActiveIndex = results.length === 0 ? 0 : Math.min(activeIndex, results.length - 1);

  useEffect(() => {
    if (!open || results.length === 0) return;
    document.getElementById(`calculator-search-option-${safeActiveIndex}`)?.scrollIntoView({ block: "nearest" });
  }, [open, safeActiveIndex, results.length]);

  const openDialog = () => {
    onOpen?.();
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  };

  const closeDialog = () => setOpen(false);

  const goTo = (item: SearchItem) => {
    setOpen(false);
    setQuery("");
    router.push(calculatorHref(item.slug));
  };

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (results.length > 0) setActiveIndex((safeActiveIndex + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length > 0) setActiveIndex((safeActiveIndex - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = results[safeActiveIndex];
      if (item) goTo(item);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closeDialog();
    }
  };

  const searchIcon = (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5 shrink-0">
      <circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.4" />
      <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );

  return (
    <>
      {variant === "header" ? (
        <button
          type="button"
          onClick={openDialog}
          aria-label={t("searchCalculators")}
          aria-haspopup="dialog"
          className="hidden items-center gap-2 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs text-content-muted transition-colors hover:border-line-strong hover:text-content-primary md:inline-flex"
        >
          {searchIcon}
          <span>{t("search")}</span>
          <kbd className="rounded border border-line px-1 font-mono text-[10px] leading-4">⌘K</kbd>
        </button>
      ) : (
        <button
          type="button"
          onClick={openDialog}
          aria-label={t("searchCalculators")}
          aria-haspopup="dialog"
          className="flex items-center justify-between rounded-lg px-3 py-3 text-base text-content-secondary transition-colors hover:bg-surface-subtle hover:text-content-primary"
        >
          <span className="flex items-center gap-2.5">
            {searchIcon}
            {t("searchCalculators")}
          </span>
          <span aria-hidden="true" className="text-content-muted">
            →
          </span>
        </button>
      )}

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-3 pt-[10vh] backdrop-blur-sm sm:px-4 sm:pt-[14vh]"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("searchCalculators")}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              {searchIcon}
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder={t("searchPlaceholder")}
                aria-label={t("searchPlaceholder")}
                role="combobox"
                aria-expanded="true"
                aria-controls="calculator-search-results"
                aria-autocomplete="list"
                aria-activedescendant={
                  results.length > 0 ? `calculator-search-option-${safeActiveIndex}` : undefined
                }
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent py-4 text-base text-content-primary outline-none placeholder:text-content-muted"
              />
              <button
                type="button"
                onClick={closeDialog}
                aria-label={t("closeMenu")}
                className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[10px] text-content-muted transition-colors hover:border-line-strong hover:text-content-primary"
              >
                Esc
              </button>
            </div>

            <ul
              id="calculator-search-results"
              role="listbox"
              aria-label={t("searchCalculators")}
              className="max-h-[55vh] overflow-y-auto p-2"
            >
              {results.length === 0 ? (
                <li className="px-3 py-10 text-center text-sm text-content-muted">{t("searchEmpty")}</li>
              ) : (
                results.map((item, index) => {
                  const active = index === safeActiveIndex;
                  return (
                    <li key={item.slug} role="option" aria-selected={active}>
                      <button
                        type="button"
                        id={`calculator-search-option-${index}`}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => goTo(item)}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                          active ? "bg-accent-soft" : "hover:bg-surface-subtle"
                        }`}
                      >
                        <span className="min-w-0">
                          <span
                            className={`block truncate text-sm font-medium ${
                              active ? "text-accent-ink" : "text-content-primary"
                            }`}
                          >
                            {item.title}
                          </span>
                          <span className="block truncate text-xs text-content-muted">
                            {item.group} · {item.description}
                          </span>
                        </span>
                        {active ? (
                          <span aria-hidden="true" className="shrink-0 text-xs text-content-muted">
                            ↵
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>

            <div className="hidden items-center justify-between gap-3 border-t border-line px-4 py-2 text-[11px] text-content-muted sm:flex">
              <span>{t("searchHint")}</span>
              <span className="font-mono">
                {results.length}/{SEARCH_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
