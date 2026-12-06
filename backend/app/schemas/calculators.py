from pydantic import AliasChoices, BaseModel, Field, PositiveFloat, PositiveInt, model_validator


class EMIRequest(BaseModel):
    principal: PositiveFloat
    annual_interest_rate: float = Field(ge=0, le=100)
    tenure_months: PositiveInt


class SIPRequest(BaseModel):
    monthly_investment: PositiveFloat
    annual_return_rate: float = Field(ge=0, le=100)
    tenure_years: PositiveInt = Field(validation_alias=AliasChoices("tenure_years", "years"))


class FDRequest(BaseModel):
    principal: PositiveFloat
    annual_interest_rate: float = Field(ge=0, le=100)
    tenure_years: PositiveFloat
    compounding_frequency: PositiveInt = Field(default=4)


class RDRequest(BaseModel):
    monthly_deposit: PositiveFloat
    annual_interest_rate: float = Field(ge=0, le=100)
    tenure_months: PositiveInt


class PPFRequest(BaseModel):
    annual_investment: PositiveFloat
    tenure_years: int = Field(ge=15, le=50)
    current_ppf_rate: float = Field(default=7.1, ge=0, le=100)


class MortgageRequest(BaseModel):
    property_price: PositiveFloat
    down_payment: float = Field(ge=0)
    annual_interest_rate: float = Field(ge=0, le=100)
    tenure_years: PositiveInt
    annual_property_tax: float = Field(default=0, ge=0)
    annual_home_insurance: float = Field(default=0, ge=0)


class TaxRequest(BaseModel):
    annual_income: float = Field(ge=0)
    other_deductions: float = Field(default=0, ge=0)
    regime: str = Field(default="new", pattern="^(old|new)$")


class CarLoanRequest(BaseModel):
    car_price: PositiveFloat
    down_payment: float = Field(ge=0)
    annual_interest_rate: float = Field(ge=0, le=100)
    tenure_months: PositiveInt


class HomeLoanEligibilityRequest(BaseModel):
    monthly_income: PositiveFloat
    monthly_obligations: float = Field(ge=0)
    annual_interest_rate: float = Field(ge=0, le=100)
    tenure_years: PositiveInt


class LoanInterestRateRequest(BaseModel):
    loan_amount: PositiveFloat
    monthly_emi: PositiveFloat
    tenure_months: PositiveInt


class LoanTenureRequest(BaseModel):
    loan_amount: PositiveFloat
    annual_interest_rate: float = Field(ge=0, le=100)
    monthly_emi: PositiveFloat


class RetirementRequest(BaseModel):
    current_savings: float = Field(ge=0)
    annual_contribution: float = Field(ge=0)
    expected_annual_return_rate: float = Field(ge=0, le=100)
    years_to_retirement: PositiveInt


class CreditCardPayoffRequest(BaseModel):
    current_balance: PositiveFloat
    annual_interest_rate: float = Field(ge=0, le=100)
    monthly_payment: PositiveFloat


class InvestmentGrowthRequest(BaseModel):
    initial_investment: float = Field(ge=0)
    monthly_contribution: float = Field(ge=0)
    annual_return_rate: float = Field(ge=0, le=100)
    years: PositiveInt


class RetirementWithdrawalRequest(BaseModel):
    annual_spending_needed: PositiveFloat
    current_retirement_savings: float = Field(ge=0)
    safe_withdrawal_rate: float = Field(default=4, ge=1, le=10)


class CompoundInterestRequest(BaseModel):
    principal: float = Field(gt=0)
    annual_rate: float = Field(ge=0, le=100)
    tenure_years: float = Field(gt=0)
    compounding_frequency: int = Field(default=12, ge=1)


class InflationRequest(BaseModel):
    current_amount: float = Field(gt=0)
    annual_inflation_rate: float = Field(ge=0, le=100)
    tenure_years: int = Field(ge=1)


