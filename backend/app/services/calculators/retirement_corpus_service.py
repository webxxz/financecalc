from math import pow

from app.schemas.calculators import RetirementCorpusRequest
from app.schemas.common import StandardResponse


def calculate_retirement_corpus(data: RetirementCorpusRequest) -> StandardResponse:
    inflation_multiplier = pow(1 + data.annual_inflation_rate / 100, data.years_to_retirement)
    future_monthly_expenses = data.current_monthly_expenses * inflation_multiplier
    future_annual_expenses = future_monthly_expenses * 12
    required_corpus = future_annual_expenses / (data.safe_withdrawal_rate / 100)
    funding_gap = max(0.0, required_corpus - data.current_savings)

    return StandardResponse(
        result={
            "current_monthly_expenses": round(data.current_monthly_expenses, 2),
            "future_monthly_expenses": round(future_monthly_expenses, 2),
            "future_annual_expenses": round(future_annual_expenses, 2),
            "required_corpus": round(required_corpus, 2),
            "current_savings": round(data.current_savings, 2),
            "funding_gap": round(funding_gap, 2),
            "safe_withdrawal_rate": data.safe_withdrawal_rate,
        },
        summary=(
            f"To fund retirement in {data.years_to_retirement} years you need roughly "
            f"{required_corpus:,.2f}, leaving a gap of {funding_gap:,.2f} after current savings."
        ),
        insights=[
            f"Inflation lifts today's {data.current_monthly_expenses:,.2f} monthly spend to "
            f"{future_monthly_expenses:,.2f} by retirement.",
            f"The target uses a {data.safe_withdrawal_rate:.1f}% annual withdrawal rate.",
            "Growing savings between now and retirement reduces the gap without lowering the target.",
        ],
    )
