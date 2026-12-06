from math import pow

from app.schemas.calculators import MortgageAffordabilityRequest
from app.schemas.common import StandardResponse


def calculate_mortgage_affordability(data: MortgageAffordabilityRequest) -> StandardResponse:
    dti = data.max_dti_percent / 100
    max_housing_payment = max(0.0, data.monthly_income * dti - data.monthly_debts)
    months = data.tenure_years * 12
    monthly_rate = data.annual_interest_rate / 12 / 100

    if max_housing_payment == 0:
        max_loan = 0.0
    elif monthly_rate == 0:
        max_loan = max_housing_payment * months
    else:
        max_loan = max_housing_payment * (1 - pow(1 + monthly_rate, -months)) / monthly_rate

    max_property_price = max_loan + data.down_payment
    down_payment_percent = (data.down_payment / max_property_price * 100) if max_property_price > 0 else 0.0
    dti_used_percent = (max_housing_payment / data.monthly_income * 100) if data.monthly_income > 0 else 0.0
    estimated_total_interest = max(0.0, max_housing_payment * months - max_loan)

    if max_housing_payment == 0:
        insights = [
            "Your existing monthly debts already use up the entire housing allowance at this debt-to-income limit.",
            "Lowering monthly debt or choosing a higher debt-to-income limit would unlock more borrowing room.",
        ]
    else:
        insights = [
            f"At a {data.max_dti_percent:.0f}% debt-to-income limit, you can allocate "
            f"{max_housing_payment:,.2f} per month to housing.",
            f"With a {data.down_payment:,.2f} down payment, the estimated affordable price is "
            f"{max_property_price:,.2f}.",
            f"Over {data.tenure_years} years the mortgage would cost about {estimated_total_interest:,.2f} in interest.",
        ]

    return StandardResponse(
        result={
            "monthly_income": round(data.monthly_income, 2),
            "monthly_debts": round(data.monthly_debts, 2),
            "max_monthly_housing_payment": round(max_housing_payment, 2),
            "max_loan": round(max_loan, 2),
            "max_property_price": round(max_property_price, 2),
            "down_payment_percent": round(down_payment_percent, 2),
            "dti_used_percent": round(dti_used_percent, 2),
            "estimated_total_interest": round(estimated_total_interest, 2),
        },
        summary=(
            f"On this income you can afford a home around {max_property_price:,.2f}, "
            f"with a monthly housing payment of {max_housing_payment:,.2f}."
        ),
        insights=insights,
    )
