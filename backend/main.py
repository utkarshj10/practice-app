import os
from datetime import datetime, timedelta, timezone

import jwt
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, EmailStr
from pymongo import MongoClient
from pwdlib import PasswordHash
from fastapi.middleware.cors import CORSMiddleware


# Load environment variables
load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL")
JWT_SECRET = os.getenv("JWT_SECRET")

if not MONGODB_URL:
    raise RuntimeError("MONGODB_URL is not set")

if not JWT_SECRET:
    raise RuntimeError("JWT_SECRET is not set")


# Connect to MongoDB
client = MongoClient(MONGODB_URL)

db = client["hackathon_app"]

users_collection = db["users"]


# Password hashing
password_hash = PasswordHash.recommended()


# Create FastAPI app
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request models
class RegisterRequest(BaseModel):
    email: EmailStr
    password: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


@app.get("/")
def root():
    return {"message": "FastAPI is working"}


@app.get("/test")
def root():
    return {"message": "test is working"}


@app.get("/test-db")
def test_database():
    result = db.command("ping")

    return {
        "message": "MongoDB connection successful",
        "mongodb_response": result
    }


@app.post("/auth/register")
def register(user: RegisterRequest):

    existing_user = users_collection.find_one(
        {"email": user.email}
    )

    if existing_user:
        return {
            "message": "Email already registered"
        }

    hashed_password = password_hash.hash(user.password)

    new_user = {
        "email": user.email,
        "password": hashed_password
    }

    users_collection.insert_one(new_user)

    return {
        "message": "User created successfully"
    }


@app.post("/auth/login")
def login(user: LoginRequest):

    existing_user = users_collection.find_one(
        {"email": user.email}
    )

    if not existing_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    password_correct = password_hash.verify(
        user.password,
        existing_user["password"]
    )

    if not password_correct:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    expiration = datetime.now(timezone.utc) + timedelta(hours=24)

    payload = {
        "email": user.email,
        "exp": expiration
    }

    token = jwt.encode(
        payload,
        JWT_SECRET,
        algorithm="HS256"
    )

    return {
        "message": "Login successful",
        "token": token
    }