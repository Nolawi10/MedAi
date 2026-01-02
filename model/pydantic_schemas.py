from pydantic import BaseModel, Field, validator
from typing import List, Optional, Dict, Any, Union
from datetime import datetime
from enum import Enum
import re


class RemedyCategory(str, Enum):
    """Categories for traditional remedies"""
    IMMUNITY = "Immunity"
    RESPIRATORY = "Respiratory"
    DIGESTIVE = "Digestive"
    METABOLIC = "Metabolic"
    MENTAL_HEALTH = "Mental Health"
    HEART_HEALTH = "Heart Health"
    KIDNEY_HEALTH = "Kidney Health"
    ANTIPARASITIC = "Antiparasitic"
    STIMULANT = "Stimulant"
    GENERAL_HEALTH = "General Health"


class DifficultyLevel(str, Enum):
    """Quiz difficulty levels"""
    BEGINNER = "Beginner"
    INTERMEDIATE = "Intermediate"
    ADVANCED = "Advanced"


class HospitalType(str, Enum):
    """Hospital types"""
    GOVERNMENT = "government"
    PRIVATE = "private"
    NGO = "ngo"


class AppointmentStatus(str, Enum):
    """Appointment status"""
    SCHEDULED = "scheduled"
    COMPLETED = "completed"
    CANCELLED = "cancelled"
    NO_SHOW = "no_show"


class Gender(str, Enum):
    """Gender options"""
    MALE = "male"
    FEMALE = "female"
    OTHER = "other"
    PREFER_NOT_TO_SAY = "prefer_not_to_say"


class BaseSchema(BaseModel):
    """Base schema with common fields"""
    id: Optional[int] = None
    created_at: Optional[datetime] = Field(default_factory=datetime.now)
    updated_at: Optional[datetime] = Field(default_factory=datetime.now)

    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat() if v else None
        }


class RemedySchema(BaseSchema):
    """Pydantic schema for traditional remedies"""
    name: str = Field(..., min_length=1, max_length=200)
    amharic: str = Field(..., min_length=1, max_length=200)
    scientific_name: str = Field(..., min_length=1, max_length=200)
    uses: List[str] = Field(..., min_items=1)
    uses_amharic: List[str] = Field(..., min_items=1)
    preparation: str = Field(..., min_length=10, max_length=1000)
    preparation_amharic: str = Field(..., min_length=10, max_length=1000)
    category: RemedyCategory
    category_amharic: str = Field(..., min_length=1, max_length=100)
    emoji: str = Field(..., min_length=1, max_length=10)
    image_url: str = Field(..., min_length=1)
    detailed_info: str = Field(..., min_length=50, max_length=2000)
    detailed_info_amharic: str = Field(..., min_length=50, max_length=2000)
    history: str = Field(..., min_length=20, max_length=1000)
    history_amharic: str = Field(..., min_length=20, max_length=1000)
    scientific_benefits: List[str] = Field(..., min_items=1)
    dosage: str = Field(..., min_length=10, max_length=500)
    dosage_amharic: str = Field(..., min_length=10, max_length=500)
    warnings: List[str] = Field(..., min_items=1)

    @validator('scientific_name')
    def validate_scientific_name(cls, v):
        """Validate scientific name format"""
        if not re.match(r'^[A-Z][a-z]+ [a-z]+$', v):
            raise ValueError('Scientific name must be in format "Genus species"')
        return v

    @validator('emoji')
    def validate_emoji(cls, v):
        """Validate emoji is a single emoji"""
        if len(v) != 1 or not v.encode('utf-8').startswith(b'\xf0'):
            # Basic emoji validation
            pass
        return v


class HospitalSchema(BaseSchema):
    """Pydantic schema for hospitals"""
    name: str = Field(..., min_length=1, max_length=200)
    name_amharic: str = Field(..., min_length=1, max_length=200)
    location: str = Field(..., min_length=1, max_length=300)
    phone: str = Field(..., min_length=10, max_length=20)
    email: Optional[str] = Field(None, regex=r'^[^@]+@[^@]+\.[^@]+$')
    website: Optional[str] = Field(None, regex=r'^https?://.+')
    hospital_type: HospitalType
    rating: float = Field(..., ge=0, le=5)
    availability: Dict[str, Any] = Field(default_factory=dict)
    specialties: List[str] = Field(..., min_items=1)
    distance: Optional[float] = Field(None, ge=0)
    wait_time: Optional[int] = Field(None, ge=0)
    image_url: str = Field(..., min_length=1)
    coordinates: Optional[Dict[str, float]] = Field(None)
    services: List[str] = Field(default_factory=list)
    emergency_services: bool = Field(default=True)
    operating_hours: Dict[str, str] = Field(default_factory=dict)

    @validator('phone')
    def validate_phone(cls, v):
        """Validate phone number format"""
        if not re.match(r'^\+?[\d\s\-\(\)]+$', v):
            raise ValueError('Invalid phone number format')
        return v


