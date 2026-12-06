from app.schemas.calculators import DebtConsolidationRequest
from app.schemas.common import StandardResponse


def _payoff_months(balance: float, annual_apr: float, payment: float) -> tuple[int, float]:
    monthly_rate = annual_apr / 100 / 12
    remaining = balance
    total_interest = 0.0
    months = 0

    while remaining > 0 and months < 600:
        interest = remaining * monthly_rate
        if months == 0 and interest >= payment:
            return 0, 0.0
        remaining += interest
        total_interest += interest
        remaining -= min(payment, remaining)
        months += 1

    return months, total_interest


def calculate_debt_consolidation(data: DebtConsolidationRequest) -> StandardResponse:
    fee = data.total_debt * data.origination_fee_percent / 100
    loan_amount = data.total_debt + fee
    monthly_rate = data.consolidation_apr / 100 / 12
    months = data.consolidation_term_months

    if monthly_rate == 0:
        new_payment = loan_amount / months
    else:
        factor = (1 + monthly_rate) ** months
        new_payment = loan_amount * monthly_rate * factor / (factor - 1)

    consolidation_interest = new_payment * months - loan_amount
    months_current, current_interest = _payoff_months(
        data.total_debt, data.current_avg_apr, data.current_monthly_payment
    )
    interest_saved = current_interest - consolidation_interest
    monthly_savings = data.current_monthly_payment - new_payment

    return StandardResponse(
        result={
            "consolidation_loan_amount": round(loan_amount, 2),
            "monthly_payment_new": round(new_payment, 2),
            "current_monthly_payment": round(data.current_monthly_payment, 2),
            "monthly_savings": round(monthly_savings, 2),
            "months_current": months_current,
            "current_total_interest": round(current_interest, 2),
            "consolidation_total_interest": round(consolidation_interest, 2),
            "interest_saved": round(interest_saved, 2),
        },
        summary=(
            f"Consolidating at {data.consolidation_apr:g}% over {months} months gives a "
            f"{new_payment:,.2f} monthly payment and {consolidation_interest:,.2f} in total interest."
        ),
        insights=[
            (
                f"That is {monthly_savings:,.2f} less per month than the current payment."
                if monthly_savings > 0
                else f"The new payment is {-monthly_savings:,.2f} more per month."
            ),
            (
                f"Projected interest savings against the current path are {interest_saved:,.2f}."
                if interest_saved > 0
                else "At these assumptions, consolidation does not reduce total interest."
            ),
            "A longer term lowers the payment but can increase total interest; compare both before signing.",
        ],
    )
