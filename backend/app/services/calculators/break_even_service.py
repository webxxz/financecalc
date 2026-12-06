from math import ceil

from app.schemas.calculators import BreakEvenRequest
from app.schemas.common import StandardResponse


def calculate_break_even(data: BreakEvenRequest) -> StandardResponse:
    contribution = data.price_per_unit - data.variable_cost_per_unit
    break_even_units = ceil(data.fixed_costs / contribution)
    break_even_revenue = break_even_units * data.price_per_unit
    margin_percent = contribution / data.price_per_unit * 100

    return StandardResponse(
        result={
            "break_even_units": break_even_units,
            "break_even_revenue": round(break_even_revenue, 2),
            "contribution_margin": round(contribution, 2),
            "contribution_margin_percent": round(margin_percent, 2),
        },
        summary=(
            f"You need to sell {break_even_units:,} units "
            f"({break_even_revenue:,.2f} in revenue) to cover fixed costs."
        ),
        insights=[
            f"Each unit contributes {contribution:,.2f}, or {margin_percent:.1f}% of its price, toward fixed costs.",
            "Raising price or cutting variable cost lowers the break-even point; more fixed cost raises it.",
            "Units are rounded up because you cannot sell a fraction of a unit.",
        ],
    )