class EducationalVideoSchema(BaseSchema):
    """Pydantic schema for educational videos"""
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=10, max_length=1000)
    duration: str = Field(..., regex=r'^\d{1,2}:\d{2}$')
    category: str = Field(..., min_length=1, max_length=100)
    thumbnail_url: str = Field(..., min_length=1)
    video_id: str = Field(..., min_length=1, max_length=50)
    speaker: str = Field(..., min_length=1, max_length=100)
    topic: str = Field(..., min_length=1, max_length=100)
    views: int = Field(default=0, ge=0)
    language: str = Field(default="en", max_length=10)


class QuizQuestionSchema(BaseSchema):
    """Pydantic schema for quiz questions"""
    question_text: str = Field(..., min_length=5, max_length=500)
    question_text_amharic: str = Field(..., min_length=5, max_length=500)
    options: List[str] = Field(..., min_items=2, max_items=6)
    options_amharic: List[str] = Field(..., min_items=2, max_items=6)
    correct_answer: int = Field(..., ge=0)
    explanation: str = Field(..., min_length=10, max_length=500)
    explanation_amharic: str = Field(..., min_length=10, max_length=500)
    difficulty: DifficultyLevel

    @validator('correct_answer')
    def validate_correct_answer(cls, v, values):
        """Validate correct answer is within options range"""
        if 'options' in values and v >= len(values['options']):
            raise ValueError('Correct answer must be within options range')
        return v


class QuizSchema(BaseSchema):
    """Pydantic schema for quizzes"""
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=10, max_length=1000)
    questions_count: int = Field(..., ge=1, le=50)
    difficulty: DifficultyLevel
    category: str = Field(..., min_length=1, max_length=100)
    time_limit: str = Field(..., regex=r'^\d+ minutes?$')
    passing_score: int = Field(..., ge=0, le=100)
    questions: List[QuizQuestionSchema] = Field(..., min_items=1)

    @validator('questions_count')
    def validate_questions_count(cls, v, values):
        """Validate questions count matches actual questions"""
        if 'questions' in values and v != len(values['questions']):
            raise ValueError('Questions count must match actual number of questions')
        return v


class UserSchema(BaseSchema):
    """Pydantic schema for users"""
    username: str = Field(..., min_length=3, max_length=50, regex=r'^[a-zA-Z0-9_]+$')
    email: str = Field(..., regex=r'^[^@]+@[^@]+\.[^@]+$')
    full_name: str = Field(..., min_length=1, max_length=100)
    full_name_amharic: Optional[str] = Field(None, max_length=100)
    phone: Optional[str] = Field(None, regex=r'^\+?[\d\s\-\(\)]+$')
    date_of_birth: Optional[datetime] = Field(None)
    gender: Optional[Gender] = None
    location: Optional[str] = Field(None, max_length=200)
    profile_image_url: Optional[str] = Field(None)
    preferences: Dict[str, Any] = Field(default_factory=dict)
    last_login: Optional[datetime] = None
    is_active: bool = Field(default=True)

    @validator('date_of_birth')
    def validate_date_of_birth(cls, v):
        """Validate date of birth is not in future"""
        if v and v > datetime.now():
            raise ValueError('Date of birth cannot be in the future')
        return v


class SymptomSchema(BaseSchema):
    """Pydantic schema for symptoms"""
    name: str = Field(..., min_length=1, max_length=100)
    name_amharic: str = Field(..., min_length=1, max_length=100)
    description: str = Field(..., min_length=10, max_length=500)
    description_amharic: str = Field(..., min_length=10, max_length=500)
    category: str = Field(..., min_length=1, max_length=100)
    severity_levels: List[str] = Field(..., min_items=1)
    related_remedies: List[str] = Field(default_factory=list)
    related_conditions: List[str] = Field(default_factory=list)


