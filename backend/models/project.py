from pydantic import BaseModel, Field, HttpUrl
from typing import List, Optional
from datetime import datetime
import uuid

class ProjectCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=100)
    description: str = Field(..., min_length=10, max_length=1000)
    technologies: List[str]
    image: str
    github: str
    live: Optional[str] = None
    featured: bool = False
    order: int = 0

class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    technologies: List[str]
    image: str
    github: str
    live: Optional[str] = None
    featured: bool = False
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_schema_extra = {
            "example": {
                "title": "WHAPPY Chat App",
                "description": "Real-time chat application with JWT authentication",
                "technologies": ["React", "Node.js", "MongoDB", "Socket.io"],
                "image": "https://example.com/image.png",
                "github": "https://github.com/user/repo",
                "live": "https://demo.com",
                "featured": True
            }
        }
