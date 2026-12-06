from math import pow

from app.schemas.calculators import APRRequest
from app.schemas.common import StandardResponse


def _monthly_payment(principal: float, monthly_rate: float, months: int) -> float:
    if monthly_rate == 0:
        return principal / months
    factor = pow(1 + monthly_rate, months)
    return principal * monthly_rate * factor / (factor - 1)


def _present_value(payment: float, monthly_rate: float, months: int) -> float:
    if monthly_rate == 0:
        return payment * months
    return payment * (1 - pow(1 + monthly_rate, -months)) / monthly_rate


def calculate_apr(data: APRRequest) -> StandardResponse:
    nominal_monthly_rate = data.annual_interest_rate / 12 / 100
    payment = _monthly_payment(data.loan_amount, nominal_monthly_rate, data.tenure_months)
    net_proceeds = data.loan_amount - data.upfront_fees
    total_interest = payment * data.tenure_months - data.loan_amount

    low = 0.0
    high = 1.0
    if _present_value(payment, low, data.tenure_months) <= net_proceeds:
        monthly_apr = 0.0
    else:
        for _ in range(200):
            mid = (low + high) / 2
            if _present_value(payment, mid, data.tenure_months) > net_proceeds:
                low = mid
            else:
                high = mid
        monthly_apr = (low + high) / 2

    apr_percent = monthly_apr * 12 * 100
    fee_impact = max(0.0, apr_percent - data.annual_interest_rate)
    total_cost = total_interest + data.upfront_fees

    insights = [
        f"Your payment is {payment:,.2f} per month for {data.tenure_months} months.",
        f"Upfront fees of {data.upfront_fees:,.2f} raise the effective annual cost from "
        f"{data.annual_interest_rate:.2f}% to {apr_percent:.2f}% APR.",
        f"Including fees, the loan costs {total_cost:,.2f} in interest and charges.",
    ]

    return StandardResponse(
        result={
            "monthly_payment": round(payment, 2),
            "loan_amount": round(data.loan_amount, 2),
            "upfront_fees": round(data.upfront_fees, 2),
            "net_proceeds": round(net_proceeds, 2),
            "total_interest": round(total_interest, 2),
            "total_cost": round(total_cost, 2),
            "nominal_apr_percent": round(data.annual_interest_rate, 2),
            "apr_percent": round(apr_percent, 2),
            "fee_impact_percent": round(fee_impact, 2),
        },
        summary=(
            f"The true annual cost of this loan is {apr_percent:.2f}% APR once "
            f"{data.upfront_fees:,.2f} of upfront fees are included."
        ),
        insights=insights,
    )
