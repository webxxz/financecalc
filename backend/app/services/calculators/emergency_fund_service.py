from app.schemas.calculators import EmergencyFundRequest
from app.schemas.common import StandardResponse


def calculate_emergency_fund(data: EmergencyFundRequest) -> StandardResponse:
    target_fund = data.monthly_expenses * data.months_of_cover
    gap = max(0.0, target_fund - data.current_savings)
    months_covered = data.current_savings / data.monthly_expenses
    excess = max(0.0, data.current_savings - target_fund)

    return StandardResponse(
        result={
            "monthly_expenses": round(data.monthly_expenses, 2),
            "months_of_cover": data.months_of_cover,
            "target_fund": round(target_fund, 2),
            "current_savings": round(data.current_savings, 2),
            "gap": round(gap, 2),
            "months_covered": round(months_covered, 1),
            "excess": round(excess, 2),
        },
        summary=(
            f"Covering {data.months_of_cover:g} months of expenses needs {target_fund:,.2f}; "
            f"you currently have {months_covered:.1f} months set aside."
        ),
        insights=[
            f"The remaining gap to a full fund is {gap:,.2f}." if gap > 0 else "Your emergency fund already meets the target.",
            "Keep the fund in a liquid, low-risk account so it is available when needed.",
            "Three to six months is common; freelancers and single-income households often hold more.",
        ],
    )
