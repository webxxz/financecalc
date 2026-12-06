from app.schemas.calculators import DividendReinvestmentRequest
from app.schemas.common import StandardResponse


def calculate_dividend_reinvestment(data: DividendReinvestmentRequest) -> StandardResponse:
    value = data.initial_investment
    yield_rate = data.annual_dividend_yield / 100
    dividend_growth = data.annual_dividend_growth_rate / 100
    price_growth = data.annual_price_growth_rate / 100

    total_dividends = 0.0
    first_year_income = value * yield_rate
    yearly_growth: list[dict[str, float | int]] = []

    for year in range(1, data.years + 1):
        dividend = value * yield_rate
        total_dividends += dividend
        value += dividend
        value *= 1 + price_growth
        yield_rate *= 1 + dividend_growth
        yearly_growth.append(
            {
                "year": year,
                "invested": round(data.initial_investment, 2),
                "value": round(value, 2),
            }
        )

    return StandardResponse(
        result={
            "initial_investment": round(data.initial_investment, 2),
            "final_value": round(value, 2),
            "total_dividends": round(total_dividends, 2),
            "annual_dividend_income": round(first_year_income, 2),
            "dividend_yield_percent": round(data.annual_dividend_yield, 2),
            "total_gain": round(value - data.initial_investment, 2),
            "yearly_growth": yearly_growth,
        },
        summary=(
            f"Reinvesting dividends grows {data.initial_investment:,.2f} to {value:,.2f} over "
            f"{data.years} years, with {total_dividends:,.2f} of dividends collected."
        ),
        insights=[
            f"First-year dividend income is {first_year_income:,.2f}.",
            "Reinvested dividends buy more units, so future dividends are paid on a larger base.",
            "Dividend growth and price growth assumptions drive most of the long-term difference.",
        ],
    )
