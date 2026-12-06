from app.schemas.calculators import SWPRequest
from app.schemas.common import StandardResponse


def calculate_swp(data: SWPRequest) -> StandardResponse:
    monthly_rate = data.annual_return_rate / 12 / 100
    balance = data.initial_corpus
    months = 0
    total_withdrawn = 0.0
    total_interest = 0.0
    horizon = data.years * 12

    while balance > 0 and months < horizon:
        interest = balance * monthly_rate
        balance += interest
        total_interest += interest
        if data.monthly_withdrawal >= balance:
            total_withdrawn += balance
            balance = 0.0
            months += 1
            break
        balance -= data.monthly_withdrawal
        total_withdrawn += data.monthly_withdrawal
        months += 1

    exhausted = balance <= 0
    months_sustained = months
    years_sustained = months / 12
    sustainable = not exhausted

    return StandardResponse(
        result={
            "initial_corpus": round(data.initial_corpus, 2),
            "monthly_withdrawal": round(data.monthly_withdrawal, 2),
            "months_sustained": months_sustained,
            "years_sustained": round(years_sustained, 1),
            "final_balance": round(balance, 2),
            "total_withdrawn": round(total_withdrawn, 2),
            "total_interest_earned": round(total_interest, 2),
            "corpus_sustainable": sustainable,
        },
        summary=(
            f"The corpus lasts {years_sustained:.1f} years at this withdrawal rate."
            if exhausted
            else f"The corpus still has {balance:,.2f} after {data.years} years, so the plan is sustainable."
        ),
        insights=[
            f"Monthly withdrawal is {data.monthly_withdrawal:,.2f} against an initial corpus of "
            f"{data.initial_corpus:,.2f}.",
            f"Total withdrawals over the period are {total_withdrawn:,.2f}.",
            "Lowering the withdrawal or improving the return extends how long the corpus lasts.",
        ],
    )
