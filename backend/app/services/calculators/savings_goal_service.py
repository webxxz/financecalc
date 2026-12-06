from app.schemas.calculators import SavingsGoalRequest
from app.schemas.common import StandardResponse


def calculate_savings_goal(data: SavingsGoalRequest) -> StandardResponse:
    monthly_rate = data.annual_return_rate / 100 / 12
    months = max(1, round(data.years * 12))
    future_value_factor = (1 + monthly_rate) ** months
    savings_future_value = data.current_savings * future_value_factor
    remaining_amount = max(0.0, data.goal_amount - savings_future_value)

    if remaining_amount == 0:
        monthly_contribution = 0.0
    elif monthly_rate == 0:
        monthly_contribution = remaining_amount / months
    else:
        monthly_contribution = remaining_amount * monthly_rate / (future_value_factor - 1)

    total_contributions = monthly_contribution * months
    interest_earned = max(0.0, data.goal_amount - data.current_savings - total_contributions)

    return StandardResponse(
        result={
            "goal_amount": round(data.goal_amount, 2),
            "current_savings": round(data.current_savings, 2),
            "months": months,
            "monthly_contribution": round(monthly_contribution, 2),
            "total_contributions": round(total_contributions, 2),
            "interest_earned": round(interest_earned, 2),
            "current_savings_future_value": round(savings_future_value, 2),
        },
        summary=(
            f"Save about {monthly_contribution:,.2f} per month for {data.years:g} years "
            f"to reach {data.goal_amount:,.2f}."
        ),
        insights=[
            f"Your current savings grow to {savings_future_value:,.2f} at {data.annual_return_rate:g}% annual return.",
            f"Of the total goal, {interest_earned:,.2f} is projected to come from investment growth.",
            "A higher return shortens the timeline but adds risk; keep short-term goals in safer accounts.",
        ],
    )
