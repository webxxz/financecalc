from math import pow

from app.schemas.calculators import LoanComparisonRequest
from app.schemas.common import StandardResponse


def _monthly_payment(principal: float, annual_rate: float, months: int) -> float:
    monthly_rate = annual_rate / 12 / 100
    if monthly_rate == 0:
        return principal / months
    factor = pow(1 + monthly_rate, months)
    return principal * monthly_rate * factor / (factor - 1)


def calculate_loan_comparison(data: LoanComparisonRequest) -> StandardResponse:
    emi_a = _monthly_payment(data.loan_a_amount, data.loan_a_rate, data.loan_a_months)
    emi_b = _monthly_payment(data.loan_b_amount, data.loan_b_rate, data.loan_b_months)

    total_payment_a = emi_a * data.loan_a_months
    total_payment_b = emi_b * data.loan_b_months
    total_interest_a = total_payment_a - data.loan_a_amount
    total_interest_b = total_payment_b - data.loan_b_amount

    monthly_difference = abs(emi_a - emi_b)
    total_cost_difference = abs(total_payment_a - total_payment_b)

    if total_payment_a < total_payment_b:
        cheaper_option = "Loan A"
    elif total_payment_b < total_payment_a:
        cheaper_option = "Loan B"
    else:
        cheaper_option = "Either loan"

    insights = [
        f"Loan A needs a monthly payment of {emi_a:,.2f}; Loan B needs {emi_b:,.2f}.",
        f"Total interest is {total_interest_a:,.2f} for Loan A and {total_interest_b:,.2f} for Loan B.",
    ]
    if data.loan_a_months != data.loan_b_months:
        insights.append(
            "The two loans run for different tenures, so compare the lifetime cost rather than the monthly payment alone."
        )
    if total_cost_difference == 0:
        insights.append("Both options cost the same over the full term.")
    else:
        insights.append(f"Choosing {cheaper_option.lower()} avoids {total_cost_difference:,.2f} of lifetime cost.")

    return StandardResponse(
        result={
            "loan_amount_a": round(data.loan_a_amount, 2),
            "loan_amount_b": round(data.loan_b_amount, 2),
            "emi_a": round(emi_a, 2),
            "emi_b": round(emi_b, 2),
            "total_payment_a": round(total_payment_a, 2),
            "total_payment_b": round(total_payment_b, 2),
            "total_interest_a": round(total_interest_a, 2),
            "total_interest_b": round(total_interest_b, 2),
            "monthly_difference": round(monthly_difference, 2),
            "total_cost_difference": round(total_cost_difference, 2),
            "cheaper_option": cheaper_option,
        },
        summary=f"Loan A costs {total_payment_a:,.2f} in total versus {total_payment_b:,.2f} for Loan B.",
        insights=insights,
    )
