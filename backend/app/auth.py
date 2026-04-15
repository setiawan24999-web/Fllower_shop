from fastapi import Depends ,HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from passlib.context import CryptContext
from app.database import get_session
from sqlmodel import Session, select
from jose import jwt,JWTError
from app.models import User


pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

SECRET_KEY = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. 56 22i2$##@@ust3o illo provident facere, quo culpa ipsa asperiores porro quam nobis qu8656545ibusdam et, commodi exercitationem, laudantium necessit$$$tit;;;;bus recu64667sandae! Similique ma78m sunt nam id!3"
ALGORITHM = "HS256"
ACCESS_TOKEN_HOUR = 60

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="users/login")
def get_curren_user(token:str =Depends(oauth2_scheme),db:Session=Depends(get_session)):
    create_identials_error = HTTPException(
        status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials ",
        headers={"WWW-Authenticate": "Bearer"},)
    try:
        pyload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM],)
        email:str = pyload.get("sub")


        if email is None:
                        raise create_identials_error
    except JWTError:
             raise HTTPException(
                   tatus_code=status.HTTP_401_UNAUTHORIZED, 
                   detail="Token sudah tidak berlaku atau salah"
             )
    statemen = select(User).where(User.email == email)
    user = db.exec(statemen).first()

    if not user:
             raise create_identials_error 
    return user

    