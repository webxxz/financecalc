from app.schemas.calculators import FreelanceRateRequest
from app.schemas.common import StandardResponse


def calculate_freelance_rate(data: FreelanceRateRequest) -> StandardResponse:
    annual_revenue_needed = data.target_annual_income + data.annual_business_expenses
    billable_hours = data.billable_hours_per_week * data.weeks_per_year
    hourly_rate = annual_revenue_needed / billable_hours
    effective_rate = data.target_annual_income / billable_hours
    daily_rate = hourly_rate * 8
    monthly_revenue_needed = annual_revenue_needed / 12

    return StandardResponse(
        result={
            "annual_revenue_needed": round(annual_revenue_needed, 2),
            "monthly_revenue_needed": round(monthly_revenue_needed, 2),
            "billable_hours_per_year": round(billable_hours, 0),
            "hourly_rate": round(hourly_rate, 2),
            "daily_rate": round(daily_rate, 2),
            "effective_take_home_rate": round(effective_rate, 2),
        },
        summary=(
            f"To earn {data.target_annual_income:,.2f} after {data.annual_business_expenses:,.2f} in costs, "
            f"charge about {hourly_rate:,.2f} per billable hour."
        ),
        insights=[
            f"You need {annual_revenue_needed:,.2f} in annual revenue, or {monthly_revenue_needed:,.2f} per month.",
            f"After expenses, the effective take-home rate is {effective_rate:,.2f} per billable hour.",
            "Non-billable admin, sales, and holidays are already reflected in the weeks-per-year assumption.",
        ],
    )