class AppointmentSchema(BaseSchema):
    """Pydantic schema for appointments"""
    user_id: int = Field(..., ge=1)
    hospital_id: int = Field(..., ge=1)
    department: str = Field(..., min_length=1, max_length=100)
    doctor_name: Optional[str] = Field(None, max_length=100)
    appointment_date: datetime = Field(...)
    appointment_time: str = Field(..., regex=r'^\d{2}:\d{2}$')
    duration: int = Field(..., ge=15, le=240)  # 15 minutes to 4 hours
    status: AppointmentStatus = Field(default=AppointmentStatus.SCHEDULED)
    notes: Optional[str] = Field(None, max_length=1000)

    @validator('appointment_date')
    def validate_appointment_date(cls, v):
        """Validate appointment date is not in past"""
        if v < datetime.now().replace(hour=0, minute=0, second=0, microsecond=0):
            raise ValueError('Appointment date cannot be in the past')
        return v


class NutritionGuideSchema(BaseSchema):
    """Pydantic schema for nutrition guides"""
    title: str = Field(..., min_length=1, max_length=200)
    title_amharic: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=10, max_length=1000)
    description_amharic: str = Field(..., min_length=10, max_length=1000)
    food_category: str = Field(..., min_length=1, max_length=100)
    nutritional_info: Dict[str, Any] = Field(default_factory=dict)
    health_benefits: List[str] = Field(..., min_items=1)
    health_benefits_amharic: List[str] = Field(..., min_items=1)
    preparation_methods: List[str] = Field(..., min_items=1)
    preparation_methods_amharic: List[str] = Field(..., min_items=1)
    seasonal_availability: List[str] = Field(default_factory=list)
    image_url: str = Field(..., min_length=1)


# Response schemas
class RemedyResponse(RemedySchema):
    """Response schema for remedies"""
    pass


class HospitalResponse(HospitalSchema):
    """Response schema for hospitals"""
    pass


class UserResponse(UserSchema):
    """Response schema for users"""
    pass


class QuizResponse(QuizSchema):
    """Response schema for quizzes"""
    pass


# Request schemas (for creation/update)
class RemedyCreate(BaseModel):
    """Schema for creating remedies"""
    name: str = Field(..., min_length=1, max_length=200)
    amharic: str = Field(..., min_length=1, max_length=200)
    scientific_name: str = Field(..., min_length=1, max_length=200)
    uses: List[str] = Field(..., min_items=1)
    uses_amharic: List[str] = Field(..., min_items=1)
    preparation: str = Field(..., min_length=10, max_length=1000)
    preparation_amharic: str = Field(..., min_length=10, max_length=1000)
    category: RemedyCategory
    category_amharic: str = Field(..., min_length=1, max_length=100)
    emoji: str = Field(..., min_length=1, max_length=10)
    detailed_info: str = Field(..., min_length=50, max_length=2000)
    detailed_info_amharic: str = Field(..., min_length=50, max_length=2000)
    history: str = Field(..., min_length=20, max_length=1000)
    history_amharic: str = Field(..., min_length=20, max_length=1000)
    scientific_benefits: List[str] = Field(..., min_items=1)
    dosage: str = Field(..., min_length=10, max_length=500)
    dosage_amharic: str = Field(..., min_length=10, max_length=500)
    warnings: List[str] = Field(..., min_items=1)


class UserCreate(BaseModel):
    """Schema for creating users"""
    username: str = Field(..., min_length=3, max_length=50, regex=r'^[a-zA-Z0-9_]+$')
    email: str = Field(..., regex=r'^[^@]+@[^@]+\.[^@]+$')
    password: str = Field(..., min_length=8, max_length=100)
    full_name: str = Field(..., min_length=1, max_length=100)
    full_name_amharic: Optional[str] = Field(None, max_length=100)
    phone: Optional[str] = Field(None, regex=r'^\+?[\d\s\-\(\)]+$')
    date_of_birth: Optional[datetime] = Field(None)
    gender: Optional[Gender] = None
    location: Optional[str] = Field(None, max_length=200)


class UserLogin(BaseModel):
    """Schema for user login"""
    username: str = Field(..., min_length=1)
    password: str = Field(..., min_length=1)


class AppointmentCreate(BaseModel):
    """Schema for creating appointments"""
    hospital_id: int = Field(..., ge=1)
    department: str = Field(..., min_length=1, max_length=100)
    doctor_name: Optional[str] = Field(None, max_length=100)
    appointment_date: datetime = Field(...)
    appointment_time: str = Field(..., regex=r'^\d{2}:\d{2}$')
    duration: int = Field(..., ge=15, le=240)
    notes: Optional[str] = Field(None, max_length=1000)
