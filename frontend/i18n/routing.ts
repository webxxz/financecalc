import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "hi", "es"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeCookie: {
    name: "fc_nav_locale",
  },
});

export type AppLocale = (typeof routing.locales)[number];
