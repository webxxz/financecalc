export type CurrencyCode = string;

export const DEFAULT_CURRENCY: CurrencyCode = "USD";

export type Currency = {
  code: CurrencyCode;
  name: string;
};

// ISO 4217 active currencies, alphabetised by code.
export const CURRENCIES: Currency[] = [
  { code: "AED", name: "UAE Dirham" },
  { code: "AFN", name: "Afghan Afghani" },
  { code: "ALL", name: "Albanian Lek" },
  { code: "AMD", name: "Armenian Dram" },
  { code: "ANG", name: "Netherlands Antillean Guilder" },
  { code: "AOA", name: "Angolan Kwanza" },
  { code: "ARS", name: "Argentine Peso" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "AWG", name: "Aruban Florin" },
  { code: "AZN", name: "Azerbaijani Manat" },
  { code: "BAM", name: "Bosnian Convertible Mark" },
  { code: "BBD", name: "Barbadian Dollar" },
  { code: "BDT", name: "Bangladeshi Taka" },
  { code: "BGN", name: "Bulgarian Lev" },
  { code: "BHD", name: "Bahraini Dinar" },
  { code: "BIF", name: "Burundian Franc" },
  { code: "BMD", name: "Bermudian Dollar" },
  { code: "BND", name: "Brunei Dollar" },
  { code: "BOB", name: "Bolivian Boliviano" },
  { code: "BRL", name: "Brazilian Real" },
  { code: "BSD", name: "Bahamian Dollar" },
  { code: "BTN", name: "Bhutanese Ngultrum" },
  { code: "BWP", name: "Botswana Pula" },
  { code: "BYN", name: "Belarusian Ruble" },
  { code: "BZD", name: "Belize Dollar" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "CDF", name: "Congolese Franc" },
  { code: "CHF", name: "Swiss Franc" },
  { code: "CLP", name: "Chilean Peso" },
  { code: "CNY", name: "Chinese Yuan" },
  { code: "COP", name: "Colombian Peso" },
  { code: "CRC", name: "Costa Rican Colon" },
  { code: "CUP", name: "Cuban Peso" },
  { code: "CVE", name: "Cape Verdean Escudo" },
  { code: "CZK", name: "Czech Koruna" },
  { code: "DJF", name: "Djiboutian Franc" },
  { code: "DKK", name: "Danish Krone" },
  { code: "DOP", name: "Dominican Peso" },
  { code: "DZD", name: "Algerian Dinar" },
  { code: "EGP", name: "Egyptian Pound" },
  { code: "ERN", name: "Eritrean Nakfa" },
  { code: "ETB", name: "Ethiopian Birr" },
  { code: "EUR", name: "Euro" },
  { code: "FJD", name: "Fijian Dollar" },
  { code: "FKP", name: "Falkland Islands Pound" },
  { code: "GBP", name: "British Pound" },
  { code: "GEL", name: "Georgian Lari" },
  { code: "GHS", name: "Ghanaian Cedi" },
  { code: "GIP", name: "Gibraltar Pound" },
  { code: "GMD", name: "Gambian Dalasi" },
  { code: "GNF", name: "Guinean Franc" },
  { code: "GTQ", name: "Guatemalan Quetzal" },
  { code: "GYD", name: "Guyanese Dollar" },
  { code: "HKD", name: "Hong Kong Dollar" },
  { code: "HNL", name: "Honduran Lempira" },
  { code: "HTG", name: "Haitian Gourde" },
  { code: "HUF", name: "Hungarian Forint" },
  { code: "IDR", name: "Indonesian Rupiah" },
  { code: "ILS", name: "Israeli New Shekel" },
  { code: "INR", name: "Indian Rupee" },
  { code: "IQD", name: "Iraqi Dinar" },
  { code: "IRR", name: "Iranian Rial" },
  { code: "ISK", name: "Icelandic Krona" },
  { code: "JMD", name: "Jamaican Dollar" },
  { code: "JOD", name: "Jordanian Dinar" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "KES", name: "Kenyan Shilling" },
  { code: "KGS", name: "Kyrgyzstani Som" },
  { code: "KHR", name: "Cambodian Riel" },
  { code: "KMF", name: "Comorian Franc" },
  { code: "KPW", name: "North Korean Won" },
  { code: "KRW", name: "South Korean Won" },
  { code: "KWD", name: "Kuwaiti Dinar" },
  { code: "KYD", name: "Cayman Islands Dollar" },
  { code: "KZT", name: "Kazakhstani Tenge" },
  { code: "LAK", name: "Lao Kip" },
  { code: "LBP", name: "Lebanese Pound" },
  { code: "LKR", name: "Sri Lankan Rupee" },
  { code: "LRD", name: "Liberian Dollar" },
  { code: "LSL", name: "Lesotho Loti" },
  { code: "LYD", name: "Libyan Dinar" },
  { code: "MAD", name: "Moroccan Dirham" },
  { code: "MDL", name: "Moldovan Leu" },
  { code: "MGA", name: "Malagasy Ariary" },
  { code: "MKD", name: "Macedonian Denar" },
  { code: "MMK", name: "Myanmar Kyat" },
  { code: "MNT", name: "Mongolian Tugrik" },
  { code: "MOP", name: "Macanese Pataca" },
  { code: "MRU", name: "Mauritanian Ouguiya" },
  { code: "MUR", name: "Mauritian Rupee" },
  { code: "MVR", name: "Maldivian Rufiyaa" },
  { code: "MWK", name: "Malawian Kwacha" },
  { code: "MXN", name: "Mexican Peso" },
  { code: "MYR", name: "Malaysian Ringgit" },
  { code: "MZN", name: "Mozambican Metical" },
  { code: "NAD", name: "Namibian Dollar" },
  { code: "NGN", name: "Nigerian Naira" },
  { code: "NIO", name: "Nicaraguan Cordoba" },
  { code: "NOK", name: "Norwegian Krone" },
  { code: "NPR", name: "Nepalese Rupee" },
  { code: "NZD", name: "New Zealand Dollar" },
  { code: "OMR", name: "Omani Rial" },
  { code: "PAB", name: "Panamanian Balboa" },
  { code: "PEN", name: "Peruvian Sol" },
  { code: "PGK", name: "Papua New Guinean Kina" },
  { code: "PHP", name: "Philippine Peso" },
  { code: "PKR", name: "Pakistani Rupee" },
  { code: "PLN", name: "Polish Zloty" },
  { code: "PYG", name: "Paraguayan Guarani" },
  { code: "QAR", name: "Qatari Riyal" },
  { code: "RON", name: "Romanian Leu" },
  { code: "RSD", name: "Serbian Dinar" },
  { code: "RUB", name: "Russian Ruble" },
  { code: "RWF", name: "Rwandan Franc" },
  { code: "SAR", name: "Saudi Riyal" },
  { code: "SBD", name: "Solomon Islands Dollar" },
  { code: "SCR", name: "Seychellois Rupee" },
  { code: "SDG", name: "Sudanese Pound" },
  { code: "SEK", name: "Swedish Krona" },
  { code: "SGD", name: "Singapore Dollar" },
  { code: "SHP", name: "Saint Helena Pound" },
  { code: "SLE", name: "Sierra Leonean Leone" },
  { code: "SOS", name: "Somali Shilling" },
  { code: "SRD", name: "Surinamese Dollar" },
  { code: "SSP", name: "South Sudanese Pound" },
  { code: "STN", name: "Sao Tome and Principe Dobra" },
  { code: "SVC", name: "Salvadoran Colon" },
  { code: "SYP", name: "Syrian Pound" },
  { code: "SZL", name: "Swazi Lilangeni" },
  { code: "THB", name: "Thai Baht" },
  { code: "TJS", name: "Tajikistani Somoni" },
  { code: "TMT", name: "Turkmenistani Manat" },
  { code: "TND", name: "Tunisian Dinar" },
  { code: "TOP", name: "Tongan Pa anga" },
  { code: "TRY", name: "Turkish Lira" },
  { code: "TTD", name: "Trinidad and Tobago Dollar" },
  { code: "TWD", name: "New Taiwan Dollar" },
  { code: "TZS", name: "Tanzanian Shilling" },
  { code: "UAH", name: "Ukrainian Hryvnia" },
  { code: "UGX", name: "Ugandan Shilling" },
  { code: "USD", name: "US Dollar" },
  { code: "UYU", name: "Uruguayan Peso" },
  { code: "UZS", name: "Uzbekistani Som" },
  { code: "VES", name: "Venezuelan Bolivar" },
  { code: "VND", name: "Vietnamese Dong" },
  { code: "VUV", name: "Vanuatu Vatu" },
  { code: "WST", name: "Samoan Tala" },
  { code: "XAF", name: "Central African CFA Franc" },
  { code: "XCD", name: "East Caribbean Dollar" },
  { code: "XOF", name: "West African CFA Franc" },
  { code: "XPF", name: "CFP Franc" },
  { code: "YER", name: "Yemeni Rial" },
  { code: "ZAR", name: "South African Rand" },
  { code: "ZMW", name: "Zambian Kwacha" },
  { code: "ZWG", name: "Zimbabwe Gold" },
];

