from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Auth Service", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class LoginRequest(BaseModel):
    username: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "auth-service"}

@app.post("/login", response_model=TokenResponse)
async def login(request: LoginRequest):
    # Minimal implementation
    if request.username == "admin" and request.password == "password":
        return TokenResponse(access_token="fake-jwt-token", token_type="bearer")
    raise HTTPException(status_code=401, detail="Invalid credentials")

@app.post("/validate")
async def validate_token(token: str):
    # Minimal token validation
    if token == "fake-jwt-token":
        return {"valid": True, "user_id": "admin"}
    return {"valid": False}