"""
Authentication and Authorization Services
JWT token management, user authentication, and security utilities
"""

import jwt
from datetime import datetime, timedelta
from typing import Optional, Dict, Any
from passlib.context import CryptContext
from fastapi import HTTPException, status, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
import os
import logging
from functools import wraps
import hashlib
import secrets

logger = logging.getLogger(__name__)

# Security configuration
SECRET_KEY = os.getenv("SECRET_KEY", "your-super-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30
REFRESH_TOKEN_EXPIRE_DAYS = 7

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# JWT Bearer
security = HTTPBearer()

class TokenData:
    """Token data model"""
    username: Optional[str] = None
    user_id: Optional[int] = None
    scopes: list = []

class User:
    """User model for authentication"""
    def __init__(self, id: int, username: str, email: str, is_active: bool, roles: list = None):
        self.id = id
        self.username = username
        self.email = email
        self.is_active = is_active
        self.roles = roles or []

class AuthService:
    """Authentication service"""
    
    def __init__(self):
        self.secret_key = SECRET_KEY
        self.algorithm = ALGORITHM
        self.access_token_expire_minutes = ACCESS_TOKEN_EXPIRE_MINUTES
        self.refresh_token_expire_days = REFRESH_TOKEN_EXPIRE_DAYS
    
    def verify_password(self, plain_password: str, hashed_password: str) -> bool:
        """Verify a password against its hash"""
        try:
            return pwd_context.verify(plain_password, hashed_password)
        except Exception as e:
            logger.error(f"Password verification error: {str(e)}")
            return False
    
    def get_password_hash(self, password: str) -> str:
        """Hash a password"""
        try:
            return pwd_context.hash(password)
        except Exception as e:
            logger.error(f"Password hashing error: {str(e)}")
            raise
    
    def create_access_token(
        self, 
        data: Dict[str, Any], 
        expires_delta: Optional[timedelta] = None
    ) -> str:
        """Create JWT access token"""
        to_encode = data.copy()
        
        if expires_delta:
            expire = datetime.utcnow() + expires_delta
        else:
            expire = datetime.utcnow() + timedelta(minutes=self.access_token_expire_minutes)
        
        to_encode.update({
            "exp": expire,
            "iat": datetime.utcnow(),
            "type": "access"
        })
        
        try:
            encoded_jwt = jwt.encode(to_encode, self.secret_key, algorithm=self.algorithm)
            return encoded_jwt
        except Exception as e:
            logger.error(f"Token creation error: {str(e)}")
            raise
    
    def create_refresh_token(
        self, 
        data: Dict[str, Any], 
        expires_delta: Optional[timedelta] = None
    ) -> str:
        """Create JWT refresh token"""
        to_encode = data.copy()
        
        if expires_delta:
            expire = datetime.utcnow() + expires_delta
        else:
            expire = datetime.utcnow() + timedelta(days=self.refresh_token_expire_days)
        
        to_encode.update({
            "exp": expire,
            "iat": datetime.utcnow(),
            "type": "refresh"
        })
        
        try:
            encoded_jwt = jwt.encode(to_encode, self.secret_key, algorithm=self.algorithm)
            return encoded_jwt
        except Exception as e:
            logger.error(f"Refresh token creation error: {str(e)}")
            raise
    
    def verify_token(self, token: str) -> TokenData:
        """Verify and decode JWT token"""
        try:
            payload = jwt.decode(token, self.secret_key, algorithms=[self.algorithm])
            username: str = payload.get("sub")
            user_id: int = payload.get("user_id")
            scopes: list = payload.get("scopes", [])
            token_type: str = payload.get("type", "access")
            
            if username is None:
                raise ValueError("Invalid token: missing username")
            
            if token_type != "access":
                raise ValueError("Invalid token type")
            
            token_data = TokenData(
                username=username,
                user_id=user_id,
                scopes=scopes
            )
            return token_data
            
        except jwt.ExpiredSignatureError:
            raise ValueError("Token has expired")
        except jwt.JWTError as e:
            raise ValueError(f"Invalid token: {str(e)}")
        except Exception as e:
            logger.error(f"Token verification error: {str(e)}")
            raise
    
    def authenticate_user(self, db: Session, username: str, password: str) -> Optional[User]:
        """Authenticate user with username and password"""
        try:
            # In a real implementation, query database
            # user = db.query(UserModel).filter(UserModel.username == username).first()
            # if not user or not self.verify_password(password, user.hashed_password):
            #     return None
            
            # Mock user for demonstration
            if username == "testuser" and password == "testpass":
                return User(
                    id=1,
                    username=username,
                    email="test@example.com",
                    is_active=True,
                    roles=["user"]
                )
            
            return None
            
        except Exception as e:
            logger.error(f"User authentication error: {str(e)}")
            return None
    
    def get_current_user(
        self, 
        credentials: HTTPAuthorizationCredentials = Depends(security),
        db: Session = Depends(get_db)
    ) -> User:
        """Get current authenticated user"""
        credentials_exception = HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
        
        try:
            token = credentials.credentials
            token_data = self.verify_token(token)
            
            # Get user from database
            # user = db.query(UserModel).filter(UserModel.username == token_data.username).first()
            # if user is None:
            #     raise credentials_exception
            
            # Mock user for demonstration
            user = User(
                id=token_data.user_id or 1,
                username=token_data.username,
                email="test@example.com",
                is_active=True,
                roles=["user"]
            )
            
            if not user.is_active:
                raise credentials_exception
            
            return user
            
        except ValueError as e:
            raise credentials_exception
        except Exception as e:
            logger.error(f"Get current user error: {str(e)}")
            raise credentials_exception
    
    def get_current_active_user(
        self, 
        current_user: User = Depends(get_current_user)
    ) -> User:
        """Get current active user"""
        if not current_user.is_active:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Inactive user"
            )
        return current_user
    
    def create_user_session(self, user_id: int, ip_address: str, user_agent: str) -> str:
        """Create user session token"""
        session_data = {
            "user_id": user_id,
            "ip_address": ip_address,
            "user_agent": hashlib.md5(user_agent.encode()).hexdigest(),
            "session_id": secrets.token_urlsafe(32)
        }
        
        # Create session token
        session_token = self.create_access_token(
            data=session_data,
            expires_delta=timedelta(hours=24)
        )
        
        # In a real implementation, save session to database
        logger.info(f"Session created for user {user_id}")
        return session_token
    
    def revoke_token(self, token: str) -> bool:
        """Revoke a token (add to blacklist)"""
        try:
            # In a real implementation, add token to blacklist in database
            payload = jwt.decode(token, self.secret_key, algorithms=[self.algorithm])
            jti = payload.get("jti")
            exp = payload.get("exp")
            
            # Add to blacklist until expiration
            # db.execute(
            #     "INSERT INTO token_blacklist (jti, expires_at) VALUES (?, ?)",
            #     (jti, datetime.fromtimestamp(exp))
            # )
            
            logger.info(f"Token revoked: {jti}")
            return True
            
        except Exception as e:
            logger.error(f"Token revocation error: {str(e)}")
            return False
    
    def is_token_revoked(self, token: str) -> bool:
        """Check if token is revoked"""
        try:
            payload = jwt.decode(token, self.secret_key, algorithms=[self.algorithm])
            jti = payload.get("jti")
            
            # Check if token is in blacklist
            # result = db.execute(
            #     "SELECT 1 FROM token_blacklist WHERE jti = ? AND expires_at > ?",
            #     (jti, datetime.utcnow())
            # )
            # return result.fetchone() is not None
            
            return False  # Mock implementation
            
        except Exception as e:
            logger.error(f"Token revocation check error: {str(e)}")
            return True  # Assume revoked on error

