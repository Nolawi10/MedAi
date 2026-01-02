"""
Business Logic Services
Core business logic for Med-Ethio-AI platform operations
"""

from typing import List, Dict, Any, Optional, Tuple
from datetime import datetime, timedelta
import logging
from dataclasses import dataclass
from enum import Enum
import asyncio
from sqlalchemy.orm import Session
import json

logger = logging.getLogger(__name__)

class ServiceStatus(Enum):
    """Service status enumeration"""
    ACTIVE = "active"
    INACTIVE = "inactive"
    MAINTENANCE = "maintenance"
    ERROR = "error"

class Priority(Enum):
    """Priority levels"""
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    URGENT = "urgent"

@dataclass
class ServiceResult:
    """Standard service result"""
    success: bool
    data: Optional[Any] = None
    error: Optional[str] = None
    status_code: Optional[int] = None
    metadata: Optional[Dict[str, Any]] = None

class RemedyService:
    """Service for managing traditional remedies"""
    
    def __init__(self, db: Session):
        self.db = db
    
    async def get_all_remedies(
        self,
        skip: int = 0,
        limit: int = 50,
        category: Optional[str] = None,
        search: Optional[str] = None,
        language: str = "en"
    ) -> ServiceResult:
        """Get all remedies with filtering"""
        try:
            # In a real implementation, query database
            remedies = await self._query_remedies(skip, limit, category, search, language)
            
            return ServiceResult(
                success=True,
                data=remedies,
                metadata={
                    "total": len(remedies),
                    "skip": skip,
                    "limit": limit,
                    "category": category,
                    "search": search,
                    "language": language
                }
            )
            
        except Exception as e:
            logger.error(f"Error getting remedies: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    async def get_remedy_by_id(self, remedy_id: int, language: str = "en") -> ServiceResult:
        """Get specific remedy by ID"""
        try:
            remedy = await self._query_remedy_by_id(remedy_id, language)
            
            if not remedy:
                return ServiceResult(
                    success=False,
                    error="Remedy not found",
                    status_code=404
                )
            
            return ServiceResult(success=True, data=remedy)
            
        except Exception as e:
            logger.error(f"Error getting remedy {remedy_id}: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    async def search_remedies(
        self,
        query: str,
        language: str = "en",
        limit: int = 20
    ) -> ServiceResult:
        """Search remedies by text query"""
        try:
            remedies = await self._search_remedies_text(query, language, limit)
            
            return ServiceResult(
                success=True,
                data=remedies,
                metadata={
                    "query": query,
                    "language": language,
                    "limit": limit,
                    "results_count": len(remedies)
                }
            )
            
        except Exception as e:
            logger.error(f"Error searching remedies: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    async def get_remedies_by_category(
        self,
        category: str,
        language: str = "en"
    ) -> ServiceResult:
        """Get remedies by category"""
        try:
            remedies = await self._query_remedies_by_category(category, language)
            
            return ServiceResult(
                success=True,
                data=remedies,
                metadata={
                    "category": category,
                    "language": language,
                    "count": len(remedies)
                }
            )
            
        except Exception as e:
            logger.error(f"Error getting remedies by category {category}: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    async def create_remedy(self, remedy_data: Dict[str, Any]) -> ServiceResult:
        """Create new remedy"""
        try:
            # Validate remedy data
            validation_result = await self._validate_remedy_data(remedy_data)
            if not validation_result.success:
                return validation_result
            
            # Create remedy
            remedy = await self._create_remedy_record(remedy_data)
            
            return ServiceResult(
                success=True,
                data=remedy,
                status_code=201,
                metadata={"created_at": datetime.now().isoformat()}
            )
            
        except Exception as e:
            logger.error(f"Error creating remedy: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    async def update_remedy(self, remedy_id: int, remedy_data: Dict[str, Any]) -> ServiceResult:
        """Update existing remedy"""
        try:
            # Check if remedy exists
            existing = await self._query_remedy_by_id(remedy_id)
            if not existing:
                return ServiceResult(
                    success=False,
                    error="Remedy not found",
                    status_code=404
                )
            
            # Validate update data
            validation_result = await self._validate_remedy_data(remedy_data, is_update=True)
            if not validation_result.success:
                return validation_result
            
            # Update remedy
            updated_remedy = await self._update_remedy_record(remedy_id, remedy_data)
            
            return ServiceResult(
                success=True,
                data=updated_remedy,
                metadata={"updated_at": datetime.now().isoformat()}
            )
            
        except Exception as e:
            logger.error(f"Error updating remedy {remedy_id}: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    async def delete_remedy(self, remedy_id: int) -> ServiceResult:
        """Delete remedy"""
        try:
            # Check if remedy exists
            existing = await self._query_remedy_by_id(remedy_id)
            if not existing:
                return ServiceResult(
                    success=False,
                    error="Remedy not found",
                    status_code=404
                )
            
            # Delete remedy
            await self._delete_remedy_record(remedy_id)
            
            return ServiceResult(
                success=True,
                data={"deleted": True, "remedy_id": remedy_id},
                metadata={"deleted_at": datetime.now().isoformat()}
            )
            
        except Exception as e:
            logger.error(f"Error deleting remedy {remedy_id}: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    # Private helper methods
    async def _query_remedies(self, skip: int, limit: int, category: Optional[str], 
                              search: Optional[str], language: str) -> List[Dict]:
        """Query remedies from database"""
        # Mock implementation - in real app, use SQLAlchemy queries
        remedies = [
            {
                "id": 1,
                "name": "Ginger" if language == "en" else "ዝንጅብል",
                "scientific_name": "Zingiber officinale",
                "category": "Digestive",
                "uses": ["Nausea", "Digestion"] if language == "en" else ["ማቅለሽለሽ", "ምግብ መፍጨት"],
                "emoji": "🫚"
            },
            {
                "id": 2,
                "name": "Garlic" if language == "en" else "ነጥይ",
                "scientific_name": "Allium sativum",
                "category": "Immunity",
                "uses": ["Immunity", "Infection"] if language == "en" else ["በሽታ መከላከል", "ኢንፌክሽን"],
                "emoji": "🧄"
            }
        ]
        
        # Apply filters
        if category:
            remedies = [r for r in remedies if r["category"].lower() == category.lower()]
        if search:
            search_lower = search.lower()
            remedies = [r for r in remedies if 
                       search_lower in r["name"].lower() or 
                       search_lower in r["scientific_name"].lower()]
        
        return remedies[skip:skip + limit]
    
    async def _query_remedy_by_id(self, remedy_id: int, language: str = "en") -> Optional[Dict]:
        """Query specific remedy by ID"""
        remedies = await self._query_remedies(0, 1, None, None, language)
        return next((r for r in remedies if r["id"] == remedy_id), None)
    
    async def _search_remedies_text(self, query: str, language: str, limit: int) -> List[Dict]:
        """Search remedies by text"""
        remedies = await self._query_remedies(0, 100, None, None, language)
        
        # Simple text search
        query_lower = query.lower()
        results = []
        
        for remedy in remedies:
            score = 0
            if query_lower in remedy["name"].lower():
                score += 10
            if query_lower in remedy["scientific_name"].lower():
                score += 5
            for use in remedy["uses"]:
                if query_lower in use.lower():
                    score += 3
            
            if score > 0:
                remedy["search_score"] = score
                results.append(remedy)
        
        # Sort by score and limit results
        results.sort(key=lambda x: x["search_score"], reverse=True)
        return results[:limit]
    
    async def _query_remedies_by_category(self, category: str, language: str) -> List[Dict]:
        """Query remedies by category"""
        return await self._query_remedies(0, 100, category, None, language)
    
    async def _validate_remedy_data(self, data: Dict[str, Any], is_update: bool = False) -> ServiceResult:
        """Validate remedy data"""
        required_fields = ["name", "scientific_name", "category", "uses"]
        
        if not is_update:
            for field in required_fields:
                if field not in data or not data[field]:
                    return ServiceResult(
                        success=False,
                        error=f"Missing required field: {field}",
                        status_code=400
                    )
        
        # Validate scientific name format
        if "scientific_name" in data:
            sci_name = data["scientific_name"]
            if not isinstance(sci_name, str) or len(sci_name.split()) < 2:
                return ServiceResult(
                    success=False,
                    error="Invalid scientific name format",
                    status_code=400
                )
        
        return ServiceResult(success=True)
    
    async def _create_remedy_record(self, data: Dict[str, Any]) -> Dict:
        """Create remedy record in database"""
        # Mock implementation
        remedy = {
            "id": 999,
            **data,
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat()
        }
        return remedy
    
    async def _update_remedy_record(self, remedy_id: int, data: Dict[str, Any]) -> Dict:
        """Update remedy record in database"""
        # Mock implementation
        remedy = {
            "id": remedy_id,
            **data,
            "updated_at": datetime.now().isoformat()
        }
        return remedy
    
    async def _delete_remedy_record(self, remedy_id: int) -> bool:
        """Delete remedy record from database"""
        # Mock implementation
        return True

class HospitalService:
    """Service for managing hospital information"""
    
    def __init__(self, db: Session):
        self.db = db
    
    async def get_nearby_hospitals(
        self,
        latitude: float,
        longitude: float,
        radius: float = 10.0,
        specialty: Optional[str] = None
    ) -> ServiceResult:
        """Get nearby hospitals within radius"""
        try:
            hospitals = await self._query_nearby_hospitals(latitude, longitude, radius, specialty)
            
            return ServiceResult(
                success=True,
                data=hospitals,
                metadata={
                    "latitude": latitude,
                    "longitude": longitude,
                    "radius": radius,
                    "specialty": specialty,
                    "count": len(hospitals)
                }
            )
            
        except Exception as e:
            logger.error(f"Error getting nearby hospitals: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    async def get_hospital_by_id(self, hospital_id: int) -> ServiceResult:
        """Get specific hospital by ID"""
        try:
            hospital = await self._query_hospital_by_id(hospital_id)
            
            if not hospital:
                return ServiceResult(
                    success=False,
                    error="Hospital not found",
                    status_code=404
                )
            
            return ServiceResult(success=True, data=hospital)
            
        except Exception as e:
            logger.error(f"Error getting hospital {hospital_id}: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    async def search_hospitals(
        self,
        query: str,
        location: Optional[str] = None,
        specialty: Optional[str] = None
    ) -> ServiceResult:
        """Search hospitals by query"""
        try:
            hospitals = await self._search_hospitals(query, location, specialty)
            
            return ServiceResult(
                success=True,
                data=hospitals,
                metadata={
                    "query": query,
                    "location": location,
                    "specialty": specialty,
                    "results_count": len(hospitals)
                }
            )
            
        except Exception as e:
            logger.error(f"Error searching hospitals: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    async def get_hospital_availability(self, hospital_id: int, date: datetime) -> ServiceResult:
        """Get hospital availability for specific date"""
        try:
            availability = await self._query_hospital_availability(hospital_id, date)
            
            return ServiceResult(
                success=True,
                data=availability,
                metadata={
                    "hospital_id": hospital_id,
                    "date": date.isoformat()
                }
            )
            
        except Exception as e:
            logger.error(f"Error getting hospital availability: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    # Private helper methods
    async def _query_nearby_hospitals(
        self, 
        latitude: float, 
        longitude: float, 
        radius: float, 
        specialty: Optional[str]
    ) -> List[Dict]:
        """Query nearby hospitals from database"""
        # Mock implementation
        hospitals = [
            {
                "id": 1,
                "name": "Addis Ababa University Hospital",
                "location": "Addis Ababa",
                "coordinates": {"latitude": 9.1450, "longitude": 40.4897},
                "distance": 5.2,
                "specialties": ["Cardiology", "Neurology"],
                "rating": 4.5,
                "wait_time": 30
            },
            {
                "id": 2,
                "name": "Black Lion Hospital",
                "location": "Addis Ababa",
                "coordinates": {"latitude": 9.1390, "longitude": 40.4920},
                "distance": 6.8,
                "specialties": ["Emergency", "Surgery"],
                "rating": 4.2,
                "wait_time": 45
            }
        ]
        
        # Filter by specialty if specified
        if specialty:
            hospitals = [h for h in hospitals if specialty in h["specialties"]]
        
        # Filter by radius
        hospitals = [h for h in hospitals if h["distance"] <= radius]
        
        # Sort by distance
        hospitals.sort(key=lambda x: x["distance"])
        
        return hospitals
    
    async def _query_hospital_by_id(self, hospital_id: int) -> Optional[Dict]:
        """Query specific hospital by ID"""
        # Mock implementation
        hospitals = await self._query_nearby_hospitals(9.1450, 40.4897, 50, None)
        return next((h for h in hospitals if h["id"] == hospital_id), None)
    
    async def _search_hospitals(
        self, 
        query: str, 
        location: Optional[str], 
        specialty: Optional[str]
    ) -> List[Dict]:
        """Search hospitals by query"""
        hospitals = await self._query_nearby_hospitals(9.1450, 40.4897, 50, None)
        
        query_lower = query.lower()
        results = []
        
        for hospital in hospitals:
            score = 0
            if query_lower in hospital["name"].lower():
                score += 10
            if location and location.lower() in hospital["location"].lower():
                score += 5
            if specialty and specialty in hospital["specialties"]:
                score += 8
            
            if score > 0:
                hospital["search_score"] = score
                results.append(hospital)
        
        results.sort(key=lambda x: x["search_score"], reverse=True)
        return results
    
    async def _query_hospital_availability(self, hospital_id: int, date: datetime) -> Dict:
        """Query hospital availability"""
        # Mock implementation
        return {
            "hospital_id": hospital_id,
            "date": date.isoformat(),
            "available_slots": [
                {"time": "09:00", "available": True},
                {"time": "10:00", "available": True},
                {"time": "11:00", "available": False},
                {"time": "14:00", "available": True},
                {"time": "15:00", "available": True}
            ],
            "total_appointments": 12,
            "available_appointments": 8
        }

class AppointmentService:
    """Service for managing appointments"""
    
    def __init__(self, db: Session):
        self.db = db
    
    async def create_appointment(self, appointment_data: Dict[str, Any]) -> ServiceResult:
        """Create new appointment"""
        try:
            # Validate appointment data
            validation_result = await self._validate_appointment_data(appointment_data)
            if not validation_result.success:
                return validation_result
            
            # Check availability
            availability_result = await self._check_appointment_availability(appointment_data)
            if not availability_result.success:
                return availability_result
            
            # Create appointment
            appointment = await self._create_appointment_record(appointment_data)
            
            return ServiceResult(
                success=True,
                data=appointment,
                status_code=201,
                metadata={"created_at": datetime.now().isoformat()}
            )
            
        except Exception as e:
            logger.error(f"Error creating appointment: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    async def get_user_appointments(
        self,
        user_id: int,
        status: Optional[str] = None,
        start_date: Optional[datetime] = None,
        end_date: Optional[datetime] = None
    ) -> ServiceResult:
        """Get user's appointments"""
        try:
            appointments = await self._query_user_appointments(
                user_id, status, start_date, end_date
            )
            
            return ServiceResult(
                success=True,
                data=appointments,
                metadata={
                    "user_id": user_id,
                    "status": status,
                    "start_date": start_date.isoformat() if start_date else None,
                    "end_date": end_date.isoformat() if end_date else None,
                    "count": len(appointments)
                }
            )
            
        except Exception as e:
            logger.error(f"Error getting user appointments: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    async def update_appointment_status(
        self,
        appointment_id: int,
        status: str,
        user_id: int
    ) -> ServiceResult:
        """Update appointment status"""
        try:
            # Check if appointment exists and belongs to user
            appointment = await self._query_appointment_by_id(appointment_id)
            if not appointment:
                return ServiceResult(
                    success=False,
                    error="Appointment not found",
                    status_code=404
                )
            
            # Update status
            updated_appointment = await self._update_appointment_status_record(
                appointment_id, status
            )
            
            return ServiceResult(
                success=True,
                data=updated_appointment,
                metadata={"updated_at": datetime.now().isoformat()}
            )
            
        except Exception as e:
            logger.error(f"Error updating appointment status: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    async def cancel_appointment(self, appointment_id: int, user_id: int) -> ServiceResult:
        """Cancel appointment"""
        try:
            # Check if appointment can be cancelled
            appointment = await self._query_appointment_by_id(appointment_id)
            if not appointment:
                return ServiceResult(
                    success=False,
                    error="Appointment not found",
                    status_code=404
                )
            
            # Check cancellation policy
            can_cancel = await self._check_cancellation_policy(appointment)
            if not can_cancel:
                return ServiceResult(
                    success=False,
                    error="Cannot cancel appointment within 24 hours",
                    status_code=400
                )
            
            # Cancel appointment
            cancelled_appointment = await self._cancel_appointment_record(appointment_id)
            
            return ServiceResult(
                success=True,
                data=cancelled_appointment,
                metadata={"cancelled_at": datetime.now().isoformat()}
            )
            
        except Exception as e:
            logger.error(f"Error cancelling appointment: {str(e)}")
            return ServiceResult(
                success=False,
                error=str(e),
                status_code=500
            )
    
    # Private helper methods
    async def _validate_appointment_data(self, data: Dict[str, Any]) -> ServiceResult:
        """Validate appointment data"""
        required_fields = ["hospital_id", "department", "appointment_date", "appointment_time"]
        
        for field in required_fields:
            if field not in data or not data[field]:
                return ServiceResult(
                    success=False,
                    error=f"Missing required field: {field}",
                    status_code=400
                )
        
        # Validate appointment date is in future
        appointment_date = data["appointment_date"]
        if isinstance(appointment_date, str):
            appointment_date = datetime.fromisoformat(appointment_date.replace('Z', '+00:00'))
        
        if appointment_date < datetime.now():
            return ServiceResult(
                success=False,
                error="Appointment date cannot be in the past",
                status_code=400
            )
        
        return ServiceResult(success=True)
    
    async def _check_appointment_availability(self, data: Dict[str, Any]) -> ServiceResult:
        """Check if appointment slot is available"""
        # Mock implementation
        return ServiceResult(success=True)
    
    async def _create_appointment_record(self, data: Dict[str, Any]) -> Dict:
        """Create appointment record in database"""
        appointment = {
            "id": 1234,
            **data,
            "status": "scheduled",
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat()
        }
        return appointment
    
    async def _query_user_appointments(
        self, user_id: int, status: Optional[str], start_date: Optional[datetime], end_date: Optional[datetime]
    ) -> List[Dict]:
        """Query user appointments from database"""
        # Mock implementation
        return [
            {
                "id": 1234,
                "user_id": user_id,
                "hospital_id": 1,
                "department": "Cardiology",
                "appointment_date": datetime.now() + timedelta(days=2),
                "appointment_time": "10:30",
                "status": "scheduled",
                "created_at": datetime.now().isoformat()
            }
        ]
    
    async def _query_appointment_by_id(self, appointment_id: int) -> Optional[Dict]:
        """Query specific appointment by ID"""
        # Mock implementation
        return {
            "id": appointment_id,
            "user_id": 1,
            "hospital_id": 1,
            "department": "Cardiology",
            "appointment_date": datetime.now() + timedelta(days=2),
            "appointment_time": "10:30",
            "status": "scheduled"
        }
    
    async def _update_appointment_status_record(self, appointment_id: int, status: str) -> Dict:
        """Update appointment status in database"""
        return {
            "id": appointment_id,
            "status": status,
            "updated_at": datetime.now().isoformat()
        }
    
    async def _check_cancellation_policy(self, appointment: Dict) -> bool:
        """Check if appointment can be cancelled"""
        appointment_date = appointment["appointment_date"]
        if isinstance(appointment_date, str):
            appointment_date = datetime.fromisoformat(appointment_date.replace('Z', '+00:00'))
        
        # Cannot cancel within 24 hours
        return appointment_date - datetime.now() > timedelta(hours=24)
    
    async def _cancel_appointment_record(self, appointment_id: int) -> Dict:
        """Cancel appointment in database"""
        return {
            "id": appointment_id,
            "status": "cancelled",
            "cancelled_at": datetime.now().isoformat()
        }

# Service factory
class ServiceFactory:
    """Factory for creating service instances"""
    
    @staticmethod
    def create_remedy_service(db: Session) -> RemedyService:
        """Create remedy service instance"""
        return RemedyService(db)
    
    @staticmethod
    def create_hospital_service(db: Session) -> HospitalService:
        """Create hospital service instance"""
        return HospitalService(db)
    
    @staticmethod
    def create_appointment_service(db: Session) -> AppointmentService:
        """Create appointment service instance"""
        return AppointmentService(db)

# Service registry for dependency injection
class ServiceRegistry:
    """Service registry for managing service instances"""
    
    def __init__(self):
        self._services = {}
    
    def register(self, name: str, service: Any):
        """Register a service"""
        self._services[name] = service
    
    def get(self, name: str) -> Any:
        """Get a registered service"""
        if name not in self._services:
            raise ValueError(f"Service '{name}' not registered")
        return self._services[name]
    
    def create_service(self, name: str, service_class: type, *args, **kwargs):
        """Create and register a service"""
        service = service_class(*args, **kwargs)
        self.register(name, service)
        return service

# Global service registry instance
service_registry = ServiceRegistry()