class NetWorthRequest(BaseModel):
    cash_and_savings: float = Field(default=0, ge=0)
    investments: float = Field(default=0, ge=0)
    property_value: float = Field(default=0, ge=0)
    vehicle_value: float = Field(default=0, ge=0)
    other_assets: float = Field(default=0, ge=0)
    home_loan_outstanding: float = Field(default=0, ge=0)
    personal_loan_outstanding: float = Field(default=0, ge=0)
    car_loan_outstanding: float = Field(default=0, ge=0)
    credit_card_debt: float = Field(default=0, ge=0)
    other_liabilities: float = Field(default=0, ge=0)


class BudgetRequest(BaseModel):
    monthly_income: float = Field(gt=0)
    needs: float = Field(ge=0)
    wants: float = Field(ge=0)
    savings: float = Field(ge=0)


class DebtPayoffRequest(BaseModel):
    monthly_payment_budget: float = Field(gt=0)
    debt_1_name: str = Field(default="Debt 1")
    debt_1_balance: float = Field(ge=0)
    debt_1_rate: float = Field(ge=0, le=100)
    debt_2_name: str = Field(default="Debt 2")
    debt_2_balance: float = Field(default=0, ge=0)
    debt_2_rate: float = Field(default=0, ge=0, le=100)
    debt_3_name: str = Field(default="Debt 3")
    debt_3_balance: float = Field(default=0, ge=0)
    debt_3_rate: float = Field(default=0, ge=0, le=100)


class CurrencyConvertRequest(BaseModel):
    amount: float = Field(gt=0)
    from_currency: str = Field(min_length=3, max_length=3)
    to_currency: str = Field(min_length=3, max_length=3)


class LoanComparisonRequest(BaseModel):
    loan_a_amount: PositiveFloat
    loan_a_rate: float = Field(ge=0, le=100)
    loan_a_months: PositiveInt
    loan_b_amount: PositiveFloat
    loan_b_rate: float = Field(ge=0, le=100)
    loan_b_months: PositiveInt


class ExtraPaymentRequest(BaseModel):
    principal: PositiveFloat
    annual_interest_rate: float = Field(ge=0, le=100)
    tenure_months: PositiveInt
    extra_monthly_payment: float = Field(default=0, ge=0)


class APRRequest(BaseModel):
    loan_amount: PositiveFloat
    annual_interest_rate: float = Field(ge=0, le=100)
    tenure_months: PositiveInt
    upfront_fees: float = Field(default=0, ge=0)

    @model_validator(mode="after")
    def fees_below_amount(self) -> "APRRequest":
        if self.upfront_fees >= self.loan_amount:
            raise ValueError("upfront_fees must be less than loan_amount")
        return self


class MortgageAffordabilityRequest(BaseModel):
    monthly_income: PositiveFloat
    monthly_debts: float = Field(default=0, ge=0)
    down_payment: float = Field(default=0, ge=0)
    annual_interest_rate: float = Field(ge=0, le=100)
    tenure_years: PositiveInt
    max_dti_percent: float = Field(default=36, ge=1, le=100)


class CAGRRequest(BaseModel):
    initial_value: PositiveFloat
    final_value: PositiveFloat
    years: PositiveFloat


class ROIRequest(BaseModel):
    initial_investment: PositiveFloat
    final_value: float = Field(ge=0)
    additional_income: float = Field(default=0, ge=0)


class RetirementCorpusRequest(BaseModel):
    current_monthly_expenses: PositiveFloat
    annual_inflation_rate: float = Field(ge=0, le=100)
    years_to_retirement: PositiveInt
    safe_withdrawal_rate: float = Field(default=4, ge=1, le=10)
    current_savings: float = Field(default=0, ge=0)


class SWPRequest(BaseModel):
    initial_corpus: PositiveFloat
    annual_return_rate: float = Field(ge=0, le=100)
    monthly_withdrawal: PositiveFloat
    years: PositiveInt


class DividendReinvestmentRequest(BaseModel):
    initial_investment: PositiveFloat
    annual_dividend_yield: float = Field(ge=0, le=100)
    annual_dividend_growth_rate: float = Field(default=0, ge=0, le=100)
    annual_price_growth_rate: float = Field(default=0, ge=-100, le=100)
    years: PositiveInt


class SalaryHourlyRequest(BaseModel):
    annual_salary: PositiveFloat
    hours_per_week: float = Field(default=40, gt=0, le=100)
    weeks_per_year: float = Field(default=52, gt=0, le=52)


