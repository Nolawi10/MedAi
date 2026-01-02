"""
Database Configuration and Connection Management
SQLAlchemy setup for Med-Ethio-AI platform
"""

from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.pool import StaticPool
import os
from typing import Generator
import logging

logger = logging.getLogger(__name__)

# Database configuration
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "sqlite:///./med_ethio_ai.db"  # Default to SQLite for development
)

# Create engine
if DATABASE_URL.startswith("sqlite"):
    engine = create_engine(
        DATABASE_URL,
        connect_args={
            "check_same_thread": False,
            "timeout": 20
        },
        poolclass=StaticPool,
        echo=os.getenv("SQL_DEBUG", "false").lower() == "true"
    )
else:
    engine = create_engine(
        DATABASE_URL,
        pool_pre_ping=True,
        pool_recycle=300,
        echo=os.getenv("SQL_DEBUG", "false").lower() == "true"
    )

# Create session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for models
Base = declarative_base()

def get_db() -> Generator[Session, None, None]:
    """
    Dependency function to get database session
    """
    db = SessionLocal()
    try:
        yield db
    except Exception as e:
        logger.error(f"Database session error: {str(e)}")
        db.rollback()
        raise
    finally:
        db.close()

def create_tables():
    """Create all database tables"""
    try:
        Base.metadata.create_all(bind=engine)
        logger.info("Database tables created successfully")
    except Exception as e:
        logger.error(f"Error creating database tables: {str(e)}")
        raise

def drop_tables():
    """Drop all database tables"""
    try:
        Base.metadata.drop_all(bind=engine)
        logger.info("Database tables dropped successfully")
    except Exception as e:
        logger.error(f"Error dropping database tables: {str(e)}")
        raise

def check_connection():
    """Check database connection"""
    try:
        with engine.connect() as connection:
            result = connection.execute("SELECT 1")
            logger.info("Database connection successful")
            return True
    except Exception as e:
        logger.error(f"Database connection failed: {str(e)}")
        return False

# Database initialization
def init_database():
    """Initialize database with default data"""
    try:
        # Create tables
        create_tables()
        
        # Check connection
        if check_connection():
            logger.info("Database initialized successfully")
            return True
        else:
            logger.error("Database initialization failed")
            return False
            
    except Exception as e:
        logger.error(f"Database initialization error: {str(e)}")
        return False

# Database utilities
class DatabaseManager:
    """Database management utility class"""
    
    def __init__(self):
        self.engine = engine
        self.SessionLocal = SessionLocal
    
    def get_session(self) -> Session:
        """Get a new database session"""
        return self.SessionLocal()
    
    def execute_raw_sql(self, sql: str, params: dict = None):
        """Execute raw SQL query"""
        try:
            with self.engine.connect() as connection:
                result = connection.execute(sql, params or {})
                return result.fetchall()
        except Exception as e:
            logger.error(f"SQL execution error: {str(e)}")
            raise
    
    def backup_database(self, backup_path: str):
        """Create database backup"""
        try:
            if DATABASE_URL.startswith("sqlite"):
                import shutil
                shutil.copy2(DATABASE_URL.replace("sqlite:///", ""), backup_path)
                logger.info(f"Database backed up to {backup_path}")
            else:
                # For other databases, implement appropriate backup logic
                logger.warning("Backup not implemented for this database type")
        except Exception as e:
            logger.error(f"Database backup error: {str(e)}")
            raise
    
    def restore_database(self, backup_path: str):
        """Restore database from backup"""
        try:
            if DATABASE_URL.startswith("sqlite"):
                import shutil
                shutil.copy2(backup_path, DATABASE_URL.replace("sqlite:///", ""))
                logger.info(f"Database restored from {backup_path}")
            else:
                logger.warning("Restore not implemented for this database type")
        except Exception as e:
            logger.error(f"Database restore error: {str(e)}")
            raise
    
    def get_table_info(self, table_name: str):
        """Get table information"""
        try:
            with self.engine.connect() as connection:
                if DATABASE_URL.startswith("sqlite"):
                    result = connection.execute(f"PRAGMA table_info({table_name})")
                else:
                    result = connection.execute(f"DESCRIBE {table_name}")
                return result.fetchall()
        except Exception as e:
            logger.error(f"Error getting table info: {str(e)}")
            raise
    
    def get_database_stats(self):
        """Get database statistics"""
        try:
            stats = {}
            with self.engine.connect() as connection:
                if DATABASE_URL.startswith("sqlite"):
                    # Get table names
                    tables_result = connection.execute(
                        "SELECT name FROM sqlite_master WHERE type='table'"
                    )
                    tables = [row[0] for row in tables_result.fetchall()]
                    
                    # Get row counts for each table
                    for table in tables:
                        count_result = connection.execute(f"SELECT COUNT(*) FROM {table}")
                        count = count_result.fetchone()[0]
                        stats[table] = count
                
                return stats
        except Exception as e:
            logger.error(f"Error getting database stats: {str(e)}")
            return {}

# Global database manager instance
db_manager = DatabaseManager()
