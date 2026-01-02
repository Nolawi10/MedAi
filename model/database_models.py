"""
Database models for Med-Ethio-AI platform
SQLAlchemy ORM models for Ethiopian healthcare platform
"""

from sqlalchemy import Column, Integer, String, Text, DateTime, Float, Boolean, ForeignKey, JSON, Table
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from datetime import datetime
from typing import List, Optional

Base = declarative_base()


# Association table for many-to-many relationship between remedies and symptoms
remedy_symptoms = Table(
    'remedy_symptoms',
    Base.metadata,
    Column('remedy_id', Integer, ForeignKey('remedies.id'), primary_key=True),
    Column('symptom_id', Integer, ForeignKey('symptoms.id'), primary_key=True)
)

# Association table for hospital specialties
hospital_specialties = Table(
    'hospital_specialties',
    Base.metadata,
    Column('hospital_id', Integer, ForeignKey('hospitals.id'), primary_key=True),
    Column('specialty_id', Integer, ForeignKey('specialties.id'), primary_key=True)
)


class Remedy(Base):
    """SQLAlchemy model for traditional remedies"""
    __tablename__ = 'remedies'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False, index=True)
    amharic = Column(String(200), nullable=False)
    scientific_name = Column(String(200), nullable=False, unique=True)
    uses = Column(JSON, nullable=False)  # List of strings
    uses_amharic = Column(JSON, nullable=False)  # List of strings
    preparation = Column(Text, nullable=False)
    preparation_amharic = Column(Text, nullable=False)
    category = Column(String(50), nullable=False, index=True)
    category_amharic = Column(String(100), nullable=False)
    emoji = Column(String(10), nullable=False)
    image_url = Column(String(500), nullable=False)
    detailed_info = Column(Text, nullable=False)
    detailed_info_amharic = Column(Text, nullable=False)
    history = Column(Text, nullable=False)
    history_amharic = Column(Text, nullable=False)
    scientific_benefits = Column(JSON, nullable=False)  # List of strings
    dosage = Column(String(500), nullable=False)
    dosage_amharic = Column(String(500), nullable=False)
    warnings = Column(JSON, nullable=False)  # List of strings
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())

    # Relationships
    symptoms = relationship("Symptom", secondary=remedy_symptoms, back_populates="remedies")

    def __repr__(self):
        return f"<Remedy(name='{self.name}', scientific_name='{self.scientific_name}')>"


class Hospital(Base):
    """SQLAlchemy model for hospitals"""
    __tablename__ = 'hospitals'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False, index=True)
    name_amharic = Column(String(200), nullable=False)
    location = Column(String(300), nullable=False)
    phone = Column(String(20), nullable=False)
    email = Column(String(100), nullable=True)
    website = Column(String(500), nullable=True)
    hospital_type = Column(String(20), nullable=False, index=True)  # government, private, ngo
    rating = Column(Float, nullable=False, default=0.0)
    availability = Column(JSON, nullable=True)  # Dict with availability info
    specialties = Column(JSON, nullable=True)  # List of specialty names
    distance = Column(Float, nullable=True)
    wait_time = Column(Integer, nullable=True)  # in minutes
    image_url = Column(String(500), nullable=False)
    coordinates = Column(JSON, nullable=True)  # {'latitude': float, 'longitude': float}
    services = Column(JSON, nullable=True)  # List of services
    emergency_services = Column(Boolean, default=True)
    operating_hours = Column(JSON, nullable=True)  # Dict with operating hours
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())

    # Relationships
    appointments = relationship("Appointment", back_populates="hospital")
    specialty_objects = relationship("Specialty", secondary=hospital_specialties, back_populates="hospitals")

    def __repr__(self):
        return f"<Hospital(name='{self.name}', type='{self.hospital_type}')>"


class Specialty(Base):
    """SQLAlchemy model for hospital specialties"""
    __tablename__ = 'specialties'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, unique=True)
    name_amharic = Column(String(100), nullable=False)
    description = Column(Text, nullable=True)
    created_at = Column(DateTime, default=func.now())

    # Relationships
    hospitals = relationship("Hospital", secondary=hospital_specialties, back_populates="specialty_objects")

    def __repr__(self):
        return f"<Specialty(name='{self.name}')>"


