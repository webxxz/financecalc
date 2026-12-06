from fastapi import APIRouter, Request

from app.core.config import get_settings
from app.schemas.calculators import (
    APRRequest,
    BalanceTransferRequest,
    BreakEvenRequest,
    BudgetRequest,
    CAGRRequest,
    CarLoanRequest,
    CashRunwayRequest,
    CompoundInterestRequest,
    CreditCardPayoffRequest,
    CreditUtilizationRequest,
    DebtConsolidationRequest,
    DebtPayoffRequest,
    DividendReinvestmentRequest,
    DSCRRequest,
    EmergencyFundRequest,
    EMIRequest,
    ExtraPaymentRequest,
    FDRequest,
    FreelanceRateRequest,
    HomeLoanEligibilityRequest,
    InflationRequest,
    InvestmentGrowthRequest,
    LoanComparisonRequest,
    LoanInterestRateRequest,
    LoanTenureRequest,
    LifeCoverRequest,
    MortgageAffordabilityRequest,
    MortgageRequest,
    NetWorthRequest,
    OvertimePayRequest,
    PPFRequest,
    RDRequest,
    RentVsBuyRequest,
    RentalCashFlowRequest,
    RentalYieldRequest,
    RetirementCorpusRequest,
    RetirementRequest,
    RetirementWithdrawalRequest,
    ROIRequest,
    SalaryHourlyRequest,
    SavingsGoalRequest,
    SIPRequest,
    SWPRequest,
    TaxRequest,
)
from app.schemas.common import StandardResponse
from app.services.calculators import (
    calculate_apr,
    calculate_balance_transfer,
    calculate_break_even,
    calculate_budget,
    calculate_cagr,
    calculate_car_loan,
    calculate_cash_runway,
    calculate_compound_interest,
    calculate_credit_card_payoff,
    calculate_credit_utilization,
    calculate_debt_consolidation,
    calculate_debt_payoff,
    calculate_dividend_reinvestment,
    calculate_dscr,
    calculate_emergency_fund,
    calculate_emi,
    calculate_extra_payment,
    calculate_fd,
    calculate_freelance_rate,
    calculate_home_loan_eligibility,
    calculate_inflation,
    calculate_investment_growth,
    calculate_loan_comparison,
    calculate_loan_interest_rate,
    calculate_loan_tenure,
    calculate_life_cover,
    calculate_mortgage,
    calculate_mortgage_affordability,
    calculate_net_worth,
    calculate_overtime_pay,
    calculate_ppf,
    calculate_rd,
    calculate_rent_vs_buy,
    calculate_rental_cash_flow,
    calculate_rental_yield,
    calculate_retirement,
    calculate_retirement_corpus,
    calculate_retirement_withdrawal,
    calculate_roi,
    calculate_salary_hourly,
    calculate_savings_goal,
    calculate_sip,
    calculate_swp,
    calculate_tax,
)
from app.utils.limiter import limiter

router = APIRouter(tags=["calculators"])
settings = get_settings()
calculator_rate_limit = f"{settings.requests_per_minute}/minute"


