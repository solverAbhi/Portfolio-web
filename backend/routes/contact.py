from fastapi import APIRouter, HTTPException, Request
from models.contact import ContactMessage, ContactMessageCreate
from typing import List
import logging
from datetime import datetime, timedelta
from motor.motor_asyncio import AsyncIOMotorDatabase
import os

logger = logging.getLogger(__name__)

def create_contact_router(db: AsyncIOMotorDatabase) -> APIRouter:
    router = APIRouter(prefix="/contact", tags=["contact"])
    
    # Rate limiting storage (in-memory, simple implementation)
    rate_limit_storage = {}
    
    def check_rate_limit(ip_address: str) -> bool:
        """Check if IP has exceeded rate limit (3 submissions per hour)"""
        current_time = datetime.utcnow()
        if ip_address in rate_limit_storage:
            submissions = rate_limit_storage[ip_address]
            # Filter submissions from last hour
            recent_submissions = [s for s in submissions if current_time - s < timedelta(hours=1)]
            rate_limit_storage[ip_address] = recent_submissions
            
            if len(recent_submissions) >= 3:
                return False
        return True
    
    def add_rate_limit(ip_address: str):
        """Add submission timestamp for IP"""
        if ip_address not in rate_limit_storage:
            rate_limit_storage[ip_address] = []
        rate_limit_storage[ip_address].append(datetime.utcnow())
    
    @router.post("", response_model=dict)
    async def submit_contact_form(contact_data: ContactMessageCreate, request: Request):
        """
        Submit contact form message
        Rate limit: 3 submissions per IP per hour
        """
        try:
            # Get client IP
            client_ip = request.client.host if request.client else "unknown"
            
            # Check rate limit
            if not check_rate_limit(client_ip):
                raise HTTPException(
                    status_code=429,
                    detail="Rate limit exceeded. Please try again later."
                )
            
            # Create contact message
            contact_message = ContactMessage(
                **contact_data.dict(),
                ip_address=client_ip
            )
            
            # Store in database
            result = await db.contact_messages.insert_one(contact_message.dict())
            
            # Add to rate limit tracking
            add_rate_limit(client_ip)
            
            logger.info(f"Contact form submitted: {contact_message.name} - {contact_message.email}")
            
            return {
                "success": True,
                "message": "Thank you for reaching out! I'll get back to you soon.",
                "id": contact_message.id
            }
        except HTTPException:
            raise
        except Exception as e:
            logger.error(f"Error submitting contact form: {str(e)}")
            raise HTTPException(status_code=500, detail="Failed to submit contact form")
    
    @router.get("", response_model=List[ContactMessage])
    async def get_contact_messages(skip: int = 0, limit: int = 100):
        """
        Get all contact messages (admin endpoint)
        """
        try:
            messages = await db.contact_messages.find().sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
            return [ContactMessage(**msg) for msg in messages]
        except Exception as e:
            logger.error(f"Error fetching contact messages: {str(e)}")
            raise HTTPException(status_code=500, detail="Failed to fetch messages")
    
    @router.patch("/{message_id}/read", response_model=dict)
    async def mark_message_read(message_id: str):
        """
        Mark contact message as read
        """
        try:
            result = await db.contact_messages.update_one(
                {"id": message_id},
                {"$set": {"is_read": True}}
            )
            
            if result.modified_count == 0:
                raise HTTPException(status_code=404, detail="Message not found")
            
            return {"success": True, "message": "Message marked as read"}
        except HTTPException:
            raise
        except Exception as e:
            logger.error(f"Error marking message as read: {str(e)}")
            raise HTTPException(status_code=500, detail="Failed to update message")
    
    return router
