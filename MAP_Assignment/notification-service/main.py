from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import datetime

app = FastAPI(title="Notification Service", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class NotificationRequest(BaseModel):
    recipient: str
    subject: str
    message: str
    type: str  # email, sms, push

class Notification(BaseModel):
    id: str
    recipient: str
    subject: str
    message: str
    type: str
    status: str
    created_at: datetime.datetime

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "notification-service"}

@app.post("/notifications", response_model=Notification)
async def send_notification(request: NotificationRequest):
    notification = Notification(
        id=f"notif_{datetime.datetime.now().strftime('%Y%m%d%H%M%S')}",
        recipient=request.recipient,
        subject=request.subject,
        message=request.message,
        type=request.type,
        status="sent",
        created_at=datetime.datetime.now()
    )
    
    # Simulate sending notification
    print(f"Sending {request.type} to {request.recipient}: {request.subject}")
    
    return notification

@app.get("/notifications/{notification_id}")
async def get_notification(notification_id: str):
    return Notification(
        id=notification_id,
        recipient="student@university.edu",
        subject="Course Enrollment Confirmation",
        message="You have been successfully enrolled in Computer Science 101",
        type="email",
        status="sent",
        created_at=datetime.datetime.now()
    )