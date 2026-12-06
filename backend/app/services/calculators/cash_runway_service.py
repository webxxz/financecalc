from app.schemas.calculators import CashRunwayRequest
from app.schemas.common import StandardResponse


def calculate_cash_runway(data: CashRunwayRequest) -> StandardResponse:
    net_burn = data.monthly_expenses - data.monthly_revenue
    if net_burn <= 0:
        runway_months = 0
        status = "sustainable"
        summary = "Revenue covers expenses, so the cash balance is not being depleted."
    else:
        runway_months = data.cash_balance / net_burn
        status = "burning"
        summary = (
            f"At a net burn of {net_burn:,.2f} per month, your cash lasts about "
            f"{runway_months:.1f} months."
        )

    return StandardResponse(
        result={
            "net_burn": round(max(0.0, net_burn), 2),
            "runway_months": round(runway_months, 1),
            "status": status,
        },
        summary=summary,
        insights=[
            f"Monthly revenue is {data.monthly_revenue:,.2f} against {data.monthly_expenses:,.2f} in expenses.",
            "Runway assumes collections and spending stay steady; a single large bill can shorten it sharply.",
            "Cash flow positive businesses should still keep a buffer for slow months.",
        ],
    )
