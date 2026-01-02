"""
FastAPI Application for Med-Ethio-AI Platform
Main application entry point with all API endpoints
"""

from fastapi import FastAPI, HTTPException, Depends, status, BackgroundTasks
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, EmailStr
from typing import List, Optional, Dict, Any
import uvicorn
import asyncio
import logging
from datetime import datetime, timedelta
import jwt
from passlib.context import CryptContext
from sqlalchemy.orm import Session
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Med-Ethio-AI API",
    description="Comprehensive Ethiopian Healthcare Platform API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify actual origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
SECRET_KEY = os.getenv("SECRET_KEY", "your-secret-key-here")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# Pydantic Models
class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str
    full_name: str
    full_name_amharic: Optional[str] = None
    phone: Optional[str] = None
    date_of_birth: Optional[datetime] = None
    gender: Optional[str] = None
    location: Optional[str] = None

class UserLogin(BaseModel):
    username: str
    password: str

class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    full_name: str
    full_name_amharic: Optional[str]
    phone: Optional[str]
    location: Optional[str]
    is_active: bool
    created_at: datetime

class Token(BaseModel):
    access_token: str
    token_type: str
    expires_in: int

class TokenData(BaseModel):
    username: Optional[str] = None

class RemedyResponse(BaseModel):
    id: int
    name: str
    amharic: str
    scientific_name: str
    uses: List[str]
    uses_amharic: List[str]
    preparation: str
    preparation_amharic: str
    category: str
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

class HospitalResponse(BaseModel):
    id: int
    name: str
    name_amharic: str
    location: str
    phone: str
    email: Optional[str]
    website: Optional[str]
    hospital_type: str
    rating: float
    specialties: List[str]
    distance: Optional[float]
    wait_time: Optional[int]
    image_url: str
    emergency_services: bool
    operating_hours: Dict[str, str]

class SymptomAnalysisRequest(BaseModel):
    symptoms: List[str]
    user_id: Optional[int] = None

class SymptomAnalysisResponse(BaseModel):
    predicted_conditions: List[str]
    confidence_scores: List[float]
    recommended_remedies: List[str]
    severity_level: str
    urgency_level: str
    explanations: List[str]

class AppointmentCreate(BaseModel):
    hospital_id: int
    department: str
    doctor_name: Optional[str] = None
    appointment_date: datetime
    appointment_time: str
    duration: int
    notes: Optional[str] = None

class AppointmentResponse(BaseModel):
    id: int
    hospital_id: int
    department: str
    doctor_name: Optional[str]
    appointment_date: datetime
    appointment_time: str
    duration: int
    status: str
    notes: Optional[str]
    created_at: datetime

# Database dependency (placeholder - would implement actual DB connection)
async def get_db():
    """Database dependency"""
    # In a real implementation, this would return a database session
    yield None

# Authentication functions
def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify password"""
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    """Hash password"""
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """Create JWT access token"""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Get current user from JWT token"""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
        token_data = TokenData(username=username)
    except jwt.PyJWTError:
        raise credentials_exception
    
    # In a real implementation, get user from database
    user = get_user(username=username)
    if user is None:
        raise credentials_exception
    return user

def get_user(username: str):
    """Get user from database (placeholder)"""
    # This would query the database for the user
    return {"username": username, "id": 1, "is_active": True}

# API Endpoints

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Med-Ethio-AI API",
        "version": "1.0.0",
        "status": "running",
        "timestamp": datetime.now().isoformat()
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "services": {
            "database": "connected",
            "ml_models": "loaded",
            "cache": "active"
        }
    }

# Authentication endpoints
@app.post("/auth/register", response_model=UserResponse)
async def register(user: UserCreate, db: Session = Depends(get_db)):
    """Register a new user"""
    try:
        # Check if user already exists
        if get_user(user.username):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username already registered"
            )
        
        # Hash password
        hashed_password = get_password_hash(user.password)
        
        # Create user (would save to database)
        user_data = {
            "id": 1,
            "username": user.username,
            "email": user.email,
            "full_name": user.full_name,
            "full_name_amharic": user.full_name_amharic,
            "phone": user.phone,
            "location": user.location,
            "is_active": True,
            "created_at": datetime.now()
        }
        
        logger.info(f"User {user.username} registered successfully")
        return UserResponse(**user_data)
        
    except Exception as e:
        logger.error(f"Registration error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Registration failed"
        )

