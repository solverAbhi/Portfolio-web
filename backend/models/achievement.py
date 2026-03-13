from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid

class AchievementCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=200)
    description: str = Field(..., min_length=10, max_length=1000)
    issuer: Optional[str] = None
    date: Optional[str] = None
    category: str = Field(..., pattern="^(certification|achievement|award)$")
    credential_url: Optional[str] = None
    order: int = 0

class Achievement(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    issuer: Optional[str] = None
    date: Optional[str] = None
    category: str
    credential_url: Optional[str] = None
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_schema_extra = {
            "example": {
                "title": "Hacktoberfest 2023",
                "description": "Completed Hacktoberfest challenge",
                "issuer": "Major League Hacking",
                "date": "October 2023",
                "category": "achievement",
                "credential_url": "https://example.com/cert"
            }
        }
