from app.schemas.calculators import RentalCashFlowRequest
from app.schemas.common import StandardResponse


def calculate_rental_cash_flow(data: RentalCashFlowRequest) -> StandardResponse:
    effective_rent = data.monthly_rent * (1 - data.vacancy_rate / 100)
    net_cash_flow = effective_rent - data.monthly_operating_expenses - data.monthly_mortgage
    annual_cash_flow = net_cash_flow * 12
    gross_monthly = data.monthly_rent
    expense_ratio = (
        (data.monthly_operating_expenses + data.monthly_mortgage) / gross_monthly * 100
        if gross_monthly > 0
        else 0.0
    )

    return StandardResponse(
        result={
            "effective_monthly_rent": round(effective_rent, 2),
            "net_monthly_cash_flow": round(net_cash_flow, 2),
            "annual_cash_flow": round(annual_cash_flow, 2),
            "expense_ratio_percent": round(expense_ratio, 2),
        },
        summary=(
            f"After vacancy, operating costs, and the mortgage, the property cash-flows "
            f"{net_cash_flow:,.2f} per month ({annual_cash_flow:,.2f} per year)."
        ),
        insights=[
            f"Vacancy at {data.vacancy_rate:g}% reduces gross rent from {gross_monthly:,.2f} to {effective_rent:,.2f} per month.",
            (
                "Costs and mortgage consume more than the rent, so the property runs at a monthly loss."
                if net_cash_flow < 0
                else f"Fixed costs absorb {expense_ratio:.1f}% of gross rent."
            ),
            "A reserve for repairs and capital expenditure should be added to operating expenses before judging the deal.",
        ],
    )
