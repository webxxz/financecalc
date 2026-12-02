from datetime import date

from pydantic import BaseModel, Field, field_validator


class SaveCalculationRequest(BaseModel):
    calculator_type: str = Field(min_length=2, max_length=100)
    input_data: dict
    output_data: dict


class SaveGoalRequest(BaseModel):
    title: str = Field(min_length=2, max_length=200)
    target_amount: float = Field(gt=0)
    current_amount: float = Field(default=0, ge=0)
    target_date: date | None = None
    notes: str | None = Field(default=None, max_length=2000)

    @field_validator("target_date", mode="before")
    @classmethod
    def blank_target_date_to_none(cls, value):
        if isinstance(value, str) and not value.strip():
            return None
        return value


class UpdateGoalRequest(BaseModel):
    title: str | None = Field(default=None, min_length=2, max_length=200)
    target_amount: float | None = Field(default=None, gt=0)
    current_amount: float | None = Field(default=None, ge=0)
    target_date: date | None = None
    notes: str | None = Field(default=None, max_length=2000)

    @field_validator("target_date", mode="before")
    @classmethod
    def blank_target_date_to_none(cls, value):
        if isinstance(value, str) and not value.strip():
            return None
        return value
