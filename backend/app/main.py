from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
import os

from app.database import create_database_table

from app.routes.user_auth import router as auth_router
from app.routes.product import router as product_router
from app.routes.cart import router as cart_router


# ================== PASTIKAN FOLDER ADA ==================
os.makedirs("static", exist_ok=True)
os.makedirs("static/uploads", exist_ok=True)


# ================== LIFESPAN ==================
@asynccontextmanager
async def lifespan(app: FastAPI):
    print("=== Memulai Aplikasi ===")

    try:
        create_database_table()
        print("Success: Tabel berhasil disinkronkan.")
    except Exception as e:
        print(f"Error saat membuat tabel: {e}")

    yield

    print("=== Mematikan Aplikasi ===")


# ================== APP ==================
app = FastAPI(
    title="Marketplace API",
    description="Backend API Marketplace",
    version="1.0.0",
    lifespan=lifespan
)


# ================== CORS ==================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # frontend Vite
    allow_credentials=True,
    allow_methods=["*"],   # WAJIB *
    allow_headers=["*"],   # WAJIB *
)

# ================== STATIC FILES (IMAGE UPLOAD) ==================
app.mount(
    "/static",
    StaticFiles(directory="static"),
    name="static"
)


# ================== ROUTERS ==================
app.include_router(auth_router)
app.include_router(product_router)
app.include_router(cart_router)


# ================== GLOBAL ERROR ==================
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={
            "status": "Error",
            "message": "Terjadi kesalahan internal pada server.",
            "detail": str(exc)
        },
    )


# ================== 404 HANDLER ==================
@app.exception_handler(404)
async def custom_404_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=404,
        content={
            "status": "Not Found",
            "message": "Endpoint tidak ditemukan."
        },
    )


# ================== ROOT ==================
@app.get("/")
def root():
    return {
        "status": "Online",
        "message": "Backend Marketplace Ready!",
        "docs": "/docs"
    }