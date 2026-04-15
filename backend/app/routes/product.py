from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlmodel import Session, select
from uuid import uuid4
import os

from app.database import get_session
from app.models import Product, User
from app.schemas import ProductCreate, Product_Out, ProductUpdate
from app.auth import get_curren_user

router = APIRouter(prefix="/products", tags=["Products"])

# ================= UPLOAD IMAGE =================
@router.post("/upload-image")
async def upload_image(file: UploadFile = File(...)):
    upload_dir = "static/uploads"
    os.makedirs(upload_dir, exist_ok=True)

    file_ext = file.filename.split(".")[-1]
    filename = f"{uuid4()}.{file_ext}"
    file_path = os.path.join(upload_dir, filename)

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    return {
        "image_url": f"http://localhost:8000/static/uploads/{filename}"
    }


# ================= CREATE PRODUCT =================
@router.post("/", response_model=Product_Out)
def create_product(
    product: ProductCreate,
    db: Session = Depends(get_session),
    current_user: User = Depends(get_curren_user)
):
    new_product = Product(
        name=product.name,
        price=product.price,
        description=product.description,
        stoc=product.stoc,
        image_url=product.image_url,
        user_id=current_user.id
    )

    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return new_product


# ================= GET ALL =================
@router.get("/", response_model=list[Product_Out])
def get_all(db: Session = Depends(get_session)):
    return db.exec(select(Product)).all()


# ================= GET BY ID =================
@router.get("/{product_id}", response_model=Product_Out)
def get_by_id(product_id: int, db: Session = Depends(get_session)):
    product = db.get(Product, product_id)

    if not product:
        raise HTTPException(status_code=404, detail="Produk tidak ditemukan")

    return product


# ================= UPDATE =================
@router.patch("/{product_id}", response_model=Product_Out)
def update(
    product_id: int,
    data: ProductUpdate,
    db: Session = Depends(get_session),
    current_user: User = Depends(get_curren_user)
):
    product = db.get(Product, product_id)

    if not product:
        raise HTTPException(status_code=404, detail="Produk tidak ditemukan")

    if product.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Tidak punya akses")

    update_data = data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(product, key, value)

    db.add(product)
    db.commit()
    db.refresh(product)
    return product


# ================= DELETE =================
@router.delete("/{product_id}")
def delete(
    product_id: int,
    db: Session = Depends(get_session),
    current_user: User = Depends(get_curren_user)
):
    product = db.get(Product, product_id)

    if not product:
        raise HTTPException(status_code=404, detail="Produk tidak ditemukan")

    if product.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Tidak punya akses")

    db.delete(product)
    db.commit()

    return {"message": "Produk berhasil dihapus"}