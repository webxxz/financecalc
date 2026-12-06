from app.schemas.calculators import DSCRRequest
from app.schemas.common import StandardResponse


def calculate_dscr(data: DSCRRequest) -> StandardResponse:
    dscr = data.net_operating_income / data.annual_debt_service
    monthly_debt_service = data.annual_debt_service / 12
    surplus = data.net_operating_income - data.annual_debt_service

    if dscr >= 1.25:
        band = "strong"
    elif dscr >= 1.0:
        band = "adequate"
    else:
        band = "tight"

    return StandardResponse(
        result={
            "dscr": round(dscr, 2),
            "annual_debt_service": round(data.annual_debt_service, 2),
            "monthly_debt_service": round(monthly_debt_service, 2),
            "surplus_after_debt": round(surplus, 2),
            "band": band,
        },
        summary=f"Your debt service coverage ratio is {dscr:.2f}, which is {band}.",
        insights=[
            f"After debt service, {surplus:,.2f} of annual operating income remains."
            if surplus >= 0
            else f"Operating income falls short of debt service by {-surplus:,.2f} per year.",
            "Lenders often look for 1.25 or higher, though requirements vary by loan type and industry.",
            "DSCR compares operating income with principal and interest, not with total expenses.",
        ],
    )