class User(Base):
    """SQLAlchemy model for users"""
    __tablename__ = 'users'

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), nullable=False, unique=True, index=True)
    email = Column(String(100), nullable=False, unique=True, index=True)
    password_hash = Column(String(255), nullable=False)
    full_name = Column(String(100), nullable=False)
    full_name_amharic = Column(String(100), nullable=True)
    phone = Column(String(20), nullable=True)
    date_of_birth = Column(DateTime, nullable=True)
    gender = Column(String(20), nullable=True)
    location = Column(String(200), nullable=True)
    profile_image_url = Column(String(500), nullable=True)
    preferences = Column(JSON, nullable=True)  # Dict with user preferences
    is_active = Column(Boolean, default=True)
    is_verified = Column(Boolean, default=False)
    last_login = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())

    # Relationships
    appointments = relationship("Appointment", back_populates="user")
    quiz_attempts = relationship("QuizAttempt", back_populates="user")

    def __repr__(self):
        return f"<User(username='{self.username}', email='{self.email}')>"


class Symptom(Base):
    """SQLAlchemy model for symptoms"""
    __tablename__ = 'symptoms'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, index=True)
    name_amharic = Column(String(100), nullable=False)
    description = Column(Text, nullable=False)
    description_amharic = Column(Text, nullable=False)
    category = Column(String(100), nullable=False, index=True)
    severity_levels = Column(JSON, nullable=False)  # List of severity levels
    related_remedies = Column(JSON, nullable=True)  # List of remedy names
    related_conditions = Column(JSON, nullable=True)  # List of condition names
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())

    # Relationships
    remedies = relationship("Remedy", secondary=remedy_symptoms, back_populates="symptoms")

    def __repr__(self):
        return f"<Symptom(name='{self.name}', category='{self.category}')>"


class EducationalVideo(Base):
    """SQLAlchemy model for educational videos"""
    __tablename__ = 'educational_videos'

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False, index=True)
    description = Column(Text, nullable=False)
    duration = Column(String(10), nullable=False)  # Format: "MM:SS"
    category = Column(String(100), nullable=False, index=True)
    thumbnail_url = Column(String(500), nullable=False)
    video_id = Column(String(50), nullable=False, unique=True)  # YouTube video ID
    speaker = Column(String(100), nullable=False)
    topic = Column(String(100), nullable=False)
    views = Column(Integer, default=0)
    language = Column(String(10), default="en")
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())

    def __repr__(self):
        return f"<EducationalVideo(title='{self.title}', speaker='{self.speaker}')>"


class Quiz(Base):
    """SQLAlchemy model for quizzes"""
    __tablename__ = 'quizzes'

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False, index=True)
    description = Column(Text, nullable=False)
    questions_count = Column(Integer, nullable=False)
    difficulty = Column(String(20), nullable=False, index=True)
    category = Column(String(100), nullable=False, index=True)
    time_limit = Column(String(20), nullable=False)  # Format: "X minutes"
    passing_score = Column(Integer, nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())

    # Relationships
    questions = relationship("QuizQuestion", back_populates="quiz", cascade="all, delete-orphan")
    attempts = relationship("QuizAttempt", back_populates="quiz")

    def __repr__(self):
        return f"<Quiz(title='{self.title}', difficulty='{self.difficulty}')>"


class QuizQuestion(Base):
    """SQLAlchemy model for quiz questions"""
    __tablename__ = 'quiz_questions'

    id = Column(Integer, primary_key=True, index=True)
    quiz_id = Column(Integer, ForeignKey('quizzes.id'), nullable=False)
    question_text = Column(Text, nullable=False)
    question_text_amharic = Column(Text, nullable=False)
    options = Column(JSON, nullable=False)  # List of options
    options_amharic = Column(JSON, nullable=False)  # List of Amharic options
    correct_answer = Column(Integer, nullable=False)  # Index of correct answer
    explanation = Column(Text, nullable=False)
    explanation_amharic = Column(Text, nullable=False)
    difficulty = Column(String(20), nullable=False)
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())

    # Relationships
    quiz = relationship("Quiz", back_populates="questions")

    def __repr__(self):
        return f"<QuizQuestion(id={self.id}, quiz_id={self.quiz_id})>"


