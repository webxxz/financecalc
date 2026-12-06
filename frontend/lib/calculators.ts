export type CalculatorEntry = {
  slug: string;
  title: string;
  description: string;
  region?: "in";
};

export type CalculatorGroup = {
  id: string;
  name: string;
  blurb: string;
  items: CalculatorEntry[];
};

export const CALCULATOR_GROUPS: CalculatorGroup[] = [
  {
    id: "borrow",
    name: "Borrow & repay",
    blurb: "Test a loan before you sign it — installments, eligibility, and the real cost of credit.",
    items: [
      { slug: "emi", title: "EMI Calculator", description: "Monthly installment, total payment, and interest." },
      {
        slug: "home-loan-eligibility",
        title: "Home Loan Eligibility",
        description: "Estimate the maximum loan your income can support.",
      },
      { slug: "car-loan", title: "Car Loan EMI", description: "Instalment and interest for a vehicle loan." },
      { slug: "mortgage", title: "Mortgage Calculator", description: "Monthly housing cost with tax and insurance." },
      {
        slug: "mortgage-refinance",
        title: "Mortgage Refinance",
        description: "Compare your current and proposed refinance terms.",
      },
      {
        slug: "loan-comparison",
        title: "Loan Comparison",
        description: "Two offers side by side: monthly payment, interest, and lifetime cost.",
      },
      {
        slug: "extra-payment",
        title: "Extra Payment Payoff",
        description: "See how extra monthly payments shorten the loan and cut interest.",
      },
      {
        slug: "apr",
        title: "APR Calculator",
        description: "The true annual cost of a loan once fees are included.",
      },
      {
        slug: "mortgage-affordability",
        title: "Mortgage Affordability",
        description: "Estimate the home price your income can comfortably support.",
      },
      {
        slug: "loan-interest-rate",
        title: "Loan Interest Rate Finder",
        description: "Reverse-calculate the rate behind a known EMI.",
      },
      { slug: "loan-tenure", title: "Loan Tenure Finder", description: "Work out the payoff period from a target EMI." },
      {
        slug: "credit-card-payoff",
        title: "Credit Card Payoff",
        description: "Minimum payments, interest cost, and a debt-free date.",
      },
      {
        slug: "debt-payoff",
        title: "Debt Payoff Planner",
        description: "Snowball versus avalanche across multiple debts.",
      },
    ],
  },
  {
    id: "credit",
    name: "Credit & debt",
    blurb: "Know your utilization, test a transfer, and price a consolidation before you sign.",
    items: [
      {
        slug: "credit-utilization",
        title: "Credit Utilization",
        description: "See your utilization ratio and how much to pay down to hit a target.",
      },
      {
        slug: "balance-transfer",
        title: "Balance Transfer",
        description: "Compare interest with and without a promotional transfer offer.",
      },
      {
        slug: "debt-consolidation",
        title: "Debt Consolidation",
        description: "Weigh a single consolidation loan against your current payments.",
      },
    ],
  },
  {
    id: "grow",
    name: "Grow & invest",
    blurb: "See compounding clearly — contributions, time, and return, in one projection.",
    items: [
      { slug: "sip", title: "SIP Calculator", description: "Monthly investing and long-term growth.", region: "in" },
      {
        slug: "investment-growth",
        title: "Investment Growth",
        description: "Lump-sum growth with optional contributions.",
      },
      { slug: "compound-interest", title: "Compound Interest", description: "Interest on interest, year by year." },
      {
        slug: "cagr",
        title: "CAGR Calculator",
        description: "The smoothed annual growth rate between a start and end value.",
      },
      { slug: "roi", title: "ROI Calculator", description: "Net profit and percentage return on an investment." },
      {
        slug: "dividend-reinvestment",
        title: "Dividend Reinvestment",
        description: "Grow a portfolio by reinvesting dividends year after year.",
      },
      { slug: "fd", title: "Fixed Deposit", description: "Maturity value and interest for a term deposit.", region: "in" },
      { slug: "rd", title: "Recurring Deposit", description: "Monthly deposits and maturity corpus.", region: "in" },
      { slug: "ppf", title: "PPF Calculator", description: "15-year public provident fund corpus.", region: "in" },
    ],
  },
  {
    id: "earn",
    name: "Earn & save",
    blurb: "Know what your time is worth, then build the cushion and the goal behind it.",
    items: [
      {
        slug: "salary-hourly",
        title: "Salary to Hourly",
        description: "Convert an annual salary into an hourly, daily, and weekly rate.",
      },
      {
        slug: "overtime-pay",
        title: "Overtime Pay",
        description: "Regular pay, overtime pay, and your total annual compensation.",
      },
      {
        slug: "freelance-rate",
        title: "Freelance Rate",
        description: "The hourly rate that covers expenses and your income target.",
      },
      {
        slug: "emergency-fund",
        title: "Emergency Fund",
        description: "How much to set aside and how many months you already cover.",
      },
      {
        slug: "savings-goal",
        title: "Savings Goal",
        description: "The monthly amount needed to hit a target on time.",
      },
    ],
  },
  {
    id: "home",
    name: "Home & property",
    blurb: "Rent or own, let it out, and see whether the numbers carry themselves.",
    items: [
      {
        slug: "rent-vs-buy",
        title: "Rent vs Buy",
        description: "Compare the true cost of renting with owning over time.",
      },
      {
        slug: "rental-yield",
        title: "Rental Yield",
        description: "Gross and net yield after vacancy and operating costs.",
      },
      {
        slug: "rental-cash-flow",
        title: "Rental Cash Flow",
        description: "Monthly cash left after vacancy, costs, and the mortgage.",
      },
    ],
  },
  {
    id: "business",
    name: "Business & protection",
    blurb: "Find the break-even point, test your runway, and size cover for the people who rely on you.",
    items: [
      {
        slug: "break-even",
        title: "Break-Even",
        description: "See how many units or sales cover your fixed costs.",
      },
      {
        slug: "cash-runway",
        title: "Cash Runway",
        description: "Estimate how many months your cash balance will last.",
      },
      {
        slug: "dscr",
        title: "Debt Service Coverage",
        description: "Check operating income against annual loan payments.",
      },
      {
        slug: "life-cover",
        title: "Life Cover",
        description: "Size a life insurance gap from income, debt, and savings.",
      },
    ],
  },
  {
    id: "plan",
    name: "Plan & protect",
    blurb: "Budget, net worth, retirement, inflation, tax, and currency — the whole picture.",
    items: [
      { slug: "budget", title: "Budget Calculator", description: "Check your plan against the 50/30/20 rule." },
      { slug: "net-worth", title: "Net Worth Calculator", description: "Assets minus liabilities, in one number." },
      { slug: "inflation", title: "Inflation Calculator", description: "What your money will actually buy later." },
      {
        slug: "retirement-withdrawal",
        title: "Retirement Withdrawal",
        description: "Sustainable income and the funding gap.",
      },
      {
        slug: "retirement-corpus",
        title: "Retirement Corpus",
        description: "The nest egg needed to fund your expenses after inflation.",
      },
      {
        slug: "swp",
        title: "Systematic Withdrawal (SWP)",
        description: "How long a corpus lasts under a fixed monthly withdrawal.",
      },
      { slug: "tax", title: "Income Tax Calculator", description: "Old regime versus new, side by side.", region: "in" },
      {
        slug: "currency-converter",
        title: "Currency Converter",
        description: "Live exchange rates for 150+ currencies.",
      },
    ],
  },
];

export const ALL_CALCULATORS: CalculatorEntry[] = CALCULATOR_GROUPS.flatMap((group) => group.items);

export const CALCULATOR_COUNT = ALL_CALCULATORS.length;

export function calculatorHref(slug: string): string {
  const entry = ALL_CALCULATORS.find((calculator) => calculator.slug === slug);
  return entry?.region === "in" ? `/in/calculators/${slug}` : `/calculators/${slug}`;
}
