"""
Configuration Management
Environment variables and application settings
"""

import os
from typing import Dict, Any, Optional, List
from pathlib import Path
import logging
from dataclasses import dataclass
from enum import Enum

logger = logging.getLogger(__name__)

class Environment(Enum):
    """Environment types"""
    DEVELOPMENT = "development"
    TESTING = "testing"
    STAGING = "staging"
    PRODUCTION = "production"

@dataclass
class DatabaseConfig:
    """Database configuration"""
    url: str
    host: str
    port: int
    database: str
    username: str
    password: str
    pool_size: int = 10
    max_overflow: int = 20
    echo: bool = False
    ssl_mode: bool = True

@dataclass
class SecurityConfig:
    """Security configuration"""
    secret_key: str
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    refresh_token_expire_days: int = 7
    password_min_length: int = 8
    session_timeout_minutes: int = 60
    max_login_attempts: int = 5
    lockout_duration_minutes: int = 15

@dataclass
class EmailConfig:
    """Email configuration"""
    smtp_server: str
    smtp_port: int
    username: str
    password: str
    from_email: str
    from_name: str
    use_tls: bool = True
    use_ssl: bool = False

@dataclass
class StorageConfig:
    """Storage configuration"""
    upload_folder: str
    max_file_size_mb: int = 10
    allowed_extensions: List[str]
    image_quality: int = 85
    compression_enabled: bool = True

@dataclass
class MLConfig:
    """Machine learning configuration"""
    models_folder: str
    cache_folder: str
    model_update_interval_hours: int = 24
    prediction_confidence_threshold: float = 0.7
    max_prediction_batch_size: int = 100
    enable_model_monitoring: bool = True

@dataclass
class APIConfig:
    """API configuration"""
    title: str
    description: str
    version: str
    docs_url: str
    redoc_url: str
    openapi_url: str
    cors_origins: List[str]
    rate_limit_requests_per_minute: int = 60
    request_timeout_seconds: int = 30
    max_request_size_mb: int = 10

@dataclass
class LoggingConfig:
    """Logging configuration"""
    level: str
    format: str
    file_path: str
    max_file_size_mb: int = 10
    backup_count: int = 5
    enable_console: bool = True
    enable_file: bool = True

@dataclass
class CacheConfig:
    """Cache configuration"""
    redis_url: str
    default_ttl_seconds: int = 3600
    max_connections: int = 10
    enable_compression: bool = True
    key_prefix: str = "med_ethio_ai"

