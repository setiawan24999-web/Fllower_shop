from sqlmodel import SQLModel, Field, Relationship
from typing import List, Optional
from enum import Enum


class Role(str, Enum):
    SELLER = "seller"
    USER = "user"


class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str
    password: str
    role: Role = Field(default=Role.USER)
    asal: str

    # 🔥 WAJIB INI
    products: List["Product"] = Relationship(back_populates="seller")
    carts: List["Cart"] = Relationship(back_populates="user")

class Product(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")

    name: str
    price: float
    description: str
    stoc: int = Field(default=0)
    image_url: Optional[str] = None

    seller: Optional[User] = Relationship(back_populates="products")
    carts: List["Cart"] = Relationship(back_populates="product")

class Cart(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    user_id: int = Field(foreign_key="user.id")
    product_id: int = Field(foreign_key="product.id")
    quantity: int = Field(default=1)

    user: Optional[User] = Relationship(back_populates="carts")
    product: Optional[Product] = Relationship(back_populates="carts")