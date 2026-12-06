from app.schemas.calculators import RentVsBuyRequest
from app.schemas.common import StandardResponse


def calculate_rent_vs_buy(data: RentVsBuyRequest) -> StandardResponse:
    loan_amount = max(0.0, data.home_price - data.down_payment)
    monthly_rate = data.annual_mortgage_rate / 100 / 12
    months = data.tenure_years * 12

    if loan_amount == 0:
        monthly_mortgage = 0.0
    elif monthly_rate == 0:
        monthly_mortgage = loan_amount / months
    else:
        factor = (1 + monthly_rate) ** months
        monthly_mortgage = loan_amount * monthly_rate * factor / (factor - 1)

    total_rent_paid = 0.0
    for year in range(data.years_to_stay):
        total_rent_paid += data.monthly_rent * ((1 + data.rent_growth_rate / 100) ** year) * 12

    months_stayed = min(months, data.years_to_stay * 12)
    annual_property_costs = data.home_price * data.annual_property_costs_rate / 100
    total_ownership_costs = annual_property_costs * data.years_to_stay
    total_mortgage_paid = monthly_mortgage * months_stayed

    if monthly_rate == 0:
        loan_balance_after = max(0.0, loan_amount - monthly_mortgage * months_stayed)
    else:
        growth = (1 + monthly_rate) ** months_stayed
        loan_balance_after = max(
            0.0, loan_amount * growth - monthly_mortgage * (growth - 1) / monthly_rate
        )

    home_value_after = data.home_price * ((1 + data.home_appreciation_rate / 100) ** data.years_to_stay)
    equity = max(0.0, home_value_after - loan_balance_after)
    total_cost_of_buying = data.down_payment + total_mortgage_paid + total_ownership_costs
    net_cost_of_buying = total_cost_of_buying - equity
    difference = abs(net_cost_of_buying - total_rent_paid)
    cheaper = "buy" if net_cost_of_buying < total_rent_paid else "rent"

    return StandardResponse(
        result={
            "monthly_mortgage_payment": round(monthly_mortgage, 2),
            "total_rent_paid": round(total_rent_paid, 2),
            "total_ownership_paid": round(total_cost_of_buying, 2),
            "loan_balance_after": round(loan_balance_after, 2),
            "home_value_after": round(home_value_after, 2),
            "equity_built": round(equity, 2),
            "net_cost_of_buying": round(net_cost_of_buying, 2),
            "difference": round(difference, 2),
            "cheaper_option": cheaper,
        },
        summary=(
            f"Over {data.years_to_stay} years, renting costs {total_rent_paid:,.2f} while the net cost of "
            f"buying is {net_cost_of_buying:,.2f}; {cheaper} is cheaper by {difference:,.2f}."
        ),
        insights=[
            f"The mortgage payment is {monthly_mortgage:,.2f} per month before taxes and maintenance are added.",
            f"Projected home value is {home_value_after:,.2f}, leaving {equity:,.2f} of equity after the loan balance.",
            "The comparison excludes investment returns on the down payment, transaction taxes, and selling costs.",
        ],
    )
