from fastapi import Depends , HTTPException, status,APIRouter
from fastapi.security import OAuth2PasswordRequestForm,OAuth2PasswordBearer
from sqlmodel import Session,select
from app.database import get_session
from app.auth import SECRET_KEY, ALGORITHM,ACCESS_TOKEN_HOUR,pwd_context
from app.schemas import UserCreate,UserOuth,Product_Out,ProductCreate
from app.models import User
from datetime import datetime, timedelta
from jose import jwt

router =APIRouter(prefix="/user", tags=["User"])

@router.post("/", response_model=UserOuth)
def register_user(user_in:UserCreate, db:Session = Depends(get_session) ):
    statement = select(User).where(User.email == user_in.email)
    user = db.exec(statement).first()

    if user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="email sudah terdaftar"
        )
    hashd_pasword = pwd_context.hash(user_in.password)
    new_user = User(
        email=user_in.email,
        password=hashd_pasword,
        role=user_in.role,
        asal=user_in.asal
        )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user
    

@router.post("/login")
def user_login(form_data : OAuth2PasswordRequestForm =Depends(), db: Session=Depends(get_session)):
    statement = select(User).where(User.email == form_data.username)
    user = db.exec(statement).first()
    ferifikasi_password = pwd_context.verify(form_data.password , user.password)
  
    if not user and ferifikasi_password:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="password atau email salah",
            headers={"WWW-Authenticate": "Bearer"}
        )
        

    expire = datetime.utcnow() + timedelta(hours=ACCESS_TOKEN_HOUR)
    data_token = {
        "sub": user.email,
        "user_id": user.id,
        "role": user.role,
        "exp":expire
    }

    encode_jwt = jwt.encode(data_token,SECRET_KEY, algorithm=ALGORITHM)

    return {
       "access_token": encode_jwt ,
       "token_type": "bearer",
       "user_id":user.id,
       "role": user.role
    }