from app.schemas.calculators import LifeCoverRequest
from app.schemas.common import StandardResponse


def calculate_life_cover(data: LifeCoverRequest) -> StandardResponse:
    income_replacement = data.annual_income * data.years_of_income
    total_obligations = income_replacement + data.outstanding_debt + data.future_obligations
    total_resources = data.existing_savings + data.existing_cover
    gap = max(0.0, total_obligations - total_resources)

    return StandardResponse(
        result={
            "income_replacement": round(income_replacement, 2),
            "total_obligations": round(total_obligations, 2),
            "total_resources": round(total_resources, 2),
            "coverage_gap": round(gap, 2),
        },
        summary=(
            f"Your estimated coverage need is {total_obligations:,.2f}, leaving a gap of {gap:,.2f}."
        ),
        insights=[
            f"Income replacement of {income_replacement:,.2f} assumes {data.years_of_income:g} years of earnings.",
            "Existing savings and cover are counted as resources, but retirement accounts may not be available to dependants.",
            "The gap shrinks over time as debts are repaid and savings grow, so revisit this as circumstances change.",
        ],
    )
