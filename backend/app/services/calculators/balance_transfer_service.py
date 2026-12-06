from app.schemas.calculators import BalanceTransferRequest
from app.schemas.common import StandardResponse


def _simulate(balance: float, start_apr: float, promo_apr: float, promo_months: int, payment: float) -> tuple[int, float]:
    monthly_rate = start_apr / 100 / 12
    promo_rate = promo_apr / 100 / 12
    remaining = balance
    total_interest = 0.0
    months = 0

    while remaining > 0 and months < 600:
        rate = promo_rate if months < promo_months else monthly_rate
        interest = remaining * rate
        if months == 0 and interest >= payment:
            return 0, 0.0
        remaining += interest
        total_interest += interest
        paid = min(payment, remaining)
        remaining -= paid
        months += 1

    return months, total_interest


def calculate_balance_transfer(data: BalanceTransferRequest) -> StandardResponse:
    transferred_balance = data.balance * (1 + data.transfer_fee_percent / 100)
    months_current, interest_current = _simulate(
        data.balance, data.current_apr, data.current_apr, 0, data.monthly_payment
    )
    months_promo, interest_promo = _simulate(
        transferred_balance, data.current_apr, data.promo_apr, data.promo_months, data.monthly_payment
    )
    interest_saved = max(0.0, interest_current - interest_promo)
    months_saved = max(0, months_current - months_promo)

    return StandardResponse(
        result={
            "transferred_balance": round(transferred_balance, 2),
            "monthly_payment": round(data.monthly_payment, 2),
            "months_current": months_current,
            "interest_current": round(interest_current, 2),
            "months_promo": months_promo,
            "interest_promo": round(interest_promo, 2),
            "interest_saved": round(interest_saved, 2),
            "months_saved": months_saved,
        },
        summary=(
            f"A {data.transfer_fee_percent:g}% transfer fee adds {transferred_balance - data.balance:,.2f}; "
            f"the promotion saves about {interest_saved:,.2f} in interest."
        ),
        insights=[
            f"Without the transfer, the balance takes {months_current} months and {interest_current:,.2f} in interest to clear.",
            f"With the promotion, it takes {months_promo} months and {interest_promo:,.2f} in interest.",
            "Pay the balance before the promotional rate ends, or the remaining balance reverts to the higher rate.",
        ],
    )
