from app.schemas.calculators import SalaryHourlyRequest
from app.schemas.common import StandardResponse


def calculate_salary_hourly(data: SalaryHourlyRequest) -> StandardResponse:
    working_hours = data.hours_per_week * data.weeks_per_year
    hourly_rate = data.annual_salary / working_hours
    monthly_income = data.annual_salary / 12
    weekly_income = hourly_rate * data.hours_per_week
    daily_rate = hourly_rate * 8

    return StandardResponse(
        result={
            "annual_salary": round(data.annual_salary, 2),
            "hourly_rate": round(hourly_rate, 2),
            "daily_rate": round(daily_rate, 2),
            "weekly_income": round(weekly_income, 2),
            "monthly_income": round(monthly_income, 2),
            "working_hours_per_year": round(working_hours, 0),
        },
        summary=(
            f"An annual salary of {data.annual_salary:,.2f} works out to about "
            f"{hourly_rate:,.2f} per hour across {working_hours:,.0f} working hours."
        ),
        insights=[
            f"That is {daily_rate:,.2f} per 8-hour day and {monthly_income:,.2f} per month.",
            "Unpaid overtime, commute time, and benefits are not included, so the real effective rate is often lower.",
            "Use the rate to compare a salaried role with contract work on an hourly basis.",
        ],
    )