class Config:
    """Main configuration class"""
    
    def __init__(self):
        self.environment = self._get_environment()
        self.debug = self.environment == Environment.DEVELOPMENT
        self.testing = self.environment == Environment.TESTING
        
        # Load configurations
        self.database = self._load_database_config()
        self.security = self._load_security_config()
        self.email = self._load_email_config()
        self.storage = self._load_storage_config()
        self.ml = self._load_ml_config()
        self.api = self._load_api_config()
        self.logging = self._load_logging_config()
        self.cache = self._load_cache_config()
        
        # Validate configuration
        self._validate_config()
    
    def _get_environment(self) -> Environment:
        """Get current environment"""
        env = os.getenv("ENVIRONMENT", "development").lower()
        try:
            return Environment(env)
        except ValueError:
            logger.warning(f"Invalid environment '{env}', defaulting to development")
            return Environment.DEVELOPMENT
    
    def _load_database_config(self) -> DatabaseConfig:
        """Load database configuration"""
        return DatabaseConfig(
            url=os.getenv("DATABASE_URL", "sqlite:///./med_ethio_ai.db"),
            host=os.getenv("DB_HOST", "localhost"),
            port=int(os.getenv("DB_PORT", "5432")),
            database=os.getenv("DB_NAME", "med_ethio_ai"),
            username=os.getenv("DB_USERNAME", "postgres"),
            password=os.getenv("DB_PASSWORD", ""),
            pool_size=int(os.getenv("DB_POOL_SIZE", "10")),
            max_overflow=int(os.getenv("DB_MAX_OVERFLOW", "20")),
            echo=os.getenv("SQL_DEBUG", "false").lower() == "true",
            ssl_mode=os.getenv("DB_SSL_MODE", "true").lower() == "true"
        )
    
    def _load_security_config(self) -> SecurityConfig:
        """Load security configuration"""
        secret_key = os.getenv("SECRET_KEY")
        if not secret_key:
            if self.environment == Environment.PRODUCTION:
                raise ValueError("SECRET_KEY must be set in production")
            secret_key = "dev-secret-key-change-in-production"
            logger.warning("Using default secret key in development")
        
        return SecurityConfig(
            secret_key=secret_key,
            algorithm=os.getenv("JWT_ALGORITHM", "HS256"),
            access_token_expire_minutes=int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30")),
            refresh_token_expire_days=int(os.getenv("REFRESH_TOKEN_EXPIRE_DAYS", "7")),
            password_min_length=int(os.getenv("PASSWORD_MIN_LENGTH", "8")),
            session_timeout_minutes=int(os.getenv("SESSION_TIMEOUT_MINUTES", "60")),
            max_login_attempts=int(os.getenv("MAX_LOGIN_ATTEMPTS", "5")),
            lockout_duration_minutes=int(os.getenv("LOCKOUT_DURATION_MINUTES", "15"))
        )
    
    def _load_email_config(self) -> EmailConfig:
        """Load email configuration"""
        return EmailConfig(
            smtp_server=os.getenv("SMTP_SERVER", "smtp.gmail.com"),
            smtp_port=int(os.getenv("SMTP_PORT", "587")),
            username=os.getenv("EMAIL_USERNAME", ""),
            password=os.getenv("EMAIL_PASSWORD", ""),
            from_email=os.getenv("FROM_EMAIL", "noreply@medethioai.com"),
            from_name=os.getenv("FROM_NAME", "Med-Ethio-AI"),
            use_tls=os.getenv("EMAIL_USE_TLS", "true").lower() == "true",
            use_ssl=os.getenv("EMAIL_USE_SSL", "false").lower() == "true"
        )
    
    def _load_storage_config(self) -> StorageConfig:
        """Load storage configuration"""
        upload_folder = os.getenv("UPLOAD_FOLDER", "uploads")
        
        return StorageConfig(
            upload_folder=upload_folder,
            max_file_size_mb=int(os.getenv("MAX_FILE_SIZE_MB", "10")),
            allowed_extensions=os.getenv("ALLOWED_EXTENSIONS", 
                "jpg,jpeg,png,gif,pdf,doc,docx".split(",")),
            image_quality=int(os.getenv("IMAGE_QUALITY", "85")),
            compression_enabled=os.getenv("COMPRESSION_ENABLED", "true").lower() == "true"
        )
    
    def _load_ml_config(self) -> MLConfig:
        """Load machine learning configuration"""
        return MLConfig(
            models_folder=os.getenv("ML_MODELS_FOLDER", "models"),
            cache_folder=os.getenv("ML_CACHE_FOLDER", "cache/ml"),
            model_update_interval_hours=int(os.getenv("MODEL_UPDATE_INTERVAL_HOURS", "24")),
            prediction_confidence_threshold=float(os.getenv("PREDICTION_CONFIDENCE_THRESHOLD", "0.7")),
            max_prediction_batch_size=int(os.getenv("MAX_PREDICTION_BATCH_SIZE", "100")),
            enable_model_monitoring=os.getenv("ENABLE_MODEL_MONITORING", "true").lower() == "true"
        )
    
    def _load_api_config(self) -> APIConfig:
        """Load API configuration"""
        return APIConfig(
            title=os.getenv("API_TITLE", "Med-Ethio-AI API"),
            description=os.getenv("API_DESCRIPTION", "Ethiopian Healthcare Platform API"),
            version=os.getenv("API_VERSION", "1.0.0"),
            docs_url=os.getenv("API_DOCS_URL", "/docs"),
            redoc_url=os.getenv("API_REDOC_URL", "/redoc"),
            openapi_url=os.getenv("API_OPENAPI_URL", "/openapi.json"),
            cors_origins=os.getenv("CORS_ORIGINS", "*").split(","),
            rate_limit_requests_per_minute=int(os.getenv("RATE_LIMIT_RPM", "60")),
            request_timeout_seconds=int(os.getenv("REQUEST_TIMEOUT_SECONDS", "30")),
            max_request_size_mb=int(os.getenv("MAX_REQUEST_SIZE_MB", "10"))
        )
    
    def _load_logging_config(self) -> LoggingConfig:
        """Load logging configuration"""
        return LoggingConfig(
            level=os.getenv("LOG_LEVEL", "INFO"),
            format=os.getenv("LOG_FORMAT", "%(asctime)s - %(name)s - %(levelname)s - %(message)s"),
            file_path=os.getenv("LOG_FILE_PATH", "logs/app.log"),
            max_file_size_mb=int(os.getenv("LOG_MAX_FILE_SIZE_MB", "10")),
            backup_count=int(os.getenv("LOG_BACKUP_COUNT", "5")),
            enable_console=os.getenv("LOG_ENABLE_CONSOLE", "true").lower() == "true",
            enable_file=os.getenv("LOG_ENABLE_FILE", "true").lower() == "true"
        )
    
    def _load_cache_config(self) -> CacheConfig:
        """Load cache configuration"""
        return CacheConfig(
            redis_url=os.getenv("REDIS_URL", "redis://localhost:6379/0"),
            default_ttl_seconds=int(os.getenv("CACHE_DEFAULT_TTL", "3600")),
            max_connections=int(os.getenv("CACHE_MAX_CONNECTIONS", "10")),
            enable_compression=os.getenv("CACHE_ENABLE_COMPRESSION", "true").lower() == "true",
            key_prefix=os.getenv("CACHE_KEY_PREFIX", "med_ethio_ai")
        )
    
    def _validate_config(self) -> None:
        """Validate configuration"""
        # Validate required fields for production
        if self.environment == Environment.PRODUCTION:
            if not self.security.secret_key or len(self.security.secret_key) < 32:
                raise ValueError("SECRET_KEY must be at least 32 characters in production")
            
            if "sqlite" in self.database.url:
                logger.warning("Using SQLite in production is not recommended")
        
        # Validate file paths
        Path(self.storage.upload_folder).mkdir(parents=True, exist_ok=True)
        Path(self.ml.models_folder).mkdir(parents=True, exist_ok=True)
        Path(self.ml.cache_folder).mkdir(parents=True, exist_ok=True)
        Path(self.logging.file_path).parent.mkdir(parents=True, exist_ok=True)
        
        # Validate numeric values
        if self.security.access_token_expire_minutes < 1:
            raise ValueError("ACCESS_TOKEN_EXPIRE_MINUTES must be at least 1")
        
        if self.storage.max_file_size_mb < 1:
            raise ValueError("MAX_FILE_SIZE_MB must be at least 1")
        
        # Log configuration (excluding sensitive data)
        logger.info(f"Configuration loaded for environment: {self.environment.value}")
        logger.info(f"Database: {self.database.host}:{self.database.port}/{self.database.database}")
        logger.info(f"API: {self.api.title} v{self.api.version}")
        logger.info(f"Storage: {self.storage.upload_folder}")
        logger.info(f"ML Models: {self.ml.models_folder}")
    
    def get_database_url(self) -> str:
        """Get complete database URL"""
        return self.database.url
    
    def is_development(self) -> bool:
        """Check if running in development"""
        return self.environment == Environment.DEVELOPMENT
    
    def is_production(self) -> bool:
        """Check if running in production"""
        return self.environment == Environment.PRODUCTION
    
    def is_testing(self) -> bool:
        """Check if running in testing"""
        return self.environment == Environment.TESTING
    
    def get_cors_origins(self) -> List[str]:
        """Get CORS origins"""
        if self.is_development():
            return ["*"]
        return self.api.cors_origins
    
    def get_log_level(self) -> str:
        """Get log level"""
        return self.logging.level
    
    def get_upload_folder(self) -> Path:
        """Get upload folder path"""
        return Path(self.storage.upload_folder)
    
    def get_models_folder(self) -> Path:
        """Get models folder path"""
        return Path(self.ml.models_folder)
    
    def get_cache_folder(self) -> Path:
        """Get cache folder path"""
        return Path(self.ml.cache_folder)
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert configuration to dictionary (excluding sensitive data)"""
        return {
            "environment": self.environment.value,
            "debug": self.debug,
            "database": {
                "host": self.database.host,
                "port": self.database.port,
                "database": self.database.database,
                "pool_size": self.database.pool_size,
                "echo": self.database.echo
            },
            "security": {
                "algorithm": self.security.algorithm,
                "access_token_expire_minutes": self.security.access_token_expire_minutes,
                "password_min_length": self.security.password_min_length
            },
            "api": {
                "title": self.api.title,
                "version": self.api.version,
                "rate_limit_requests_per_minute": self.api.rate_limit_requests_per_minute
            },
            "storage": {
                "upload_folder": self.storage.upload_folder,
                "max_file_size_mb": self.storage.max_file_size_mb,
                "allowed_extensions": self.storage.allowed_extensions
            },
            "ml": {
                "models_folder": self.ml.models_folder,
                "cache_folder": self.ml.cache_folder,
                "prediction_confidence_threshold": self.ml.prediction_confidence_threshold
            },
            "logging": {
                "level": self.logging.level,
                "enable_console": self.logging.enable_console,
                "enable_file": self.logging.enable_file
            }
        }

# Global configuration instance
config = Config()

# Environment-specific configurations
class DevelopmentConfig(Config):
    """Development configuration"""
    def __init__(self):
        super().__init__()
        self.debug = True
        self.database.echo = True
        self.logging.level = "DEBUG"

class TestingConfig(Config):
    """Testing configuration"""
    def __init__(self):
        super().__init__()
        self.database.url = "sqlite:///:memory:"
        self.testing = True
        self.logging.enable_file = False

class ProductionConfig(Config):
    """Production configuration"""
    def __init__(self):
        super().__init__()
        self.debug = False
        self.database.echo = False
        self.logging.level = "WARNING"

# Configuration factory
def create_config() -> Config:
    """Create configuration based on environment"""
    env = os.getenv("ENVIRONMENT", "development").lower()
    
    if env == "development":
        return DevelopmentConfig()
    elif env == "testing":
        return TestingConfig()
    elif env == "production":
        return ProductionConfig()
    else:
        return Config()

# Configuration utilities
def load_env_file(env_file: str = ".env") -> None:
    """Load environment variables from file"""
    from dotenv import load_dotenv
    
    env_path = Path(env_file)
    if env_path.exists():
        load_dotenv(env_path)
        logger.info(f"Environment variables loaded from {env_file}")
    else:
        logger.warning(f"Environment file {env_file} not found")

def get_required_env_var(name: str, default: Optional[str] = None) -> str:
    """Get required environment variable"""
    value = os.getenv(name, default)
    if value is None:
        raise ValueError(f"Required environment variable '{name}' is not set")
    return value

def get_bool_env_var(name: str, default: bool = False) -> bool:
    """Get boolean environment variable"""
    value = os.getenv(name, str(default)).lower()
    return value in ("true", "1", "yes", "on")

def get_int_env_var(name: str, default: int = 0) -> int:
    """Get integer environment variable"""
    try:
        return int(os.getenv(name, str(default)))
    except ValueError:
        logger.error(f"Invalid integer value for {name}, using default {default}")
        return default

def get_list_env_var(name: str, default: List[str] = None, separator: str = ",") -> List[str]:
    """Get list environment variable"""
    if default is None:
        default = []
    
    value = os.getenv(name, "")
    if not value:
        return default
    
    return [item.strip() for item in value.split(separator) if item.strip()]

# Configuration validation
def validate_config() -> bool:
    """Validate all configuration settings"""
    try:
        # Test database connection
        from sqlalchemy import create_engine
        engine = create_engine(config.database.url)
        engine.connect()
        engine.dispose()
        
        # Test required directories
        required_dirs = [
            config.storage.upload_folder,
            config.ml.models_folder,
            config.ml.cache_folder
        ]
        
        for dir_path in required_dirs:
            Path(dir_path).mkdir(parents=True, exist_ok=True)
        
        # Test email configuration if enabled
        if config.email.username and config.email.password:
            import smtplib
            try:
                server = smtplib.SMTP(config.email.smtp_server, config.email.smtp_port)
                server.starttls()
                server.quit()
                logger.info("Email configuration validated successfully")
            except Exception as e:
                logger.error(f"Email configuration validation failed: {str(e)}")
                return False
        
        logger.info("Configuration validation successful")
        return True
        
    except Exception as e:
        logger.error(f"Configuration validation failed: {str(e)}")
        return False

# Export configuration
__all__ = [
    "config",
    "Config",
    "DevelopmentConfig", 
    "TestingConfig",
    "ProductionConfig",
    "create_config",
    "load_env_file",
    "get_required_env_var",
    "get_bool_env_var",
    "get_int_env_var",
    "get_list_env_var",
    "validate_config"
]