export const CURRENCY_CODES: CurrencyCode[] = CURRENCIES.map((currency) => currency.code);

const CURRENCY_CODE_SET = new Set(CURRENCY_CODES);

export type MajorCountry = {
  code: string;
  name: string;
  currency: CurrencyCode;
  locale: string;
};

// Top markets by population plus key English-speaking/high-traffic regions.
// Used to surface the most relevant countries at the top of the currency picker.
export const MAJOR_COUNTRIES: MajorCountry[] = [
  { code: "IN", name: "India", currency: "INR", locale: "en-IN" },
  { code: "CN", name: "China", currency: "CNY", locale: "zh-CN" },
  { code: "US", name: "United States", currency: "USD", locale: "en-US" },
  { code: "ID", name: "Indonesia", currency: "IDR", locale: "id-ID" },
  { code: "PK", name: "Pakistan", currency: "PKR", locale: "en-PK" },
  { code: "NG", name: "Nigeria", currency: "NGN", locale: "en-NG" },
  { code: "BR", name: "Brazil", currency: "BRL", locale: "pt-BR" },
  { code: "BD", name: "Bangladesh", currency: "BDT", locale: "bn-BD" },
  { code: "RU", name: "Russia", currency: "RUB", locale: "ru-RU" },
  { code: "MX", name: "Mexico", currency: "MXN", locale: "es-MX" },
  { code: "JP", name: "Japan", currency: "JPY", locale: "ja-JP" },
  { code: "PH", name: "Philippines", currency: "PHP", locale: "en-PH" },
  { code: "EG", name: "Egypt", currency: "EGP", locale: "ar-EG" },
  { code: "VN", name: "Vietnam", currency: "VND", locale: "vi-VN" },
  { code: "IR", name: "Iran", currency: "IRR", locale: "en-US" },
  { code: "TR", name: "Turkey", currency: "TRY", locale: "tr-TR" },
  { code: "DE", name: "Germany", currency: "EUR", locale: "de-DE" },
  { code: "GB", name: "United Kingdom", currency: "GBP", locale: "en-GB" },
  { code: "CA", name: "Canada", currency: "CAD", locale: "en-CA" },
];