# Role-based access control
class RoleChecker:
    """Role-based access control"""
    
    def __init__(self, allowed_roles: list):
        self.allowed_roles = allowed_roles
    
    def __call__(self, current_user: User = Depends(get_current_active_user)):
        if not any(role in current_user.roles for role in self.allowed_roles):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not enough permissions"
            )
        return current_user

# Permission decorators
def require_roles(*allowed_roles):
    """Decorator to require specific roles"""
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            # Get current user from kwargs or request
            current_user = kwargs.get('current_user')
            if not current_user:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Authentication required"
                )
            
            if not any(role in current_user.roles for role in allowed_roles):
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Insufficient permissions"
                )
            
            return await func(*args, **kwargs)
        return wrapper
    return decorator

def require_permissions(*permissions):
    """Decorator to require specific permissions"""
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            # Get current user from kwargs or request
            current_user = kwargs.get('current_user')
            if not current_user:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Authentication required"
                )
            
            # Check user permissions (would need to implement permission system)
            user_permissions = get_user_permissions(current_user.id)
            
            if not any(perm in user_permissions for perm in permissions):
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Insufficient permissions"
                )
            
            return await func(*args, **kwargs)
        return wrapper
    return decorator

# Utility functions
def get_user_permissions(user_id: int) -> list:
    """Get user permissions from database"""
    # In a real implementation, query database
    # permissions = db.execute(
    #     "SELECT permission FROM user_permissions WHERE user_id = ?",
    #     (user_id,)
    # ).fetchall()
    # return [perm[0] for perm in permissions]
    
    # Mock implementation
    return ["read", "write"]