class OvertimePayRequest(BaseModel):
    base_hourly_rate: PositiveFloat
    regular_hours: float = Field(default=40, ge=0, le=168)
    overtime_hours: float = Field(default=5, ge=0, le=100)
    overtime_multiplier: float = Field(default=1.5, ge=1, le=5)
    weeks_per_year: float = Field(default=52, gt=0, le=52)


class FreelanceRateRequest(BaseModel):
    target_annual_income: PositiveFloat
    billable_hours_per_week: float = Field(gt=0, le=80)
    weeks_per_year: float = Field(default=48, gt=0, le=52)
    annual_business_expenses: float = Field(default=0, ge=0)


class EmergencyFundRequest(BaseModel):
    monthly_expenses: PositiveFloat
    months_of_cover: float = Field(default=6, gt=0, le=36)
    current_savings: float = Field(default=0, ge=0)


class SavingsGoalRequest(BaseModel):
    goal_amount: PositiveFloat
    current_savings: float = Field(default=0, ge=0)
    annual_return_rate: float = Field(default=0, ge=0, le=100)
    years: PositiveFloat


class RentVsBuyRequest(BaseModel):
    home_price: PositiveFloat
    down_payment: float = Field(default=0, ge=0)
    annual_mortgage_rate: float = Field(ge=0, le=100)
    tenure_years: PositiveInt
    monthly_rent: PositiveFloat
    rent_growth_rate: float = Field(default=3, ge=0, le=100)
    home_appreciation_rate: float = Field(default=3, ge=-100, le=100)
    years_to_stay: PositiveInt
    annual_property_costs_rate: float = Field(default=2, ge=0, le=100)


class RentalYieldRequest(BaseModel):
    property_price: PositiveFloat
    monthly_rent: PositiveFloat
    annual_expenses: float = Field(default=0, ge=0)
    vacancy_rate: float = Field(default=0, ge=0, le=100)


class RentalCashFlowRequest(BaseModel):
    monthly_rent: PositiveFloat
    vacancy_rate: float = Field(default=5, ge=0, le=100)
    monthly_operating_expenses: float = Field(default=0, ge=0)
    monthly_mortgage: float = Field(default=0, ge=0)


class CreditUtilizationRequest(BaseModel):
    total_credit_limit: PositiveFloat
    total_balance: float = Field(ge=0)
    target_utilization: float = Field(default=30, ge=0, le=100)


class BalanceTransferRequest(BaseModel):
    balance: PositiveFloat
    current_apr: float = Field(ge=0, le=100)
    monthly_payment: PositiveFloat
    transfer_fee_percent: float = Field(default=3, ge=0, le=100)
    promo_apr: float = Field(default=0, ge=0, le=100)
    promo_months: PositiveInt


class DebtConsolidationRequest(BaseModel):
    total_debt: PositiveFloat
    current_avg_apr: float = Field(ge=0, le=100)
    current_monthly_payment: PositiveFloat
    consolidation_apr: float = Field(ge=0, le=100)
    consolidation_term_months: PositiveInt
    origination_fee_percent: float = Field(default=0, ge=0, le=100)


class BreakEvenRequest(BaseModel):
    fixed_costs: PositiveFloat
    price_per_unit: PositiveFloat
    variable_cost_per_unit: float = Field(ge=0)

    @model_validator(mode="after")
    def _price_above_variable(self) -> "BreakEvenRequest":
        if self.price_per_unit <= self.variable_cost_per_unit:
            raise ValueError("price_per_unit must be greater than variable_cost_per_unit")
        return self


class CashRunwayRequest(BaseModel):
    cash_balance: PositiveFloat
    monthly_revenue: float = Field(default=0, ge=0)
    monthly_expenses: PositiveFloat


class DSCRRequest(BaseModel):
    net_operating_income: float
    annual_debt_service: PositiveFloat


class LifeCoverRequest(BaseModel):
    annual_income: PositiveFloat
    years_of_income: PositiveFloat = 10
    outstanding_debt: float = Field(default=0, ge=0)
    future_obligations: float = Field(default=0, ge=0)
    existing_savings: float = Field(default=0, ge=0)
    existing_cover: float = Field(default=0, ge=0)
