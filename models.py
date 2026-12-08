"""Pydantic models: a shop is one JSON document, validated before it is saved."""
from typing import Literal, Optional
from pydantic import BaseModel, Field, field_validator

Archetype = Literal["dhaba", "kiryana", "mobile", "pharmacy", "mithai", "cloth", "bakery", "fruit"]
HEX = r"^#[0-9a-fA-F]{6}$"


class Item(BaseModel):
    name: str = Field(min_length=1, max_length=60)
    price: int = Field(ge=0, le=10_000_000)  # rupees
    unit: Optional[str] = Field(default=None, max_length=12)  # "kg", "500g", "m"
    note: Optional[str] = Field(default=None, max_length=60)


class Section(BaseModel):
    section: str = Field(min_length=1, max_length=40)
    items: list[Item] = Field(min_length=1, max_length=80)


class Brand(BaseModel):
    name: str = Field(min_length=1, max_length=40)
    ur: str = ""
    color: str = Field(pattern=HEX)
    trim: str = Field(pattern=HEX)


class Light(BaseModel):
    glow: str = Field(pattern=HEX)
    k: float = Field(ge=0, le=1.5)
    bulb: Optional[str] = None
    point: str = Field(pattern=HEX)
    pool: str = Field(pattern=HEX)


class Shop(BaseModel):
    id: str = Field(pattern=r"^[a-z0-9-]{2,60}$")
    archetype: Archetype
    position: int = Field(ge=0)  # slot index in the market layout
    brand: Brand
    kind: str = Field(min_length=1, max_length=40)
    tagline: str = ""
    sign_sub: Optional[str] = None
    light: Light
    look: dict = {}  # builder variant switches (rack, hero, extra, ...)
    menu: list[Section] = Field(min_length=1)
    last_checked: str = Field(pattern=r"^\d{4}-\d{2}-\d{2}$")

    @field_validator("menu")
    @classmethod
    def not_empty(cls, v):
        if sum(len(s.items) for s in v) == 0:
            raise ValueError("menu has no items")
        return v


class Market(BaseModel):
    id: str = Field(pattern=r"^[a-z0-9-]{2,60}$")
    name: str
    city: str = ""
    layout: dict
