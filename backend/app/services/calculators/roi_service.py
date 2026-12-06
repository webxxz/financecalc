from app.schemas.calculators import ROIRequest
from app.schemas.common import StandardResponse


def calculate_roi(data: ROIRequest) -> StandardResponse:
    total_return = data.final_value - data.initial_investment + data.additional_income
    roi_percent = total_return / data.initial_investment * 100
    total_value = data.final_value + data.additional_income

    return StandardResponse(
        result={
            "initial_investment": round(data.initial_investment, 2),
            "final_value": round(data.final_value, 2),
            "additional_income": round(data.additional_income, 2),
            "total_value": round(total_value, 2),
            "net_profit": round(total_return, 2),
            "roi_percent": round(roi_percent, 2),
        },
        summary=(
            f"The investment returned {roi_percent:.2f}% for a net profit of {total_return:,.2f}."
        ),
        insights=[
            f"Final value plus income is {total_value:,.2f} against {data.initial_investment:,.2f} invested.",
            "ROI ignores how long the money was invested; use CAGR when comparing different holding periods.",
            "Include fees and taxes in the initial or final amounts to keep the return realistic.",
        ],
    )
