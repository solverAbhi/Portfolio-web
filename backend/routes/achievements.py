from fastapi import APIRouter, HTTPException, Query
from models.achievement import Achievement, AchievementCreate
from typing import List, Optional
import logging
from motor.motor_asyncio import AsyncIOMotorDatabase

logger = logging.getLogger(__name__)

def create_achievements_router(db: AsyncIOMotorDatabase) -> APIRouter:
    router = APIRouter(prefix="/achievements", tags=["achievements"])
    
    @router.get("", response_model=List[Achievement])
    async def get_achievements(
        category: Optional[str] = Query(None, regex="^(certification|achievement|award)$"),
        skip: int = 0,
        limit: int = 100
    ):
        """
        Get all achievements/certifications with optional filtering
        - category: Filter by category (certification, achievement, award)
        - skip: Number of records to skip
        - limit: Maximum number of records to return
        """
        try:
            query = {}
            
            if category:
                query["category"] = category
            
            achievements = await db.achievements.find(query).sort("order", 1).skip(skip).limit(limit).to_list(limit)
            return [Achievement(**ach) for ach in achievements]
        except Exception as e:
            logger.error(f"Error fetching achievements: {str(e)}")
            raise HTTPException(status_code=500, detail="Failed to fetch achievements")
    
    @router.get("/{achievement_id}", response_model=Achievement)
    async def get_achievement(achievement_id: str):
        """
        Get single achievement by ID
        """
        try:
            achievement = await db.achievements.find_one({"id": achievement_id})
            
            if not achievement:
                raise HTTPException(status_code=404, detail="Achievement not found")
            
            return Achievement(**achievement)
        except HTTPException:
            raise
        except Exception as e:
            logger.error(f"Error fetching achievement: {str(e)}")
            raise HTTPException(status_code=500, detail="Failed to fetch achievement")
    
    @router.post("", response_model=Achievement)
    async def create_achievement(achievement_data: AchievementCreate):
        """
        Create new achievement (admin endpoint)
        """
        try:
            achievement = Achievement(**achievement_data.dict())
            await db.achievements.insert_one(achievement.dict())
            logger.info(f"Achievement created: {achievement.title}")
            return achievement
        except Exception as e:
            logger.error(f"Error creating achievement: {str(e)}")
            raise HTTPException(status_code=500, detail="Failed to create achievement")
    
    return router