@router.post("/emi", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def emi_endpoint(request: Request, payload: EMIRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_emi(payload)


@router.post("/sip", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def sip_endpoint(request: Request, payload: SIPRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_sip(payload)


@router.post("/fd", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def fd_endpoint(request: Request, payload: FDRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_fd(payload)


@router.post("/rd", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def rd_endpoint(request: Request, payload: RDRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_rd(payload)


@router.post("/ppf", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def ppf_endpoint(request: Request, payload: PPFRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_ppf(payload)


@router.post("/mortgage", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def mortgage_endpoint(request: Request, payload: MortgageRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_mortgage(payload)


@router.post("/tax", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def tax_endpoint(request: Request, payload: TaxRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_tax(payload)


@router.post("/car-loan", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def car_loan_endpoint(request: Request, payload: CarLoanRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_car_loan(payload)


@router.post("/home-loan-eligibility", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def home_loan_eligibility_endpoint(request: Request, payload: HomeLoanEligibilityRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_home_loan_eligibility(payload)


@router.post("/loan-interest-rate", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def loan_interest_rate_endpoint(request: Request, payload: LoanInterestRateRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_loan_interest_rate(payload)


@router.post("/loan-tenure", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def loan_tenure_endpoint(request: Request, payload: LoanTenureRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_loan_tenure(payload)


@router.post("/retirement", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def retirement_endpoint(request: Request, payload: RetirementRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_retirement(payload)


@router.post("/credit-card-payoff", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def credit_card_payoff_endpoint(request: Request, payload: CreditCardPayoffRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_credit_card_payoff(payload)


@router.post("/investment-growth", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def investment_growth_endpoint(request: Request, payload: InvestmentGrowthRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_investment_growth(payload)


@router.post("/retirement-withdrawal", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def retirement_withdrawal_endpoint(request: Request, payload: RetirementWithdrawalRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_retirement_withdrawal(payload)


@router.post("/compound-interest", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def compound_interest_endpoint(request: Request, payload: CompoundInterestRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_compound_interest(payload)


@router.post("/inflation", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def inflation_endpoint(request: Request, payload: InflationRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_inflation(payload)


@router.post("/net-worth", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def net_worth_endpoint(request: Request, payload: NetWorthRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_net_worth(payload)


@router.post("/budget", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def budget_endpoint(request: Request, payload: BudgetRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_budget(payload)


@router.post("/debt-payoff", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def debt_payoff_endpoint(request: Request, payload: DebtPayoffRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_debt_payoff(payload)


@router.post("/loan-comparison", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def loan_comparison_endpoint(request: Request, payload: LoanComparisonRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_loan_comparison(payload)


@router.post("/extra-payment", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def extra_payment_endpoint(request: Request, payload: ExtraPaymentRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_extra_payment(payload)


@router.post("/apr", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def apr_endpoint(request: Request, payload: APRRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_apr(payload)


@router.post("/mortgage-affordability", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def mortgage_affordability_endpoint(
    request: Request, payload: MortgageAffordabilityRequest
) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_mortgage_affordability(payload)


@router.post("/cagr", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def cagr_endpoint(request: Request, payload: CAGRRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_cagr(payload)


@router.post("/roi", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def roi_endpoint(request: Request, payload: ROIRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_roi(payload)


@router.post("/retirement-corpus", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def retirement_corpus_endpoint(request: Request, payload: RetirementCorpusRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_retirement_corpus(payload)


@router.post("/swp", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def swp_endpoint(request: Request, payload: SWPRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_swp(payload)


@router.post("/dividend-reinvestment", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def dividend_reinvestment_endpoint(
    request: Request, payload: DividendReinvestmentRequest
) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_dividend_reinvestment(payload)


@router.post("/salary-hourly", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def salary_hourly_endpoint(request: Request, payload: SalaryHourlyRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_salary_hourly(payload)


@router.post("/overtime-pay", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def overtime_pay_endpoint(request: Request, payload: OvertimePayRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_overtime_pay(payload)


@router.post("/freelance-rate", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def freelance_rate_endpoint(request: Request, payload: FreelanceRateRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_freelance_rate(payload)


@router.post("/emergency-fund", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def emergency_fund_endpoint(request: Request, payload: EmergencyFundRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_emergency_fund(payload)


@router.post("/savings-goal", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def savings_goal_endpoint(request: Request, payload: SavingsGoalRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_savings_goal(payload)


@router.post("/rent-vs-buy", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def rent_vs_buy_endpoint(request: Request, payload: RentVsBuyRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_rent_vs_buy(payload)


@router.post("/rental-yield", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def rental_yield_endpoint(request: Request, payload: RentalYieldRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_rental_yield(payload)


@router.post("/rental-cash-flow", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def rental_cash_flow_endpoint(request: Request, payload: RentalCashFlowRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_rental_cash_flow(payload)


@router.post("/credit-utilization", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def credit_utilization_endpoint(request: Request, payload: CreditUtilizationRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_credit_utilization(payload)


@router.post("/balance-transfer", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def balance_transfer_endpoint(request: Request, payload: BalanceTransferRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_balance_transfer(payload)


@router.post("/debt-consolidation", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def debt_consolidation_endpoint(request: Request, payload: DebtConsolidationRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_debt_consolidation(payload)


@router.post("/break-even", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def break_even_endpoint(request: Request, payload: BreakEvenRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_break_even(payload)


@router.post("/cash-runway", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def cash_runway_endpoint(request: Request, payload: CashRunwayRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_cash_runway(payload)


@router.post("/dscr", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def dscr_endpoint(request: Request, payload: DSCRRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_dscr(payload)


@router.post("/life-cover", response_model=StandardResponse)
@limiter.limit(calculator_rate_limit)
async def life_cover_endpoint(request: Request, payload: LifeCoverRequest) -> StandardResponse:
    # request is required for slowapi's limiter key function.
    return calculate_life_cover(payload)


@router.get("/catalog")
async def calculator_catalog() -> dict:
    implemented = {
        "apr",
        "balance-transfer",
        "break-even",
        "budget",
        "cagr",
        "cash-runway",
        "car-loan",
        "compound-interest",
        "credit-card-payoff",
        "credit-utilization",
        "currency-converter",
        "debt-consolidation",
        "debt-payoff",
        "dividend-reinvestment",
        "dscr",
        "emergency-fund",
        "emi",
        "extra-payment",
        "freelance-rate",
        "fd",
        "home-loan-eligibility",
        "inflation",
        "investment-growth",
        "life-cover",
        "loan-comparison",
        "loan-interest-rate",
        "loan-tenure",
        "sip",
        "mortgage",
        "mortgage-affordability",
        "mortgage-refinance",
        "net-worth",
        "overtime-pay",
        "ppf",
        "rd",
        "rent-vs-buy",
        "rental-cash-flow",
        "rental-yield",
        "tax",
        "retirement",
        "retirement-corpus",
        "retirement-withdrawal",
        "roi",
        "salary-hourly",
        "savings-goal",
        "swp",
        "exchange-rate",
    }

    def with_status(items: list[str]) -> list[dict]:
        return [{"slug": item, "status": "implemented" if item in implemented else "planned"} for item in items]

    return {
        "categories": {
            "Personal Finance": with_status(["budget", "net-worth", "credit-card-payoff", "debt-payoff", "tax"]),
            "Loans & Mortgages": with_status(
                [
                    "emi",
                    "car-loan",
                    "mortgage",
                    "mortgage-refinance",
                    "mortgage-affordability",
                    "home-loan-eligibility",
                    "loan-interest-rate",
                    "loan-tenure",
                    "loan-comparison",
                    "extra-payment",
                    "apr",
                ]
            ),
            "Investments & Wealth": with_status(
                ["sip", "fd", "rd", "ppf", "investment-growth", "compound-interest", "cagr", "roi", "dividend-reinvestment"]
            ),
            "Retirement": with_status(["retirement", "retirement-withdrawal", "retirement-corpus", "swp"]),
            "Credit & Debt": with_status(["credit-utilization", "balance-transfer", "debt-consolidation"]),
            "Earn & Save": with_status(
                ["salary-hourly", "overtime-pay", "freelance-rate", "emergency-fund", "savings-goal"]
            ),
            "Taxation": with_status(["tax"]),
            "Business & Corporate": with_status(["roi", "break-even", "cash-runway", "dscr"]),
            "Real Estate": with_status(
                ["rent-vs-buy", "rental-yield", "rental-cash-flow", "property-affordability"]
            ),
            "Insurance": with_status(["life-cover", "health-premium"]),
            "Currency & Global Tools": with_status(["exchange-rate", "currency-converter", "purchasing-power"]),
            "Advanced Finance": with_status(["irr", "npv"]),
            "Utilities": with_status(["unit-converter"]),
        }
    }
