from math import pow

from app.schemas.calculators import CAGRRequest
from app.schemas.common import StandardResponse


def calculate_cagr(data: CAGRRequest) -> StandardResponse:
    growth_multiple = data.final_value / data.initial_value
    cagr = (pow(growth_multiple, 1 / data.years) - 1) * 100
    absolute_gain = data.final_value - data.initial_value

    return StandardResponse(
        result={
            "initial_value": round(data.initial_value, 2),
            "final_value": round(data.final_value, 2),
            "absolute_gain": round(absolute_gain, 2),
            "growth_multiple": round(growth_multiple, 2),
            "cagr_percent": round(cagr, 2),
        },
        summary=(
            f"The investment grew {growth_multiple:.2f}x over {data.years:g} years, "
            f"a compound annual growth rate of {cagr:.2f}%."
        ),
        insights=[
            f"Absolute gain is {absolute_gain:,.2f} on an initial value of {data.initial_value:,.2f}.",
            "CAGR smooths the return into one yearly rate, so it hides the volatility along the way.",
            "Compare CAGR against a benchmark over the same period before judging performance.",
        ],
    )
