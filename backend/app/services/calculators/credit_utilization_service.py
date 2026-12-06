from app.schemas.calculators import CreditUtilizationRequest
from app.schemas.common import StandardResponse


def calculate_credit_utilization(data: CreditUtilizationRequest) -> StandardResponse:
    current_utilization = data.total_balance / data.total_credit_limit * 100
    target_balance = data.total_credit_limit * data.target_utilization / 100
    amount_to_reduce = max(0.0, data.total_balance - target_balance)
    available_credit = max(0.0, data.total_credit_limit - data.total_balance)

    if current_utilization < 30:
        band = "low"
    elif current_utilization < 50:
        band = "moderate"
    elif current_utilization < 75:
        band = "high"
    else:
        band = "very high"

    return StandardResponse(
        result={
            "total_credit_limit": round(data.total_credit_limit, 2),
            "total_balance": round(data.total_balance, 2),
            "current_utilization_percent": round(current_utilization, 2),
            "target_utilization_percent": data.target_utilization,
            "target_balance": round(target_balance, 2),
            "amount_to_reduce": round(amount_to_reduce, 2),
            "available_credit": round(available_credit, 2),
            "utilization_band": band,
        },
        summary=(
            f"You are using {current_utilization:.1f}% of your available credit "
            f"({band} utilization)."
        ),
        insights=[
            (
                f"Paying down {amount_to_reduce:,.2f} would bring utilization to {data.target_utilization:g}%."
                if amount_to_reduce > 0
                else f"You are already at or below the {data.target_utilization:g}% target."
            ),
            "Lower utilization generally helps credit scores, but keep accounts open and in good standing.",
            "Utilization is measured per account and overall, so a single maxed card can still hurt even when the total looks fine.",
        ],
    )
