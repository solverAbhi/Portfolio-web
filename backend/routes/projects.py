from fastapi import APIRouter, HTTPException, Query
from models.project import Project, ProjectCreate
from typing import List, Optional
import logging
from motor.motor_asyncio import AsyncIOMotorDatabase

logger = logging.getLogger(__name__)

def create_projects_router(db: AsyncIOMotorDatabase) -> APIRouter:
    router = APIRouter(prefix="/projects", tags=["projects"])
    
    @router.get("", response_model=List[Project])
    async def get_projects(
        featured: Optional[bool] = None,
        technology: Optional[str] = None,
        skip: int = 0,
        limit: int = 100
    ):
        """
        Get all projects with optional filtering
        - featured: Filter by featured status
        - technology: Filter by technology name
        - skip: Number of records to skip
        - limit: Maximum number of records to return
        """
        try:
            query = {}
            
            if featured is not None:
                query["featured"] = featured
            
            if technology:
                query["technologies"] = {"$regex": technology, "$options": "i"}
            
            projects = await db.projects.find(query).sort("order", 1).skip(skip).limit(limit).to_list(limit)
            return [Project(**proj) for proj in projects]
        except Exception as e:
            logger.error(f"Error fetching projects: {str(e)}")
            raise HTTPException(status_code=500, detail="Failed to fetch projects")
    
    @router.get("/{project_id}", response_model=Project)
    async def get_project(project_id: str):
        """
        Get single project by ID
        """
        try:
            project = await db.projects.find_one({"id": project_id})
            
            if not project:
                raise HTTPException(status_code=404, detail="Project not found")
            
            return Project(**project)
        except HTTPException:
            raise
        except Exception as e:
            logger.error(f"Error fetching project: {str(e)}")
            raise HTTPException(status_code=500, detail="Failed to fetch project")
    
    @router.post("", response_model=Project)
    async def create_project(project_data: ProjectCreate):
        """
        Create new project (admin endpoint)
        """
        try:
            project = Project(**project_data.dict())
            await db.projects.insert_one(project.dict())
            logger.info(f"Project created: {project.title}")
            return project
        except Exception as e:
            logger.error(f"Error creating project: {str(e)}")
            raise HTTPException(status_code=500, detail="Failed to create project")
    
    return router
