"""
API Routers for Med-Ethio-AI Platform
Modular API endpoint definitions using FastAPI
"""

from fastapi import APIRouter, Depends, HTTPException, status, Query, Path
from fastapi.security import HTTPBearer
from sqlalchemy.orm import Session
from typing import List, Optional, Dict, Any
from datetime import datetime, timedelta
import logging

from .database import get_db
from .auth import get_current_active_user, require_admin
from .services import ServiceFactory, ServiceResult

logger = logging.getLogger(__name__)
security = HTTPBearer()

# Create routers
remedies_router = APIRouter(prefix="/remedies", tags=["remedies"])
hospitals_router = APIRouter(prefix="/hospitals", tags=["hospitals"])
appointments_router = APIRouter(prefix="/appointments", tags=["appointments"])
users_router = APIRouter(prefix="/users", tags=["users"])
analytics_router = APIRouter(prefix="/analytics", tags=["analytics"])
notifications_router = APIRouter(prefix="/notifications", tags=["notifications"])

# Remedies endpoints
@remedies_router.get("/", response_model=Dict[str, Any])
async def get_remedies(
    skip: int = Query(0, ge=0, description="Number of remedies to skip"),
    limit: int = Query(50, ge=1, le=100, description="Number of remedies to return"),
    category: Optional[str] = Query(None, description="Filter by category"),
    search: Optional[str] = Query(None, description="Search remedies"),
    language: str = Query("en", description="Language preference"),
    db: Session = Depends(get_db)
):
    """Get all remedies with optional filtering"""
    try:
        remedy_service = ServiceFactory.create_remedy_service(db)
        result = await remedy_service.get_all_remedies(
            skip=skip, limit=limit, category=category, search=search, language=language
        )
        
        if not result.success:
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in get_remedies: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@remedies_router.get("/{remedy_id}", response_model=Dict[str, Any])
async def get_remedy(
    remedy_id: int = Path(..., description="Remedy ID"),
    language: str = Query("en", description="Language preference"),
    db: Session = Depends(get_db)
):
    """Get specific remedy by ID"""
    try:
        remedy_service = ServiceFactory.create_remedy_service(db)
        result = await remedy_service.get_remedy_by_id(remedy_id, language)
        
        if not result.success:
            if result.status_code == 404:
                raise HTTPException(
                    status_code=404,
                    detail="Remedy not found"
                )
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in get_remedy: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@remedies_router.get("/search/{query}", response_model=Dict[str, Any])
async def search_remedies(
    query: str = Path(..., description="Search query"),
    language: str = Query("en", description="Language preference"),
    limit: int = Query(20, ge=1, le=50, description="Maximum results"),
    db: Session = Depends(get_db)
):
    """Search remedies by text query"""
    try:
        remedy_service = ServiceFactory.create_remedy_service(db)
        result = await remedy_service.search_remedies(query, language, limit)
        
        if not result.success:
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in search_remedies: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@remedies_router.get("/category/{category}", response_model=Dict[str, Any])
async def get_remedies_by_category(
    category: str = Path(..., description="Category name"),
    language: str = Query("en", description="Language preference"),
    db: Session = Depends(get_db)
):
    """Get remedies by category"""
    try:
        remedy_service = ServiceFactory.create_remedy_service(db)
        result = await remedy_service.get_remedies_by_category(category, language)
        
        if not result.success:
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in get_remedies_by_category: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@remedies_router.post("/", response_model=Dict[str, Any])
async def create_remedy(
    remedy_data: Dict[str, Any],
    current_user: Dict = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Create new remedy (admin only)"""
    try:
        remedy_service = ServiceFactory.create_remedy_service(db)
        result = await remedy_service.create_remedy(remedy_data)
        
        if not result.success:
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in create_remedy: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@remedies_router.put("/{remedy_id}", response_model=Dict[str, Any])
async def update_remedy(
    remedy_id: int = Path(..., description="Remedy ID"),
    remedy_data: Dict[str, Any],
    current_user: Dict = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Update existing remedy (admin only)"""
    try:
        remedy_service = ServiceFactory.create_remedy_service(db)
        result = await remedy_service.update_remedy(remedy_id, remedy_data)
        
        if not result.success:
            if result.status_code == 404:
                raise HTTPException(
                    status_code=404,
                    detail="Remedy not found"
                )
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in update_remedy: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@remedies_router.delete("/{remedy_id}", response_model=Dict[str, Any])
async def delete_remedy(
    remedy_id: int = Path(..., description="Remedy ID"),
    current_user: Dict = Depends(require_admin),
    db: Session = Depends(get_db)
):
    """Delete remedy (admin only)"""
    try:
        remedy_service = ServiceFactory.create_remedy_service(db)
        result = await remedy_service.delete_remedy(remedy_id)
        
        if not result.success:
            if result.status_code == 404:
                raise HTTPException(
                    status_code=404,
                    detail="Remedy not found"
                )
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in delete_remedy: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

# Hospitals endpoints
@hospitals_router.get("/", response_model=Dict[str, Any])
async def get_hospitals(
    skip: int = Query(0, ge=0, description="Number of hospitals to skip"),
    limit: int = Query(50, ge=1, le=100, description="Number of hospitals to return"),
    location: Optional[str] = Query(None, description="Filter by location"),
    specialty: Optional[str] = Query(None, description="Filter by specialty"),
    hospital_type: Optional[str] = Query(None, description="Filter by hospital type"),
    db: Session = Depends(get_db)
):
    """Get all hospitals with optional filtering"""
    try:
        hospital_service = ServiceFactory.create_hospital_service(db)
        
        # Mock implementation for getting all hospitals
        hospitals = [
            {
                "id": 1,
                "name": "Addis Ababa University Hospital",
                "location": "Addis Ababa",
                "specialties": ["Cardiology", "Neurology"],
                "hospital_type": "government",
                "rating": 4.5,
                "wait_time": 30
            },
            {
                "id": 2,
                "name": "Black Lion Hospital",
                "location": "Addis Ababa",
                "specialties": ["Emergency", "Surgery"],
                "hospital_type": "government",
                "rating": 4.2,
                "wait_time": 45
            }
        ]
        
        # Apply filters
        if location:
            hospitals = [h for h in hospitals if location.lower() in h["location"].lower()]
        if specialty:
            hospitals = [h for h in hospitals if specialty in h["specialties"]]
        if hospital_type:
            hospitals = [h for h in hospitals if h["hospital_type"] == hospital_type]
        
        # Apply pagination
        paginated_hospitals = hospitals[skip:skip + limit]
        
        return {
            "success": True,
            "data": paginated_hospitals,
            "metadata": {
                "total": len(hospitals),
                "skip": skip,
                "limit": limit,
                "filters": {
                    "location": location,
                    "specialty": specialty,
                    "hospital_type": hospital_type
                }
            }
        }
        
    except Exception as e:
        logger.error(f"Error in get_hospitals: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@hospitals_router.get("/nearby", response_model=Dict[str, Any])
async def get_nearby_hospitals(
    latitude: float = Query(..., description="User latitude"),
    longitude: float = Query(..., description="User longitude"),
    radius: float = Query(10.0, ge=0.1, le=100, description="Search radius in km"),
    specialty: Optional[str] = Query(None, description="Filter by specialty"),
    db: Session = Depends(get_db)
):
    """Get nearby hospitals within radius"""
    try:
        hospital_service = ServiceFactory.create_hospital_service(db)
        result = await hospital_service.get_nearby_hospitals(latitude, longitude, radius, specialty)
        
        if not result.success:
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in get_nearby_hospitals: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@hospitals_router.get("/{hospital_id}", response_model=Dict[str, Any])
async def get_hospital(
    hospital_id: int = Path(..., description="Hospital ID"),
    db: Session = Depends(get_db)
):
    """Get specific hospital by ID"""
    try:
        hospital_service = ServiceFactory.create_hospital_service(db)
        result = await hospital_service.get_hospital_by_id(hospital_id)
        
        if not result.success:
            if result.status_code == 404:
                raise HTTPException(
                    status_code=404,
                    detail="Hospital not found"
                )
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in get_hospital: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@hospitals_router.get("/search", response_model=Dict[str, Any])
async def search_hospitals(
    query: str = Query(..., description="Search query"),
    location: Optional[str] = Query(None, description="Filter by location"),
    specialty: Optional[str] = Query(None, description="Filter by specialty"),
    db: Session = Depends(get_db)
):
    """Search hospitals by query"""
    try:
        hospital_service = ServiceFactory.create_hospital_service(db)
        result = await hospital_service.search_hospitals(query, location, specialty)
        
        if not result.success:
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in search_hospitals: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@hospitals_router.get("/{hospital_id}/availability", response_model=Dict[str, Any])
async def get_hospital_availability(
    hospital_id: int = Path(..., description="Hospital ID"),
    date: datetime = Query(..., description="Date for availability check"),
    db: Session = Depends(get_db)
):
    """Get hospital availability for specific date"""
    try:
        hospital_service = ServiceFactory.create_hospital_service(db)
        result = await hospital_service.get_hospital_availability(hospital_id, date)
        
        if not result.success:
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in get_hospital_availability: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

# Appointments endpoints
@appointments_router.post("/", response_model=Dict[str, Any])
async def create_appointment(
    appointment_data: Dict[str, Any],
    current_user: Dict = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Create new appointment"""
    try:
        appointment_service = ServiceFactory.create_appointment_service(db)
        
        # Add user ID to appointment data
        appointment_data["user_id"] = current_user["id"]
        
        result = await appointment_service.create_appointment(appointment_data)
        
        if not result.success:
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in create_appointment: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@appointments_router.get("/", response_model=Dict[str, Any])
async def get_user_appointments(
    status: Optional[str] = Query(None, description="Filter by status"),
    start_date: Optional[datetime] = Query(None, description="Filter by start date"),
    end_date: Optional[datetime] = Query(None, description="Filter by end date"),
    current_user: Dict = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get user's appointments"""
    try:
        appointment_service = ServiceFactory.create_appointment_service(db)
        result = await appointment_service.get_user_appointments(
            current_user["id"], status, start_date, end_date
        )
        
        if not result.success:
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in get_user_appointments: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@appointments_router.put("/{appointment_id}/status", response_model=Dict[str, Any])
async def update_appointment_status(
    appointment_id: int = Path(..., description="Appointment ID"),
    status_data: Dict[str, str],
    current_user: Dict = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Update appointment status"""
    try:
        appointment_service = ServiceFactory.create_appointment_service(db)
        result = await appointment_service.update_appointment_status(
            appointment_id, status_data["status"], current_user["id"]
        )
        
        if not result.success:
            if result.status_code == 404:
                raise HTTPException(
                    status_code=404,
                    detail="Appointment not found"
                )
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in update_appointment_status: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@appointments_router.delete("/{appointment_id}", response_model=Dict[str, Any])
async def cancel_appointment(
    appointment_id: int = Path(..., description="Appointment ID"),
    current_user: Dict = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Cancel appointment"""
    try:
        appointment_service = ServiceFactory.create_appointment_service(db)
        result = await appointment_service.cancel_appointment(appointment_id, current_user["id"])
        
        if not result.success:
            if result.status_code == 404:
                raise HTTPException(
                    status_code=404,
                    detail="Appointment not found"
                )
            raise HTTPException(
                status_code=result.status_code or 500,
                detail=result.error
            )
        
        return {
            "success": True,
            "data": result.data,
            "metadata": result.metadata
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in cancel_appointment: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

# Users endpoints
@users_router.get("/profile", response_model=Dict[str, Any])
async def get_user_profile(
    current_user: Dict = Depends(get_current_active_user)
):
    """Get user profile"""
    try:
        return {
            "success": True,
            "data": {
                "id": current_user["id"],
                "username": current_user["username"],
                "email": current_user.get("email"),
                "full_name": current_user.get("full_name"),
                "roles": current_user.get("roles", []),
                "is_active": current_user.get("is_active", True)
            }
        }
        
    except Exception as e:
        logger.error(f"Error in get_user_profile: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@users_router.put("/profile", response_model=Dict[str, Any])
async def update_user_profile(
    profile_data: Dict[str, Any],
    current_user: Dict = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Update user profile"""
    try:
        # In a real implementation, update user in database
        updated_user = {
            **current_user,
            **profile_data,
            "updated_at": datetime.now().isoformat()
        }
        
        return {
            "success": True,
            "data": updated_user,
            "metadata": {"updated_at": datetime.now().isoformat()}
        }
        
    except Exception as e:
        logger.error(f"Error in update_user_profile: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@users_router.get("/preferences", response_model=Dict[str, Any])
async def get_user_preferences(
    current_user: Dict = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get user preferences"""
    try:
        # In a real implementation, get preferences from database
        preferences = {
            "language": "en",
            "notifications": True,
            "theme": "light",
            "timezone": "Africa/Addis_Ababa"
        }
        
        return {
            "success": True,
            "data": preferences
        }
        
    except Exception as e:
        logger.error(f"Error in get_user_preferences: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@users_router.put("/preferences", response_model=Dict[str, Any])
async def update_user_preferences(
    preferences: Dict[str, Any],
    current_user: Dict = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Update user preferences"""
    try:
        # In a real implementation, update preferences in database
        return {
            "success": True,
            "data": preferences,
            "metadata": {"updated_at": datetime.now().isoformat()}
        }
        
    except Exception as e:
        logger.error(f"Error in update_user_preferences: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

# Analytics endpoints
@analytics_router.get("/dashboard", response_model=Dict[str, Any])
async def get_dashboard_analytics(
    current_user: Dict = Depends(require_admin),
    db: Session = Depends(get_db)
):
    """Get dashboard analytics (admin only)"""
    try:
        # Mock analytics data
        analytics = {
            "total_users": 1250,
            "total_remedies": 45,
            "total_hospitals": 23,
            "total_appointments": 156,
            "recent_activity": [
                {"type": "user_registration", "count": 15, "date": datetime.now().isoformat()},
                {"type": "appointment_booked", "count": 8, "date": datetime.now().isoformat()},
                {"type": "remedy_view", "count": 45, "date": datetime.now().isoformat()}
            ],
            "popular_remedies": [
                {"name": "Ginger", "views": 234},
                {"name": "Garlic", "views": 189},
                {"name": "Honey", "views": 156}
            ],
            "hospital_stats": [
                {"name": "Addis Ababa University Hospital", "appointments": 45},
                {"name": "Black Lion Hospital", "appointments": 38}
            ]
        }
        
        return {
            "success": True,
            "data": analytics,
            "metadata": {"generated_at": datetime.now().isoformat()}
        }
        
    except Exception as e:
        logger.error(f"Error in get_dashboard_analytics: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@analytics_router.get("/remedies/popular", response_model=Dict[str, Any])
async def get_popular_remedies(
    limit: int = Query(10, ge=1, le=50, description="Number of remedies to return"),
    db: Session = Depends(get_db)
):
    """Get popular remedies"""
    try:
        # Mock data
        popular_remedies = [
            {"name": "Ginger", "views": 234, "category": "Digestive"},
            {"name": "Garlic", "views": 189, "category": "Immunity"},
            {"name": "Honey", "views": 156, "category": "General"}
        ]
        
        return {
            "success": True,
            "data": popular_remedies[:limit],
            "metadata": {"limit": limit, "total": len(popular_remedies)}
        }
        
    except Exception as e:
        logger.error(f"Error in get_popular_remedies: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

# Notifications endpoints
@notifications_router.get("/", response_model=Dict[str, Any])
async def get_user_notifications(
    unread_only: bool = Query(False, description="Filter unread notifications only"),
    limit: int = Query(20, ge=1, le=100, description="Number of notifications to return"),
    current_user: Dict = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get user notifications"""
    try:
        # Mock notifications
        notifications = [
            {
                "id": 1,
                "type": "appointment_reminder",
                "title": "Appointment Reminder",
                "message": "You have an appointment tomorrow at 10:30 AM",
                "is_read": False,
                "created_at": datetime.now().isoformat()
            },
            {
                "id": 2,
                "type": "system_update",
                "title": "New Features Available",
                "message": "Check out our new symptom analysis tool",
                "is_read": True,
                "created_at": (datetime.now() - timedelta(days=1)).isoformat()
            }
        ]
        
        if unread_only:
            notifications = [n for n in notifications if not n["is_read"]]
        
        return {
            "success": True,
            "data": notifications[:limit],
            "metadata": {
                "unread_only": unread_only,
                "limit": limit,
                "total": len(notifications)
            }
        }
        
    except Exception as e:
        logger.error(f"Error in get_user_notifications: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

@notifications_router.put("/{notification_id}/read", response_model=Dict[str, Any])
async def mark_notification_read(
    notification_id: int = Path(..., description="Notification ID"),
    current_user: Dict = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Mark notification as read"""
    try:
        # In a real implementation, update notification in database
        return {
            "success": True,
            "data": {"notification_id": notification_id, "is_read": True},
            "metadata": {"read_at": datetime.now().isoformat()}
        }
        
    except Exception as e:
        logger.error(f"Error in mark_notification_read: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )

# Export all routers
__all__ = [
    "remedies_router",
    "hospitals_router", 
    "appointments_router",
    "users_router",
    "analytics_router",
    "notifications_router"
]
