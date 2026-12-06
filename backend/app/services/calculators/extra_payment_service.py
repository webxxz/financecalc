from math import pow

from app.schemas.calculators import ExtraPaymentRequest
from app.schemas.common import StandardResponse

MAX_MONTHS = 1200


def _monthly_payment(principal: float, monthly_rate: float, months: int) -> float:
    if monthly_rate == 0:
        return principal / months
    factor = pow(1 + monthly_rate, months)
    return principal * monthly_rate * factor / (factor - 1)


def _simulate(principal: float, monthly_rate: float, payment: float, extra: float) -> tuple[int, float]:
    balance = principal
    total_interest = 0.0
    months = 0
    while balance > 0.005 and months < MAX_MONTHS:
        interest = balance * monthly_rate
        principal_component = payment + extra - interest
        if principal_component <= 0:
            break
        if principal_component > balance:
            principal_component = balance
        balance -= principal_component
        total_interest += interest
        months += 1
    return months, total_interest


def calculate_extra_payment(data: ExtraPaymentRequest) -> StandardResponse:
    monthly_rate = data.annual_interest_rate / 12 / 100
    payment = _monthly_payment(data.principal, monthly_rate, data.tenure_months)

    base_months, base_interest = _simulate(data.principal, monthly_rate, payment, 0)
    new_months, new_interest = _simulate(data.principal, monthly_rate, payment, data.extra_monthly_payment)

    months_saved = max(0, base_months - new_months)
    interest_saved = max(0.0, base_interest - new_interest)
    new_payment = payment + data.extra_monthly_payment

    if data.extra_monthly_payment == 0:
        insights = [
            "You are currently paying the scheduled amount only.",
            "Adding even a small extra payment each month reduces the balance sooner and cuts future interest.",
        ]
    else:
        insights = [
            f"Paying {data.extra_monthly_payment:,.2f} extra raises your monthly outflow to {new_payment:,.2f}.",
            f"The loan is repaid {months_saved} months earlier and saves {interest_saved:,.2f} in interest.",
        ]
    insights.append("Extra payments go straight to principal, so their effect compounds over the remaining term.")

    return StandardResponse(
        result={
            "monthly_payment": round(payment, 2),
            "new_monthly_payment": round(new_payment, 2),
            "base_months": base_months,
            "new_months": new_months,
            "months_saved": months_saved,
            "total_interest": round(base_interest, 2),
            "new_total_interest": round(new_interest, 2),
            "interest_saved": round(interest_saved, 2),
            "total_paid": round(payment * base_months, 2),
            "new_total_paid": round(new_payment * new_months, 2),
        },
        summary=(
            f"An extra {data.extra_monthly_payment:,.2f} per month clears the loan "
            f"{months_saved} months sooner and saves {interest_saved:,.2f} in interest."
            if data.extra_monthly_payment > 0
            else "Add an extra monthly payment to see how much time and interest you can save."
        ),
        insights=insights,
    )
