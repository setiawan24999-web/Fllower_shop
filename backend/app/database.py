from sqlmodel import SQLModel , Session, create_engine
from typing import Generator
from urllib.parse import quote_plus

password_mentah = "ksrtdsk##$"
password_matang = quote_plus(password_mentah)
URLDATABASE = f"postgresql://postgres:{password_matang}@localhost:5432/_fllowers_shop"
engine = create_engine(URLDATABASE , echo = True)

def create_database_table():
    SQLModel.metadata.create_all(engine)

def get_session() -> Generator[Session,None,None]:
    with Session (engine) as session:
     yield session
     
