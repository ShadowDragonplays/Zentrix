import os
from datetime import datetime, timedelta, timezone
from typing import Annotated

from dotenv import load_dotenv
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import JWTError, jwt
from passlib.context import CryptContext
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session

from database import SessionLocal
from models import User
from services.google_service import verify_google_token


# Load environment variables from .env
load_dotenv()


# JWT Configuration
SECRET = os.getenv("Auth_Secret")

if not SECRET:
    raise RuntimeError("Auth_Secret environment variable is not set")

ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30


# Router
router = APIRouter(
    prefix="/api/auth",
    tags=["Authentication"],
)


# Password Hashing
bcrypt_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto",
)


# OAuth2
oauth2_bearer = OAuth2PasswordBearer(
    tokenUrl="/api/auth/token",
)


class CreateUserRequest(BaseModel):
    name: str
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


class MessageResponse(BaseModel):
    message: str


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]


def authenticate_user(email: str, password: str, db: Session):
    user = db.query(User).filter(User.email == email).first()

    if not user:
        return None

    if not bcrypt_context.verify(password, user.password):
        return None

    return user


def create_access_token(email: str, user_id: int):
    expire = datetime.now(timezone.utc) + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    payload = {
        "sub": email,
        "id": user_id,
        "exp": expire,
    }

    return jwt.encode(payload, SECRET, algorithm=ALGORITHM)


async def get_current_user(
    token: Annotated[str, Depends(oauth2_bearer)],
):
    credentials_exception = HTTPException(
        status_code=401,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = jwt.decode(
            token,
            SECRET,
            algorithms=[ALGORITHM],
        )

        email = payload.get("sub")
        user_id = payload.get("id")

        if email is None or user_id is None:
            raise credentials_exception

    except JWTError:
        raise credentials_exception

    return {
        "email": email,
        "id": user_id,
    }


@router.post(
    "/register",
    response_model=MessageResponse,
    status_code=status.HTTP_201_CREATED,
)
async def register(
    user: CreateUserRequest,
    db: db_dependency,
):
    existing = (
        db.query(User)
        .filter(User.email == user.email)
        .first()
    )

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Email already registered",
        )

    hashed_password = bcrypt_context.hash(user.password)

    new_user = User(
        name=user.name,
        email=user.email,
        password=hashed_password,
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User created successfully"
    }


@router.post("/token", response_model=Token)
async def login(
    form_data: Annotated[
        OAuth2PasswordRequestForm,
        Depends()
    ],
    db: db_dependency,
):
    user = authenticate_user(
        form_data.username,
        form_data.password,
        db,
    )

    if user is None:
        raise HTTPException(
            status_code=401,
            detail="Incorrect email or password",
        )

    token = create_access_token(
        user.email,
        user.id,
    )

    return {
        "access_token": token,
        "token_type": "bearer",
    }


@router.get("/me")
async def me(
    current_user=Depends(get_current_user),
):
    return current_user

class GoogleToken(BaseModel):
    credential: str

@router.post("/google", response_model=Token)
async def google_login(
    body: GoogleToken,
    db: db_dependency,
):
    google_user = verify_google_token(body.credential)

    if google_user is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid Google token.",
        )

    user = (
        db.query(User)
        .filter(User.email == google_user["email"])
        .first()
    )

    if user is None:
        user = User(
            name=google_user["name"],
            email=google_user["email"],
            password="",  # Google users don't use local passwords
        )

        db.add(user)
        db.commit()
        db.refresh(user)

    access_token = create_access_token(
        user.email,
        user.id,
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
    }