const MAJOR_CURRENCY_SET = new Set(MAJOR_COUNTRIES.map((country) => country.currency));

/** Major countries de-duplicated by currency (first country wins). */
export const MAJOR_COUNTRY_CURRENCIES: MajorCountry[] = MAJOR_COUNTRIES.filter(
  (country, index, list) => list.findIndex((item) => item.currency === country.currency) === index,
);

/** Remaining currencies not represented by a major country. */
export const OTHER_CURRENCIES: Currency[] = CURRENCIES.filter((item) => !MAJOR_CURRENCY_SET.has(item.code));

export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return typeof value === "string" && CURRENCY_CODE_SET.has(value.toUpperCase());
}

// Map a representative locale per currency so Intl formats symbols/grouping naturally.
const LOCALE_BY_CURRENCY: Record<string, string> = {
  AED: "ar-AE",
  AUD: "en-AU",
  BDT: "bn-BD",
  BRL: "pt-BR",
  CAD: "en-CA",
  CHF: "de-CH",
  CNY: "zh-CN",
  CZK: "cs-CZ",
  DKK: "da-DK",
  EGP: "ar-EG",
  EUR: "de-DE",
  GBP: "en-GB",
  HKD: "zh-HK",
  HUF: "hu-HU",
  IDR: "id-ID",
  ILS: "he-IL",
  INR: "en-IN",
  JPY: "ja-JP",
  KES: "en-KE",
  KRW: "ko-KR",
  MXN: "es-MX",
  MYR: "ms-MY",
  NGN: "en-NG",
  NOK: "nb-NO",
  NZD: "en-NZ",
  PHP: "en-PH",
  PKR: "en-PK",
  PLN: "pl-PL",
  RON: "ro-RO",
  RUB: "ru-RU",
  SAR: "ar-SA",
  SEK: "sv-SE",
  SGD: "en-SG",
  THB: "th-TH",
  TRY: "tr-TR",
  TWD: "zh-TW",
  UAH: "uk-UA",
  USD: "en-US",
  VND: "vi-VN",
  ZAR: "en-ZA",
};

export function localeForCurrency(currency: CurrencyCode): string {
  return LOCALE_BY_CURRENCY[currency.toUpperCase()] ?? "en-US";
}

