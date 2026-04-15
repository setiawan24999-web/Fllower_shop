from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional


# ================= USER =================
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    role: Optional[str] = "user"
    asal: str


class UserOuth(BaseModel):
    id: int
    email: EmailStr
    role: str
    asal: str

    model_config = ConfigDict(from_attributes=True)


# ================= PRODUCT =================
class ProductCreate(BaseModel):
    name: str
    price: float
    description: str
    stoc: int
    image_url: Optional[str] = None


class Product_Out(BaseModel):
    id: int
    user_id: int
    name: str
    price: float
    description: str
    stoc: int
    image_url: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    description: Optional[str] = None
    stoc: Optional[int] = None
    image_url: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)


# ================= CART =================
class CartCreate(BaseModel):
    product_id: int
    quantity: int


class CartUpdate(BaseModel):
    quantity: int


class CartRead(BaseModel):
    id: int
    product_id: int
    quantity: int

    model_config = ConfigDict(from_attributes=True)