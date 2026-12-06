from app.schemas.calculators import RentalYieldRequest
from app.schemas.common import StandardResponse


def calculate_rental_yield(data: RentalYieldRequest) -> StandardResponse:
    annual_rent = data.monthly_rent * 12
    effective_rent = annual_rent * (1 - data.vacancy_rate / 100)
    gross_yield = effective_rent / data.property_price * 100
    net_operating_income = effective_rent - data.annual_expenses
    net_yield = net_operating_income / data.property_price * 100
    payback_years = data.property_price / net_operating_income if net_operating_income > 0 else 0.0
    monthly_cash_flow = net_operating_income / 12

    return StandardResponse(
        result={
            "annual_rent": round(annual_rent, 2),
            "effective_annual_rent": round(effective_rent, 2),
            "gross_yield_percent": round(gross_yield, 2),
            "net_operating_income": round(net_operating_income, 2),
            "net_yield_percent": round(net_yield, 2),
            "payback_years": round(payback_years, 1),
            "monthly_cash_flow": round(monthly_cash_flow, 2),
        },
        summary=(
            f"After {data.vacancy_rate:g}% vacancy, the property yields {gross_yield:.2f}% gross and "
            f"{net_yield:.2f}% net on a {data.property_price:,.2f} purchase price."
        ),
        insights=[
            f"Net operating income is {net_operating_income:,.2f} a year, or about {monthly_cash_flow:,.2f} per month before financing.",
            (
                f"At this income level, the purchase price takes roughly {payback_years:.1f} years to recover."
                if payback_years > 0
                else "Expenses currently exceed rental income, so there is no positive payback period."
            ),
            "Net yield excludes mortgage interest and taxes, so the cash-on-cash return will be different.",
        ],
    )