def hash_api_key(api_key: str) -> str:
    """Hash API key for storage"""
    return hashlib.sha256(api_key.encode()).hexdigest()

def verify_api_key(provided_key: str, stored_hash: str) -> bool:
    """Verify API key against stored hash"""
    return hash_api_key(provided_key) == stored_hash

def generate_reset_token(email: str) -> str:
    """Generate password reset token"""
    data = {
        "email": email,
        "type": "password_reset",
        "timestamp": datetime.utcnow().isoformat()
    }
    
    # Create token with short expiration (1 hour)
    token = jwt.encode(
        data,
        SECRET_KEY,
        algorithm=ALGORITHM,
        expires_in=timedelta(hours=1)
    )
    
    return token

def verify_reset_token(token: str) -> Optional[str]:
    """Verify password reset token"""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        
        if payload.get("type") != "password_reset":
            return None
        
        email = payload.get("email")
        timestamp = payload.get("timestamp")
        
        # Check if token is not too old (1 hour)
        token_time = datetime.fromisoformat(timestamp)
        if datetime.utcnow() - token_time > timedelta(hours=1):
            return None
        
        return email
        
    except Exception:
        return None

# Rate limiting
class RateLimiter:
    """Simple rate limiter for API endpoints"""
    
    def __init__(self):
        self.requests = {}
    
    def is_allowed(self, key: str, limit: int, window: int) -> bool:
        """Check if request is allowed"""
        now = datetime.utcnow()
        
        if key not in self.requests:
            self.requests[key] = []
        
        # Remove old requests outside window
        self.requests[key] = [
            req_time for req_time in self.requests[key]
            if now - req_time < timedelta(seconds=window)
        ]
        
        # Check if under limit
        if len(self.requests[key]) < limit:
            self.requests[key].append(now)
            return True
        
        return False

# Global rate limiter instance
rate_limiter = RateLimiter()

# Global auth service instance
auth_service = AuthService()

# Dependency injection shortcuts
get_current_user = auth_service.get_current_user
get_current_active_user = auth_service.get_current_active_user

# Role checkers
require_admin = RoleChecker(["admin"])
require_doctor = RoleChecker(["doctor", "admin"])
require_user = RoleChecker(["user", "doctor", "admin"])
