from dataclasses import dataclass
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum


class RemedyCategory(Enum):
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


class DifficultyLevel(Enum):
    """Quiz difficulty levels"""
    BEGINNER = "Beginner"
    INTERMEDIATE = "Intermediate"
    ADVANCED = "Advanced"


@dataclass
class Remedy:
    """Traditional Ethiopian remedy model"""
    name: str
    amharic: str
    scientific_name: str
    uses: List[str]
    uses_amharic: List[str]
    preparation: str
    preparation_amharic: str
    category: RemedyCategory
    category_amharic: str
    emoji: str
    image_url: str
    detailed_info: str
    detailed_info_amharic: str
    history: str
    history_amharic: str
    scientific_benefits: List[str]
    dosage: str
    dosage_amharic: str
    warnings: List[str]
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert remedy to dictionary"""
        return {
            'name': self.name,
            'amharic': self.amharic,
            'scientific_name': self.scientific_name,
            'uses': self.uses,
            'uses_amharic': self.uses_amharic,
            'preparation': self.preparation,
            'preparation_amharic': self.preparation_amharic,
            'category': self.category.value,
            'category_amharic': self.category_amharic,
            'emoji': self.emoji,
            'image_url': self.image_url,
            'detailed_info': self.detailed_info,
            'detailed_info_amharic': self.detailed_info_amharic,
            'history': self.history,
            'history_amharic': self.history_amharic,
            'scientific_benefits': self.scientific_benefits,
            'dosage': self.dosage,
            'dosage_amharic': self.dosage_amharic,
            'warnings': self.warnings
        }


@dataclass
class Hospital:
    """Hospital model for Ethiopian healthcare facilities"""
    id: int
    name: str
    name_amharic: str
    location: str
    phone: str
    email: Optional[str]
    website: Optional[str]
    hospital_type: str  # government, private, ngo
    rating: float
    availability: Dict[str, Any]
    specialties: List[str]
    distance: Optional[float]
    wait_time: Optional[int]
    image_url: str
    coordinates: Optional[Dict[str, float]]
    services: List[str]
    emergency_services: bool
    operating_hours: Dict[str, str]
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert hospital to dictionary"""
        return {
            'id': self.id,
            'name': self.name,
            'name_amharic': self.name_amharic,
            'location': self.location,
            'phone': self.phone,
            'email': self.email,
            'website': self.website,
            'hospital_type': self.hospital_type,
            'rating': self.rating,
            'availability': self.availability,
            'specialties': self.specialties,
            'distance': self.distance,
            'wait_time': self.wait_time,
            'image_url': self.image_url,
            'coordinates': self.coordinates,
            'services': self.services,
            'emergency_services': self.emergency_services,
            'operating_hours': self.operating_hours
        }


@dataclass
class EducationalVideo:
    """Educational video model"""
    id: int
    title: str
    description: str
    duration: str
    category: str
    thumbnail_url: str
    video_id: str
    speaker: str
    topic: str
    upload_date: datetime
    views: int
    language: str
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert video to dictionary"""
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'duration': self.duration,
            'category': self.category,
            'thumbnail_url': self.thumbnail_url,
            'video_id': self.video_id,
            'speaker': self.speaker,
            'topic': self.topic,
            'upload_date': self.upload_date.isoformat(),
            'views': self.views,
            'language': self.language
        }


@dataclass
class Quiz:
    """Quiz model for health education"""
    id: int
    title: str
    description: str
    questions_count: int
    difficulty: DifficultyLevel
    category: str
    time_limit: str
    passing_score: int
    questions: List['QuizQuestion']
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert quiz to dictionary"""
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'questions_count': self.questions_count,
            'difficulty': self.difficulty.value,
            'category': self.category,
            'time_limit': self.time_limit,
            'passing_score': self.passing_score,
            'questions': [q.to_dict() for q in self.questions]
        }


