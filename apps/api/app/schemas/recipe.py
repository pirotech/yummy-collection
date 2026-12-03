from datetime import datetime
from typing import Annotated
from urllib.parse import urlsplit
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, HttpUrl, StringConstraints, field_validator

NOTES_MAX_LENGTH = 10_000
TITLE_MAX_LENGTH = 300
SERVINGS_MAX_LENGTH = 100  # колонка String(100)
MAX_ITEMS = 200

Title = Annotated[
    str, StringConstraints(strip_whitespace=True, min_length=1, max_length=TITLE_MAX_LENGTH)
]
Servings = Annotated[str, StringConstraints(strip_whitespace=True, max_length=SERVINGS_MAX_LENGTH)]


class Ingredient(BaseModel):
    # Единственное поле: количество, единицы и название разбирает фронт
    raw: str = Field(description="Исходная строка, например «2 ст. л. муки»")


class Step(BaseModel):
    text: str
    image_url: str | None = None


class RecipeCreate(BaseModel):
    url: HttpUrl


def _http_url_or_none(value: str | None) -> str | None:
    value = (value or "").strip()
    if not value:
        return None
    if urlsplit(value).scheme not in ("http", "https"):
        raise ValueError("Нужна ссылка вида https://…")
    return value


class RecipeManualCreate(BaseModel):
    title: Title
    image_url: str | None = None
    servings: Servings | None = None
    total_time_minutes: int | None = Field(default=None, ge=0)
    ingredients: list[Ingredient] = Field(max_length=MAX_ITEMS)
    steps: list[Step] = Field(default_factory=list, max_length=MAX_ITEMS)
    notes: str | None = Field(default=None, max_length=NOTES_MAX_LENGTH)

    @field_validator("image_url")
    @classmethod
    def check_image_url(cls, v):
        return _http_url_or_none(v)

    @field_validator("servings")
    @classmethod
    def empty_servings_is_none(cls, v):
        return v or None

    @field_validator("ingredients")
    @classmethod
    def clean_ingredients(cls, v):
        cleaned = [Ingredient(raw=i.raw.strip()) for i in v if i.raw.strip()]
        if not cleaned:
            raise ValueError("Добавьте хотя бы один ингредиент")
        return cleaned

    @field_validator("steps")
    @classmethod
    def clean_steps(cls, v):
        return [
            Step(text=s.text.strip(), image_url=_http_url_or_none(s.image_url))
            for s in v
            if s.text.strip()
        ]

    @field_validator("notes")
    @classmethod
    def empty_notes_is_none(cls, v):
        return v if v and v.strip() else None


class RecipeUpdate(BaseModel):
    title: str | None = None
    image_url: str | None = None
    servings: str | None = None
    total_time_minutes: int | None = Field(default=None, ge=0)
    ingredients: list[Ingredient] | None = None
    steps: list[Step] | None = None
    notes: str | None = Field(default=None, max_length=NOTES_MAX_LENGTH)

    @field_validator("title", "ingredients", "steps")
    @classmethod
    def not_null(cls, v):
        if v is None:
            raise ValueError("Поле нельзя обнулить")
        return v


class RecipeRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    source_url: str | None = None
    title: str
    image_url: str | None = None
    servings: str | None = None
    total_time_minutes: int | None = None
    ingredients: list[Ingredient]
    steps: list[Step]
    notes: str | None = None
    created_at: datetime
