from typing import Annotated
from routes import projects
from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import auth
import models
from database import Base, SessionLocal, engine


app = FastAPI(title="ProjectM")

app.include_router(projects.router)
# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Routers
app.include_router(auth.router)


# Create database tables
Base.metadata.create_all(bind=engine)


# Database dependency
def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[
    Session,
    Depends(get_db),
]


# Root
@app.get("/")
def root():
    return {
        "message": "ProjectM API is running",
    }


# API root
@app.get("/api")
def api_root():
    return {
        "message": "ProjectM API is running",
    }


# Temporary users endpoint
@app.get("/api/users")
def get_users(db: db_dependency):
    return db.query(models.User).all()