class QuizAttempt(Base):
    """SQLAlchemy model for quiz attempts"""
    __tablename__ = 'quiz_attempts'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    quiz_id = Column(Integer, ForeignKey('quizzes.id'), nullable=False)
    answers = Column(JSON, nullable=False)  # Dict of question_id -> answer
    score = Column(Integer, nullable=False)
    total_questions = Column(Integer, nullable=False)
    passed = Column(Boolean, nullable=False)
    time_taken = Column(Integer, nullable=False)  # Time taken in seconds
    completed_at = Column(DateTime, default=func.now())

    # Relationships
    user = relationship("User", back_populates="quiz_attempts")
    quiz = relationship("Quiz", back_populates="attempts")

    def __repr__(self):
        return f"<QuizAttempt(user_id={self.user_id}, quiz_id={self.quiz_id}, score={self.score})>"


class Appointment(Base):
    """SQLAlchemy model for appointments"""
    __tablename__ = 'appointments'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    hospital_id = Column(Integer, ForeignKey('hospitals.id'), nullable=False)
    department = Column(String(100), nullable=False)
    doctor_name = Column(String(100), nullable=True)
    appointment_date = Column(DateTime, nullable=False)
    appointment_time = Column(String(10), nullable=False)  # Format: "HH:MM"
    duration = Column(Integer, nullable=False)  # Duration in minutes
    status = Column(String(20), nullable=False, default="scheduled")  # scheduled, completed, cancelled
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())

    # Relationships
    user = relationship("User", back_populates="appointments")
    hospital = relationship("Hospital", back_populates="appointments")

    def __repr__(self):
        return f"<Appointment(id={self.id}, user_id={self.user_id}, status='{self.status}')>"


class NutritionGuide(Base):
    """SQLAlchemy model for nutrition guides"""
    __tablename__ = 'nutrition_guides'

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False, index=True)
    title_amharic = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    description_amharic = Column(Text, nullable=False)
    food_category = Column(String(100), nullable=False, index=True)
    nutritional_info = Column(JSON, nullable=False)  # Dict with nutritional data
    health_benefits = Column(JSON, nullable=False)  # List of benefits
    health_benefits_amharic = Column(JSON, nullable=False)  # List of Amharic benefits
    preparation_methods = Column(JSON, nullable=False)  # List of preparation methods
    preparation_methods_amharic = Column(JSON, nullable=False)  # List of Amharic methods
    seasonal_availability = Column(JSON, nullable=True)  # List of seasons
    image_url = Column(String(500), nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())

    def __repr__(self):
        return f"<NutritionGuide(title='{self.title}', category='{self.food_category}')>"


class EmergencyContact(Base):
    """SQLAlchemy model for emergency contacts"""
    __tablename__ = 'emergency_contacts'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    name_amharic = Column(String(200), nullable=False)
    phone = Column(String(20), nullable=False)
    service_type = Column(String(100), nullable=False, index=True)  # ambulance, police, fire, etc.
    location = Column(String(300), nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())

    def __repr__(self):
        return f"<EmergencyContact(name='{self.name}', service_type='{self.service_type}')>"


class UserSession(Base):
    """SQLAlchemy model for user sessions"""
    __tablename__ = 'user_sessions'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    session_token = Column(String(255), nullable=False, unique=True, index=True)
    ip_address = Column(String(45), nullable=True)  # IPv6 compatible
    user_agent = Column(Text, nullable=True)
    is_active = Column(Boolean, default=True)
    expires_at = Column(DateTime, nullable=False)
    created_at = Column(DateTime, default=func.now())

    def __repr__(self):
        return f"<UserSession(user_id={self.user_id}, expires_at='{self.expires_at}')>"


class AuditLog(Base):
    """SQLAlchemy model for audit logging"""
    __tablename__ = 'audit_logs'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=True)
    action = Column(String(100), nullable=False, index=True)
    resource_type = Column(String(50), nullable=False, index=True)
    resource_id = Column(Integer, nullable=True)
    old_values = Column(JSON, nullable=True)
    new_values = Column(JSON, nullable=True)
    ip_address = Column(String(45), nullable=True)
    user_agent = Column(Text, nullable=True)
    created_at = Column(DateTime, default=func.now())

    def __repr__(self):
        return f"<AuditLog(action='{self.action}', resource_type='{self.resource_type}')>"