@dataclass
class QuizQuestion:
    """Individual quiz question model"""
    id: int
    question_text: str
    question_text_amharic: str
    options: List[str]
    options_amharic: List[str]
    correct_answer: int
    explanation: str
    explanation_amharic: str
    difficulty: DifficultyLevel
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert question to dictionary"""
        return {
            'id': self.id,
            'question_text': self.question_text,
            'question_text_amharic': self.question_text_amharic,
            'options': self.options,
            'options_amharic': self.options_amharic,
            'correct_answer': self.correct_answer,
            'explanation': self.explanation,
            'explanation_amharic': self.explanation_amharic,
            'difficulty': self.difficulty.value
        }


@dataclass
class User:
    """User model for the platform"""
    id: int
    username: str
    email: str
    full_name: str
    full_name_amharic: Optional[str]
    phone: Optional[str]
    date_of_birth: Optional[datetime]
    gender: Optional[str]
    location: Optional[str]
    profile_image_url: Optional[str]
    preferences: Dict[str, Any]
    created_at: datetime
    last_login: Optional[datetime]
    is_active: bool
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert user to dictionary"""
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'full_name': self.full_name,
            'full_name_amharic': self.full_name_amharic,
            'phone': self.phone,
            'date_of_birth': self.date_of_birth.isoformat() if self.date_of_birth else None,
            'gender': self.gender,
            'location': self.location,
            'profile_image_url': self.profile_image_url,
            'preferences': self.preferences,
            'created_at': self.created_at.isoformat(),
            'last_login': self.last_login.isoformat() if self.last_login else None,
            'is_active': self.is_active
        }


@dataclass
class Symptom:
    """Symptom model for symptom checker"""
    id: int
    name: str
    name_amharic: str
    description: str
    description_amharic: str
    category: str
    severity_levels: List[str]
    related_remedies: List[str]
    related_conditions: List[str]
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert symptom to dictionary"""
        return {
            'id': self.id,
            'name': self.name,
            'name_amharic': self.name_amharic,
            'description': self.description,
            'description_amharic': self.description_amharic,
            'category': self.category,
            'severity_levels': self.severity_levels,
            'related_remedies': self.related_remedies,
            'related_conditions': self.related_conditions
        }


@dataclass
class Appointment:
    """Appointment model for hospital bookings"""
    id: int
    user_id: int
    hospital_id: int
    department: str
    doctor_name: Optional[str]
    appointment_date: datetime
    appointment_time: str
    duration: int
    status: str  # scheduled, completed, cancelled
    notes: Optional[str]
    created_at: datetime
    updated_at: datetime
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert appointment to dictionary"""
        return {
            'id': self.id,
            'user_id': self.user_id,
            'hospital_id': self.hospital_id,
            'department': self.department,
            'doctor_name': self.doctor_name,
            'appointment_date': self.appointment_date.isoformat(),
            'appointment_time': self.appointment_time,
            'duration': self.duration,
            'status': self.status,
            'notes': self.notes,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }


@dataclass
class NutritionGuide:
    """Nutrition guide model"""
    id: int
    title: str
    title_amharic: str
    description: str
    description_amharic: str
    food_category: str
    nutritional_info: Dict[str, Any]
    health_benefits: List[str]
    health_benefits_amharic: List[str]
    preparation_methods: List[str]
    preparation_methods_amharic: List[str]
    seasonal_availability: List[str]
    image_url: str
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert nutrition guide to dictionary"""
        return {
            'id': self.id,
            'title': self.title,
            'title_amharic': self.title_amharic,
            'description': self.description,
            'description_amharic': self.description_amharic,
            'food_category': self.food_category,
            'nutritional_info': self.nutritional_info,
            'health_benefits': self.health_benefits,
            'health_benefits_amharic': self.health_benefits_amharic,
            'preparation_methods': self.preparation_methods,
            'preparation_methods_amharic': self.preparation_methods_amharic,
            'seasonal_availability': self.seasonal_availability,
            'image_url': self.image_url
        }