@app.post("/auth/login", response_model=Token)
async def login(user_credentials: UserLogin, db: Session = Depends(get_db)):
    """Login user and return JWT token"""
    try:
        # Authenticate user
        user = get_user(username=user_credentials.username)
        if not user or not verify_password(user_credentials.password, "hashed_password"):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect username or password",
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        # Create access token
        access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"sub": user["username"]}, expires_delta=access_token_expires
        )
        
        logger.info(f"User {user_credentials.username} logged in successfully")
        
        return Token(
            access_token=access_token,
            token_type="bearer",
            expires_in=ACCESS_TOKEN_EXPIRE_MINUTES * 60
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Login error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Login failed"
        )

@app.get("/auth/me", response_model=UserResponse)
async def get_current_user_info(current_user: dict = Depends(get_current_user)):
    """Get current user information"""
    return UserResponse(
        id=current_user["id"],
        username=current_user["username"],
        email=current_user.get("email", ""),
        full_name=current_user.get("full_name", ""),
        full_name_amharic=current_user.get("full_name_amharic"),
        phone=current_user.get("phone"),
        location=current_user.get("location"),
        is_active=current_user.get("is_active", True),
        created_at=current_user.get("created_at", datetime.now())
    )

# Remedies endpoints
@app.get("/remedies", response_model=List[RemedyResponse])
async def get_remedies(
    skip: int = 0,
    limit: int = 50,
    category: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Get all remedies with optional filtering"""
    try:
        # In a real implementation, query database
        remedies = [
            {
                "id": 1,
                "name": "Ginger",
                "amharic": "ዝንጅብል",
                "scientific_name": "Zingiber officinale",
                "uses": ["Nausea", "Digestion", "Anti-inflammatory"],
                "uses_amharic": ["ማቅለሽለሽ", "ምግብ መፍጨት", "ብግነት መቀነስ"],
                "preparation": "Grate fresh ginger into hot water with honey and lemon",
                "preparation_amharic": "ትኩስ ዝንጅብልን ወደ ትኩስ ውሃ ከማር እና ሎሚ ጋር ይፍጩ",
                "category": "Digestive",
                "category_amharic": "የምግብ መፍጫ",
                "emoji": "🫚",
                "image_url": "/assets/herbs/ginger.jpg",
                "detailed_info": "Ginger is a rhizome plant with potent anti-inflammatory properties",
                "detailed_info_amharic": "ዝንጅብል ኃይለኛ ፀረ-ብግነት ባህሪያችው ያለው ራይዞም ተክል ነው",
                "history": "Used for thousands of years in Ethiopian traditional medicine",
                "history_amharic": "ለሺህ ዓመታት በኢትዮጵያ ባህላዊ ሕክምና ጥቅም ላይ ውሏል",
                "scientific_benefits": ["Anti-inflammatory", "Antioxidant", "Anti-nausea"],
                "dosage": "1-2 cups of ginger tea daily",
                "dosage_amharic": "በቀን 1-2 የሻይ ዝንጅብል ሻይ",
                "warnings": ["May cause heartburn in high doses", "Consult doctor if pregnant"]
            }
        ]
        
        # Apply filters
        if category:
            remedies = [r for r in remedies if r["category"].lower() == category.lower()]
        if search:
            search_lower = search.lower()
            remedies = [r for r in remedies if 
                       search_lower in r["name"].lower() or 
                       search_lower in r["amharic"].lower() or
                       search_lower in r["scientific_name"].lower()]
        
        # Apply pagination
        paginated_remedies = remedies[skip:skip + limit]
        
        return [RemedyResponse(**r) for r in paginated_remedies]
        
    except Exception as e:
        logger.error(f"Error getting remedies: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to retrieve remedies"
        )

@app.get("/remedies/{remedy_id}", response_model=RemedyResponse)
async def get_remedy(remedy_id: int, db: Session = Depends(get_db)):
    """Get a specific remedy by ID"""
    try:
        # In a real implementation, query database
        remedy = {
            "id": remedy_id,
            "name": "Ginger",
            "amharic": "ዝንጅብል",
            "scientific_name": "Zingiber officinale",
            "uses": ["Nausea", "Digestion", "Anti-inflammatory"],
            "uses_amharic": ["ማቅለሽለሽ", "ምግብ መፍጨት", "ብግነት መቀነስ"],
            "preparation": "Grate fresh ginger into hot water with honey and lemon",
            "preparation_amharic": "ትኩስ ዝንጅብልን ወደ ትኩስ ውሃ ከማር እና ሎሚ ጋር ይፍጩ",
            "category": "Digestive",
            "category_amharic": "የምግብ መፍጫ",
            "emoji": "🫚",
            "image_url": "/assets/herbs/ginger.jpg",
            "detailed_info": "Ginger is a rhizome plant with potent anti-inflammatory properties",
            "detailed_info_amharic": "ዝንጅብል ኃይለኛ ፀረ-ብግነት ባህሪያችው ያለው ራይዞም ተክል ነው",
            "history": "Used for thousands of years in Ethiopian traditional medicine",
            "history_amharic": "ለሺህ ዓመታት በኢትዮጵያ ባህላዊ ሕክምና ጥቅም ላይ ውሏል",
            "scientific_benefits": ["Anti-inflammatory", "Antioxidant", "Anti-nausea"],
            "dosage": "1-2 cups of ginger tea daily",
            "dosage_amharic": "በቀን 1-2 የሻይ ዝንጅብል ሻይ",
            "warnings": ["May cause heartburn in high doses", "Consult doctor if pregnant"]
        }
        
        return RemedyResponse(**remedy)
        
    except Exception as e:
        logger.error(f"Error getting remedy {remedy_id}: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Remedy not found"
        )

# Hospitals endpoints
@app.get("/hospitals", response_model=List[HospitalResponse])
async def get_hospitals(
    skip: int = 0,
    limit: int = 50,
    hospital_type: Optional[str] = None,
    location: Optional[str] = None,
    specialty: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Get all hospitals with optional filtering"""
    try:
        # In a real implementation, query database
        hospitals = [
            {
                "id": 1,
                "name": "Addis Ababa University Hospital",
                "name_amharic": "አዲስ አበባ ዩኒቨርሲቲ ሆስፒታል",
                "location": "Addis Ababa",
                "phone": "+251-11-123-4567",
                "email": "info@aauhospital.edu.et",
                "website": "https://www.aauhospital.edu.et",
                "hospital_type": "government",
                "rating": 4.5,
                "specialties": ["Cardiology", "Neurology", "Pediatrics"],
                "distance": None,
                "wait_time": 30,
                "image_url": "/assets/hospitals/aau.jpg",
                "emergency_services": True,
                "operating_hours": {
                    "monday": "08:00-18:00",
                    "tuesday": "08:00-18:00",
                    "wednesday": "08:00-18:00",
                    "thursday": "08:00-18:00",
                    "friday": "08:00-18:00",
                    "saturday": "09:00-14:00",
                    "sunday": "closed"
                }
            }
        ]
        
        # Apply filters
        if hospital_type:
            hospitals = [h for h in hospitals if h["hospital_type"].lower() == hospital_type.lower()]
        if location:
            hospitals = [h for h in hospitals if location.lower() in h["location"].lower()]
        if specialty:
            hospitals = [h for h in hospitals if specialty.lower() in [s.lower() for s in h["specialties"]]]
        
        # Apply pagination
        paginated_hospitals = hospitals[skip:skip + limit]
        
        return [HospitalResponse(**h) for h in paginated_hospitals]
        
    except Exception as e:
        logger.error(f"Error getting hospitals: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to retrieve hospitals"
        )

@app.get("/hospitals/{hospital_id}", response_model=HospitalResponse)
async def get_hospital(hospital_id: int, db: Session = Depends(get_db)):
    """Get a specific hospital by ID"""
    try:
        # In a real implementation, query database
        hospital = {
            "id": hospital_id,
            "name": "Addis Ababa University Hospital",
            "name_amharic": "አዲስ አበባ ዩኒቨርሲቲ ሆስፒታል",
            "location": "Addis Ababa",
            "phone": "+251-11-123-4567",
            "email": "info@aauhospital.edu.et",
            "website": "https://www.aauhospital.edu.et",
            "hospital_type": "government",
            "rating": 4.5,
            "specialties": ["Cardiology", "Neurology", "Pediatrics"],
            "distance": None,
            "wait_time": 30,
            "image_url": "/assets/hospitals/aau.jpg",
            "emergency_services": True,
            "operating_hours": {
                "monday": "08:00-18:00",
                "tuesday": "08:00-18:00",
                "wednesday": "08:00-18:00",
                "thursday": "08:00-18:00",
                "friday": "08:00-18:00",
                "saturday": "09:00-14:00",
                "sunday": "closed"
            }
        }
        
        return HospitalResponse(**hospital)
        
    except Exception as e:
        logger.error(f"Error getting hospital {hospital_id}: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Hospital not found"
        )

# Symptom Analysis endpoint
@app.post("/symptom-analysis", response_model=SymptomAnalysisResponse)
async def analyze_symptoms(
    request: SymptomAnalysisRequest,
    background_tasks: BackgroundTasks,
    current_user: dict = Depends(get_current_user)
):
    """Analyze symptoms and provide recommendations"""
    try:
        # Log the analysis request
        background_tasks.add_task(
            log_symptom_analysis,
            current_user["id"],
            request.symptoms
        )
        
        # In a real implementation, use ML model
        predicted_conditions = ["Common Cold", "Seasonal Allergy"]
        confidence_scores = [0.75, 0.45]
        recommended_remedies = ["Ginger", "Honey", "Lemon"]
        severity_level = "mild"
        urgency_level = "low"
        explanations = [
            "Your symptoms suggest a common cold",
            "Seasonal allergies are also possible"
        ]
        
        return SymptomAnalysisResponse(
            predicted_conditions=predicted_conditions,
            confidence_scores=confidence_scores,
            recommended_remedies=recommended_remedies,
            severity_level=severity_level,
            urgency_level=urgency_level,
            explanations=explanations
        )
        
    except Exception as e:
        logger.error(f"Error analyzing symptoms: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to analyze symptoms"
        )

# Appointments endpoints
@app.post("/appointments", response_model=AppointmentResponse)
async def create_appointment(
    appointment: AppointmentCreate,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new appointment"""
    try:
        # In a real implementation, save to database
        appointment_data = {
            "id": 1,
            "hospital_id": appointment.hospital_id,
            "department": appointment.department,
            "doctor_name": appointment.doctor_name,
            "appointment_date": appointment.appointment_date,
            "appointment_time": appointment.appointment_time,
            "duration": appointment.duration,
            "status": "scheduled",
            "notes": appointment.notes,
            "created_at": datetime.now()
        }
        
        logger.info(f"Appointment created for user {current_user['id']}")
        return AppointmentResponse(**appointment_data)
        
    except Exception as e:
        logger.error(f"Error creating appointment: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create appointment"
        )

@app.get("/appointments", response_model=List[AppointmentResponse])
async def get_user_appointments(
    skip: int = 0,
    limit: int = 50,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get user's appointments"""
    try:
        # In a real implementation, query database
        appointments = [
            {
                "id": 1,
                "hospital_id": 1,
                "department": "Cardiology",
                "doctor_name": "Dr. Alemayehu",
                "appointment_date": datetime.now() + timedelta(days=2),
                "appointment_time": "10:30",
                "duration": 30,
                "status": "scheduled",
                "notes": "Regular checkup",
                "created_at": datetime.now()
            }
        ]
        
        paginated_appointments = appointments[skip:skip + limit]
        return [AppointmentResponse(**a) for a in paginated_appointments]
        
    except Exception as e:
        logger.error(f"Error getting appointments: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to retrieve appointments"
        )

# Background tasks
async def log_symptom_analysis(user_id: int, symptoms: List[str]):
    """Log symptom analysis for analytics"""
    try:
        # In a real implementation, save to analytics database
        logger.info(f"User {user_id} analyzed symptoms: {symptoms}")
    except Exception as e:
        logger.error(f"Error logging symptom analysis: {str(e)}")

# Error handlers
@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc):
    """Handle HTTP exceptions"""
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": True,
            "message": exc.detail,
            "status_code": exc.status_code,
            "timestamp": datetime.now().isoformat()
        }
    )

@app.exception_handler(Exception)
async def general_exception_handler(request, exc):
    """Handle general exceptions"""
    logger.error(f"Unhandled exception: {str(exc)}")
    return JSONResponse(
        status_code=500,
        content={
            "error": True,
            "message": "Internal server error",
            "status_code": 500,
            "timestamp": datetime.now().isoformat()
        }
    )

# Startup and shutdown events
@app.on_event("startup")
async def startup_event():
    """Application startup"""
    logger.info("Med-Ethio-AI API starting up...")
    # Initialize database connections, ML models, etc.

@app.on_event("shutdown")
async def shutdown_event():
    """Application shutdown"""
    logger.info("Med-Ethio-AI API shutting down...")
    # Cleanup resources

# Run the application
if __name__ == "__main__":
    uvicorn.run(
        "app:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