// Country (region subtag) → default currency. Covers the most common markets.
const REGION_CURRENCY: Record<string, CurrencyCode> = {
  AE: "AED", AR: "ARS", AT: "EUR", AU: "AUD", BD: "BDT", BE: "EUR", BG: "BGN",
  BH: "BHD", BR: "BRL", BW: "BWP", CA: "CAD", CH: "CHF", CL: "CLP", CN: "CNY",
  CO: "COP", CZ: "CZK", DE: "EUR", DK: "DKK", DZ: "DZD", EE: "EUR", EG: "EGP",
  ES: "EUR", ET: "ETB", FI: "EUR", FR: "EUR", GB: "GBP", GH: "GHS", GR: "EUR",
  HK: "HKD", HU: "HUF", ID: "IDR", IE: "EUR", IL: "ILS", IN: "INR", IQ: "IQD",
  IR: "IRR", IS: "ISK", IT: "EUR", JM: "JMD", JO: "JOD", JP: "JPY", KE: "KES",
  KH: "KHR", KR: "KRW", KW: "KWD", KZ: "KZT", LK: "LKR", LT: "EUR", LU: "EUR",
  LV: "EUR", LY: "LYD", MA: "MAD", MM: "MMK", MN: "MNT", MU: "MUR", MV: "MVR",
  MX: "MXN", MY: "MYR", MZ: "MZN", NA: "NAD", NG: "NGN", NL: "EUR", NO: "NOK",
  NP: "NPR", NZ: "NZD", OM: "OMR", PE: "PEN", PH: "PHP", PK: "PKR", PL: "PLN",
  PT: "EUR", QA: "QAR", RO: "RON", RS: "RSD", RU: "RUB", SA: "SAR", SE: "SEK",
  SG: "SGD", SI: "EUR", SK: "EUR", TH: "THB", TN: "TND", TR: "TRY", TT: "TTD",
  TW: "TWD", TZ: "TZS", UA: "UAH", UG: "UGX", US: "USD", UY: "UYU", UZ: "UZS",
  VE: "VES", VN: "VND", ZA: "ZAR", ZM: "ZMW", ZW: "ZWG",
};

const LANGUAGE_CURRENCY: Record<string, CurrencyCode> = {
  bn: "BDT",
  cs: "CZK",
  da: "DKK",
  de: "EUR",
  el: "EUR",
  en: "USD",
  es: "EUR",
  fi: "EUR",
  fr: "EUR",
  he: "ILS",
  hi: "INR",
  hu: "HUF",
  id: "IDR",
  it: "EUR",
  ja: "JPY",
  ko: "KRW",
  ms: "MYR",
  nb: "NOK",
  nl: "EUR",
  pl: "PLN",
  pt: "EUR",
  ro: "RON",
  ru: "RUB",
  sv: "SEK",
  th: "THB",
  tr: "TRY",
  uk: "UAH",
  vi: "VND",
  zh: "CNY",
};

/** Resolve a sensible default currency from a BCP-47 locale like "en-IN" or "pt-BR". */
export function currencyFromLocale(locale?: string | null): CurrencyCode {
  if (!locale || typeof locale !== "string") return DEFAULT_CURRENCY;
  const normalized = locale.trim().replace(/_/g, "-");
  if (!normalized) return DEFAULT_CURRENCY;

  let region: string | undefined;
  try {
    region = new Intl.Locale(normalized).maximize().region;
  } catch {
    const match = normalized.match(/[-_]([A-Za-z]{2})(?:\b|$)/);
    region = match ? match[1].toUpperCase() : undefined;
  }
  if (region && REGION_CURRENCY[region]) return REGION_CURRENCY[region];

  const language = normalized.slice(0, 2).toLowerCase();
  return LANGUAGE_CURRENCY[language] ?? DEFAULT_CURRENCY;
}

type CurrencyFormatOptions = {
  locale?: string;
  maximumFractionDigits?: number;
  minimumFractionDigits?: number;
  compact?: boolean;
};

/** Format an amount as currency using Intl, with graceful fallback. */
export function formatCurrency(value: number, currency: CurrencyCode, options: CurrencyFormatOptions = {}): string {
  if (!Number.isFinite(value)) return "—";
  const code = currency.toUpperCase();
  const locale = options.locale || localeForCurrency(code);
  const maximumFractionDigits = options.maximumFractionDigits ?? 2;
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: code,
      maximumFractionDigits,
      ...(options.minimumFractionDigits !== undefined ? { minimumFractionDigits: options.minimumFractionDigits } : {}),
      ...(options.compact ? { notation: "compact" as const } : {}),
    }).format(value);
  } catch {
    return `${code} ${formatNumber(value, { locale, maximumFractionDigits })}`;
  }
}

type NumberFormatOptions = {
  locale?: string;
  maximumFractionDigits?: number;
  minimumFractionDigits?: number;
};

/** Format a plain number using Intl, with graceful fallback. */
export function formatNumber(value: number, options: NumberFormatOptions = {}): string {
  if (!Number.isFinite(value)) return "—";
  const locale = options.locale || "en-US";
  try {
    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: options.maximumFractionDigits ?? 2,
      ...(options.minimumFractionDigits !== undefined ? { minimumFractionDigits: options.minimumFractionDigits } : {}),
    }).format(value);
  } catch {
    return String(value);
  }
}
