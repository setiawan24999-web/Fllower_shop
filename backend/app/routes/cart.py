from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

from app.database import get_session
from app.models import Cart, Product
from app.schemas import CartCreate, CartUpdate

router = APIRouter(prefix="/cart", tags=["Cart"])


# ================= ADD TO CART =================
@router.post("/")
def add_to_cart(data: CartCreate, session: Session = Depends(get_session)):

    user_id = 1  # nanti JWT

    if not data.product_id:
        raise HTTPException(status_code=400, detail="product_id wajib diisi")

    product = session.get(Product, data.product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product tidak ditemukan")

    existing = session.exec(
        select(Cart).where(
            Cart.user_id == user_id,
            Cart.product_id == data.product_id
        )
    ).first()

    if existing:
        existing.quantity += data.quantity
        session.add(existing)
        session.commit()
        session.refresh(existing)
        return existing

    cart = Cart(
        user_id=user_id,
        product_id=data.product_id,
        quantity=data.quantity
    )

    session.add(cart)
    session.commit()
    session.refresh(cart)

    return cart


# ================= GET CART =================
@router.get("/")
def get_cart(session: Session = Depends(get_session)):

    user_id = 1

    results = session.exec(
        select(Cart, Product)
        .join(Product, Cart.product_id == Product.id)
        .where(Cart.user_id == user_id)
    ).all()

    return [
        {
            "id": cart.id,
            "product_id": product.id,
            "name": product.name,
            "price": product.price,
            "quantity": cart.quantity,
            "image_url": product.image_url,
            "stock": product.stoc
        }
        for cart, product in results
    ]


# ================= UPDATE CART =================
@router.patch("/{cart_id}")
def update_cart(cart_id: int, data: CartUpdate, session: Session = Depends(get_session)):

    cart = session.get(Cart, cart_id)

    if not cart:
        raise HTTPException(status_code=404, detail="Cart tidak ditemukan")

    if data.quantity < 1:
        raise HTTPException(status_code=400, detail="Quantity minimal 1")

    cart.quantity = data.quantity

    session.add(cart)
    session.commit()
    session.refresh(cart)

    return cart


# ================= DELETE CART =================
@router.delete("/{cart_id}")
def delete_cart(cart_id: int, session: Session = Depends(get_session)):

    cart = session.get(Cart, cart_id)

    if not cart:
        raise HTTPException(status_code=404, detail="Cart tidak ditemukan")

    session.delete(cart)
    session.commit()

    return {"message": "Cart berhasil dihapus"}