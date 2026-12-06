from app.schemas.calculators import OvertimePayRequest
from app.schemas.common import StandardResponse


def calculate_overtime_pay(data: OvertimePayRequest) -> StandardResponse:
    overtime_rate = data.base_hourly_rate * data.overtime_multiplier
    regular_weekly = data.base_hourly_rate * data.regular_hours
    overtime_weekly = overtime_rate * data.overtime_hours
    total_weekly = regular_weekly + overtime_weekly
    regular_annual = regular_weekly * data.weeks_per_year
    overtime_annual = overtime_weekly * data.weeks_per_year
    total_annual = total_weekly * data.weeks_per_year

    return StandardResponse(
        result={
            "overtime_hourly_rate": round(overtime_rate, 2),
            "regular_pay": round(regular_weekly, 2),
            "overtime_pay": round(overtime_weekly, 2),
            "total_weekly_pay": round(total_weekly, 2),
            "regular_annual_pay": round(regular_annual, 2),
            "overtime_annual_pay": round(overtime_annual, 2),
            "total_annual_pay": round(total_annual, 2),
        },
        summary=(
            f"At {data.overtime_multiplier:.2f}x, overtime pays {overtime_rate:,.2f} per hour and adds "
            f"{overtime_weekly:,.2f} to a {total_weekly:,.2f} weekly paycheck."
        ),
        insights=[
            f"Over {data.weeks_per_year:g} weeks, overtime contributes {overtime_annual:,.2f} of the {total_annual:,.2f} annual total.",
            "Overtime is usually taxed like ordinary income, so the take-home gain is smaller than the gross figure.",
            "Check local rules: some places require a higher multiplier or cap annual overtime hours.",
        ],
    )
